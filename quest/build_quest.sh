#!/usr/bin/env bash
# Build HiVE WAR for Quest (com.eric.hivewar.vr.city), a native Quest app: the game files ship inside the APK and run on
# the headset. NDK clang -> libhivewar_vr.so (OpenXR host + QuestPad), javac + d8 -> classes.dex (WebView activity),
# aapt2 -> manifest, then the game page as assets/game, zipalign, apksigner with ~/.android/debug.keystore.
#   VERSION=0.8.0 bash quest/build_quest.sh            build into dist/quest
#   INSTALL=1 VERSION=0.8.0 bash quest/build_quest.sh  also adb install -r
set -euo pipefail
cd "$(dirname "$0")"
QUEST=$(pwd)
GAME=$(cd .. && pwd)
SDK=C:/Android/Sdk
BT=$SDK/build-tools/35.0.1
JAR=$SDK/platforms/android-34/android.jar
NDK=$SDK/ndk/28.2.13676358
NDKBIN=$NDK/toolchains/llvm/prebuilt/windows-x86_64/bin
OPENXR=D:/Dev/QuestPorts/gcn/rebelstrike-recomp/build-android/_deps/openxr_aar-src
LOADER=$OPENXR/jni/arm64-v8a/libopenxr_loader.so
CITY=${CITY:-1}   # 0 builds the old flat game, for comparison only; it goes to dist too
FLAGS=() LINK=() SKIP='*/city/*' MANIFEST=$QUEST/AndroidManifest.xml
if [ "$CITY" = 1 ]; then
  VERSION=${VERSION:?version, e.g. 0.6.0}
  IFS=. read -r A B C <<<"$VERSION"
  OUT=${OUT:-$GAME/dist/quest} OUT_GAME=${OUT_GAME:-$OUT} NAME=HiVE-WAR-Quest-$VERSION work=$QUEST/build/city
  FLAGS=(-DHIVE_CITY) SKIP='' MANIFEST=$work/AndroidManifest.xml
  LINK=(--rename-manifest-package com.eric.hivewar.vr.city --version-code $((A * 10000 + B * 100 + C)) --version-name "$VERSION" --replace-version)
else
  OUT=${OUT:-$GAME/dist/quest} OUT_GAME=${OUT_GAME:-$OUT} NAME=HiveWarVR-flat work=$QUEST/build/app
fi
PERSONAL='assets/personal/*'; if [ "${HOME_MODS:-0}" = 1 ]; then PERSONAL='-'; NAME=$NAME-HOME-ONLY; fi   # Eric's own mods: never in an ordinary build
rm -rf "$work" && mkdir -p "$work/classes" "$work/dex" "$work/stage/lib/arm64-v8a" "$work/stage/assets/game"
[ "$CITY" = 1 ] && sed 's/HiVE WAR VR/HiVE WAR/g; s#<application #<application android:icon="@drawable/icon" #' "$QUEST/AndroidManifest.xml" > "$MANIFEST"

echo "== native"
"$NDKBIN/clang++.exe" --target=aarch64-linux-android29 -std=c++17 -O2 -fPIC -shared -Wall "${FLAGS[@]}" \
  -I"$QUEST/cpp" -I"$OPENXR/prefab/modules/headers/include" \
  "$QUEST/cpp/hive_xr.cpp" "$QUEST/cpp/forge_link.cpp" "$QUEST/cpp/scene3d.cpp" "$QUEST/cpp/views.cpp" "$QUEST/cpp/effects.cpp" "$QUEST/cpp/fireworks.cpp" "$QUEST/cpp/fireworks_draw.cpp" "$QUEST/cpp/vr_page.cpp" "$QUEST/cpp/snapshot_markup.cpp" "$QUEST/cpp/snapshot_host.cpp" "$QUEST/cpp/questpad/questpad.cpp" "$QUEST/cpp/questpad/questpad_hivemind.cpp" "$QUEST/cpp/questpad/questpad_xr.cpp" \
  "$LOADER" -landroid -llog -lz -lEGL -lGLESv3 -static-libstdc++ \
  -Wl,--no-undefined -Wl,-z,max-page-size=16384 -o "$work/stage/lib/arm64-v8a/libhivewar_vr.so"
