#!/usr/bin/env bash
# Builds the phone test app of HiVE WAR.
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
printf '{"appId":"com.empiregames.hivewar.city","appName":"HiVE WAR","webDir":"www"}\n' > "$PROJ/capacitor.config.json"
G=$PROJ/android/app
sed -i -E "s/applicationId \"[^\"]*\"/applicationId \"com.empiregames.hivewar.city\"/; s/versionCode [0-9]+/versionCode $CODE/; s/versionName \"[^\"]*\"/versionName \"$VERSION\"/" "$G/build.gradle"
sed -i -E 's#(name="(app_name|title_activity_main)">)[^<]*#\1HiVE WAR#; s#(name="(package_name|custom_url_scheme)">)[^<]*#\1com.empiregames.hivewar.city#' "$G/src/main/res/values/strings.xml"
WWW=$G/src/main/assets/public
rm -rf "$WWW" && mkdir -p "$WWW"
cp -r "$SRC/assets" "$SRC/sounds" "$SRC/index.html" "$SRC/city3d.js" "$WWW/"
TAG=-HOME-ONLY                                   # HOME_MODS=1: with Eric's own mods, never for sale
if [ "${HOME_MODS:-0}" != 1 ]; then TAG=; rm -rf "$WWW/assets/personal"; [ ! -e "$WWW/assets/personal" ] || exit 1; fi
sed -i 's#<script>if (window.CITY) document.write.*</script>#<script src="city3d.js"></script>#' "$WWW/index.html"
sed -i 's#<script>window.CITY = .*</script>#<script>window.CITY = true;</script>#' "$WWW/index.html"
grep -q '^<script>window.CITY = true;' "$WWW/index.html" || { echo "loading logo switch not found in index.html" >&2; exit 1; }
grep -q '^<script src="city3d.js"></script>' "$WWW/index.html" || { echo "city switch not found in index.html" >&2; exit 1; }
printf '<?xml version="1.0" encoding="utf-8"?>\n<widget version="1.0.0" xmlns="http://www.w3.org/ns/widgets"><access origin="*" /></widget>\n' > "$G/src/main/res/xml/config.xml"
cp "$PROJ/capacitor.config.json" "$G/src/main/assets/capacitor.config.json"
[ -f "$G/src/main/assets/capacitor.plugins.json" ] || echo '[]' > "$G/src/main/assets/capacitor.plugins.json"
# Eric's alien is the first thing on the screen while the app starts; the game's own logo follows it inside the page.
mkdir -p "$G/src/main/res/drawable-nodpi"
python - "$SRC/assets/city/alien.webp" "$G/src/main/res" <<'PY'
import re, sys
from PIL import Image
alien, res = Image.open(sys.argv[1]).convert('RGBA'), sys.argv[2]
alien.thumbnail((560, 560))                                      # Android shows only the middle circle, two thirds of the square
square = Image.new('RGBA', (960, 960)); square.alpha_composite(alien, ((960 - alien.width) // 2, (960 - alien.height) // 2))
square.save(res + '/drawable-nodpi/boot_alien.png')
path = res + '/values/styles.xml'; text = open(path, encoding='utf-8').read()
style = """<style name="AppTheme.NoActionBarLaunch" parent="Theme.SplashScreen">
        <item name="windowSplashScreenBackground">#07080c</item>
        <item name="windowSplashScreenAnimatedIcon">@drawable/boot_alien</item>
        <item name="postSplashScreenTheme">@style/AppTheme.NoActionBar</item>
    </style>"""
text, n = re.subn(r'<style name="AppTheme.NoActionBarLaunch".*?</style>', style, text, flags=re.S)
assert n == 1, 'launch style not found'
open(path, 'w', encoding='utf-8').write(text)
PY
# The icon: the bone logo; the adaptive one (newer phones) cuts a circle out of the middle, so it sits smaller there.
for d in "$G"/src/main/res/mipmap-*dpi; do
  for n in ic_launcher ic_launcher_round; do (cd "$SRC" && python tools/make_app_icon.py "$(cygpath -m "$d/$n.png")" 192 0.86); done
  (cd "$SRC" && python tools/make_app_icon.py "$(cygpath -m "$d/ic_launcher_foreground.png")" 432 0.8)
done
(cd "$PROJ/android" && ./gradlew.bat assembleDebug -q --console=plain)
mkdir -p "$OUT"
cp "$G/build/outputs/apk/debug/app-debug.apk" "$OUT/HiVE-WAR-$VERSION$TAG.apk"
/c/Android/Sdk/build-tools/35.0.1/aapt2.exe dump badging "$OUT/HiVE-WAR-$VERSION$TAG.apk" | grep -E "^package|application-label:|sdkVersion"
ls -la "$OUT/HiVE-WAR-$VERSION$TAG.apk"
