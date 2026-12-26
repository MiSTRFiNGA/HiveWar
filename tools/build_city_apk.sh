#!/usr/bin/env bash
# Builds the phone test app "HiVE WAR City": the game with the 3D city switched on.
# Its own app id, so it installs beside the real HiVE WAR and never touches that app's saves. Test-signed, not for a store.
#   bash tools/build_city_apk.sh 0.1.0
set -euo pipefail
VERSION=${1:?version, e.g. 0.1.0}
IFS=. read -r A B C <<<"$VERSION"
CODE=$((A * 10000 + B * 100 + C))
SRC=$(cd "$(dirname "$0")/.." && pwd)
BASE=/d/Dev/_mobile/hivewar                      # the existing phone project: read only, copied from
PROJ=/d/Dev/_mobile/hivewarcity
OUT=$SRC/dist/phone
if [ ! -d "$PROJ/android" ]; then
  mkdir -p "$PROJ"
  cp -r "$BASE/node_modules" "$BASE/package.json" "$PROJ/"
  (cd "$BASE" && tar -cf - --exclude=build --exclude=.gradle --exclude=public android) | tar -xf - -C "$PROJ"
fi
printf '{"appId":"com.empiregames.hivewar.city","appName":"HiVE WAR City","webDir":"www"}\n' > "$PROJ/capacitor.config.json"
G=$PROJ/android/app
sed -i -E "s/applicationId \"[^\"]*\"/applicationId \"com.empiregames.hivewar.city\"/; s/versionCode [0-9]+/versionCode $CODE/; s/versionName \"[^\"]*\"/versionName \"$VERSION\"/" "$G/build.gradle"
sed -i -E 's#(name="(app_name|title_activity_main)">)[^<]*#\1HiVE WAR City#; s#(name="(package_name|custom_url_scheme)">)[^<]*#\1com.empiregames.hivewar.city#' "$G/src/main/res/values/strings.xml"
WWW=$G/src/main/assets/public
rm -rf "$WWW" && mkdir -p "$WWW"
cp -r "$SRC/assets" "$SRC/sounds" "$SRC/index.html" "$SRC/city3d.js" "$WWW/"
sed -i 's#<script>if (/\[?&\]city.*</script>#<script src="city3d.js"></script>#' "$WWW/index.html"
grep -q '^<script src="city3d.js"></script>' "$WWW/index.html" || { echo "city switch not found in index.html" >&2; exit 1; }
printf '<?xml version="1.0" encoding="utf-8"?>\n<widget version="1.0.0" xmlns="http://www.w3.org/ns/widgets"><access origin="*" /></widget>\n' > "$G/src/main/res/xml/config.xml"
cp "$PROJ/capacitor.config.json" "$G/src/main/assets/capacitor.config.json"
[ -f "$G/src/main/assets/capacitor.plugins.json" ] || echo '[]' > "$G/src/main/assets/capacitor.plugins.json"
(cd "$PROJ/android" && ./gradlew.bat assembleDebug -q --console=plain)
mkdir -p "$OUT"
cp "$G/build/outputs/apk/debug/app-debug.apk" "$OUT/HiVE-WAR-City-$VERSION.apk"
/c/Android/Sdk/build-tools/35.0.1/aapt2.exe dump badging "$OUT/HiVE-WAR-City-$VERSION.apk" | grep -E "^package|application-label:|sdkVersion"
ls -la "$OUT/HiVE-WAR-City-$VERSION.apk"