"$NDKBIN/llvm-strip.exe" "$work/stage/lib/arm64-v8a/libhivewar_vr.so"
cp "$LOADER" "$work/stage/lib/arm64-v8a/"

echo "== java"
javac -source 1.8 -target 1.8 -bootclasspath "$(cygpath -w "$JAR")" -classpath "$(cygpath -w "$BT/core-lambda-stubs.jar")" -Xlint:-options -d "$work/classes" \
  "$QUEST"/java/com/eric/hivewar/vr/*.java
"$BT/d8.bat" --min-api 29 --lib "$(cygpath -w "$JAR")" --output "$(cygpath -w "$work/dex")" \
  $(find "$work/classes" -name '*.class' -exec cygpath -w {} \;)

echo "== package"
cp "$GAME/index.html" "$GAME/quest.js" "$GAME/test_tools.js" "$work/stage/assets/game/"
[ -f "$GAME/quest_scene.js" ] && cp "$GAME/quest_scene.js" "$work/stage/assets/game/"
cp "$QUEST/vr_splash.png" "$work/stage/assets/"
[ "$CITY" = 1 ] && cp "$GAME/city3d.js" "$work/stage/assets/game/"
# the game's art and sounds, without the backup folders (assets/_bak_*); the city's own only in the city app
(cd "$GAME" && find assets -type f ! -path '*/_bak*' ! -path "$PERSONAL" ! -path "$SKIP" -print0 | while IFS= read -r -d '' f; do
  mkdir -p "$work/stage/assets/game/$(dirname "$f")"; cp "$f" "$work/stage/assets/game/$f"; done)
if [ "${HOME_MODS:-0}" != 1 ] && [ -e "$work/stage/assets/game/assets/personal" ]; then echo 'home-only files in a sellable build' >&2; exit 1; fi
cp "$work/dex/classes.dex" "$work/stage/"
if [ "$CITY" = 1 ]; then
  mkdir -p "$work/res/drawable-nodpi" "$work/resc"
  (cd "$GAME" && python tools/make_app_icon.py "$(cygpath -m "$work/res/drawable-nodpi/icon.png")")
  "$BT/aapt2.exe" compile --dir "$work/res" -o "$work/resc/res.zip"
  LINK+=("$work/resc/res.zip")
fi
"$BT/aapt2.exe" link -o "$work/unsigned.apk" -I "$JAR" --manifest "$MANIFEST" "${LINK[@]}" \
  --min-sdk-version 29 --target-sdk-version 32
(cd "$work/stage" && python -c "
import os, sys, zipfile
with zipfile.ZipFile(sys.argv[1], 'a', zipfile.ZIP_DEFLATED) as z:
    for root, _, files in os.walk('.'):
        for f in files:
            p = os.path.join(root, f)[2:].replace(os.sep, '/')
            z.write(p, p)
" ../unsigned.apk)
"$BT/zipalign.exe" -f -p 4 "$work/unsigned.apk" "$work/aligned.apk"
"$BT/apksigner.bat" sign --ks "$(cygpath -m ~/.android/debug.keystore)" --ks-pass pass:android \
  --ks-key-alias androiddebugkey --out "$work/$NAME.apk" "$work/aligned.apk"
mkdir -p "$OUT" "$OUT_GAME"
cp "$work/$NAME.apk" "$OUT/$NAME.apk"
[ "$OUT" = "$OUT_GAME" ] || cp "$work/$NAME.apk" "$OUT_GAME/$NAME.apk"
ls -la "$OUT/$NAME.apk"
if [ "${INSTALL:-0}" = 1 ]; then adb install -r "$OUT/$NAME.apk"; fi
