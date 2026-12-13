#!/usr/bin/env bash
# Main menu docs captures on the Retroid Pocket Nova (NX Redux Dev): sets the Consoles layout in the dev app's prefs,
# relaunches it, steps the menu with real pad events and captures the screen. Button hints are turned off.
#   nova_menu_shots.sh backup                         save the app's prefs (do this first)
#   nova_menu_shots.sh apply <LIST|GRID|CAROUSEL|BACKDROP> <HORIZONTAL|VERTICAL>
#   nova_menu_shots.sh key <left|right|up|down|l1|r1>  one pad press (refuses unless NX Redux Dev's home is on top)
#   nova_menu_shots.sh shot <name>                    full-screen PNG into $NOVA_SHOTS
#   nova_menu_shots.sh restore                        put the saved prefs back
# Then: cwebp -q 80 -crop 5 0 1270 960 -resize 624 0 <name>.png -o docs/assets/screenshots/mobile/<name>.webp
# The prefs backup holds account tokens: it stays in $NOVA_SHOTS (~/.cache/nova-shots, owner-only), never in the repo.
set -euo pipefail
D=${NOVA_SERIAL:-c2c658b2}
PKG=com.nxredux.mobile.dev
DIR=${NOVA_SHOTS:-$HOME/.cache/nova-shots}
PREFS=shared_prefs/nx-mobile.xml
umask 077
mkdir -p "$DIR"
[[ -O "$DIR" ]] || { echo "$DIR is not yours"; exit 1; }
chmod 700 "$DIR"

guard() {
  local top i
  for i in 1 2 3 4 5 6; do
    top=$(adb -s $D shell dumpsys activity activities | grep -m1 topResumedActivity || true)
    [[ "$top" == *"$PKG/com.nxredux.mobile.HomeAlias"* ]] && break
    sleep 1
  done
  [[ "$top" == *"$PKG/com.nxredux.mobile.HomeAlias"* ]] || { echo "GUARD: top is not NX Redux Dev home: $top"; exit 2; }
  if adb -s $D shell ps -A | grep -q "$PKG:game"; then echo "GUARD: a game process is running"; exit 2; fi
}

case "$1" in
  backup)
    [[ -f "$DIR/prefs-backup.xml" ]] && { echo "a backup from an unfinished run exists: restore it first"; exit 1; }
    adb -s $D shell run-as $PKG cat $PREFS > "$DIR/prefs-backup.xml"
    python3 -c "import xml.dom.minidom,sys; xml.dom.minidom.parse(sys.argv[1])" "$DIR/prefs-backup.xml"
    echo "backed up $(wc -c < "$DIR/prefs-backup.xml") bytes" ;;
  apply)
    style=$2; orient=$3
    python3 - "$DIR/prefs-backup.xml" "$DIR/prefs-apply.xml" "$style" "$orient" <<'EOF'
import sys, xml.etree.ElementTree as ET
src, out, style, orient = sys.argv[1:]
tree = ET.parse(src); root = tree.getroot()
def put(tag, name, value):
    el = root.find(f"{tag}[@name='{name}']")
    if el is None:
        el = ET.SubElement(root, tag, name=name)
    if tag == 'boolean': el.set('value', value)
    else: el.text = value
put('string', 'menu_styles', f'CONSOLES={style}')
put('string', 'menu_orientations', f'CONSOLES={orient}')
put('boolean', 'menu_button_hints', 'false')
tree.write(out, encoding='utf-8', xml_declaration=True)
ET.parse(out)
EOF
    adb -s $D shell am force-stop $PKG
    adb -s $D push -q "$DIR/prefs-apply.xml" /data/local/tmp/nx-prefs.xml
    adb -s $D shell "run-as $PKG sh -c 'cat /data/local/tmp/nx-prefs.xml > $PREFS'"
    adb -s $D shell rm /data/local/tmp/nx-prefs.xml
    adb -s $D shell input keyevent HOME
    sleep 4
    guard
    echo "applied CONSOLES=$style/$orient" ;;
  shot)
    guard
    adb -s $D shell screencap -p /sdcard/nx-shot.png
    adb -s $D pull -q /sdcard/nx-shot.png "$DIR/$2.png"
    adb -s $D shell rm /sdcard/nx-shot.png
    echo "$DIR/$2.png" ;;
  key)
    guard
    ev=$(adb -s $D shell getevent -pl 2>/dev/null | awk '/add device/{d=$4} /Retroid Pocket Controller/{print d; exit}')
    case "$2" in
      l1|r1) b=$([[ $2 == l1 ]] && echo 310 || echo 311)
             adb -s $D shell "sendevent $ev 1 $b 1; sendevent $ev 0 0 0; sleep 0.1; sendevent $ev 1 $b 0; sendevent $ev 0 0 0" ;;
      left) c=16 v=-1;; right) c=16 v=1;; up) c=17 v=-1;; down) c=17 v=1;; *) exit 1;;
    esac
    [[ $2 == l1 || $2 == r1 ]] || adb -s $D shell "sendevent $ev 3 $c $v; sendevent $ev 0 0 0; sleep 0.1; sendevent $ev 3 $c 0; sendevent $ev 0 0 0"
    sleep 1 ;;
  restore)
    python3 -c "import xml.dom.minidom,sys; xml.dom.minidom.parse(sys.argv[1])" "$DIR/prefs-backup.xml"
    adb -s $D shell am force-stop $PKG
    adb -s $D push -q "$DIR/prefs-backup.xml" /data/local/tmp/nx-prefs.xml
    adb -s $D shell "run-as $PKG sh -c 'cat /data/local/tmp/nx-prefs.xml > $PREFS'"
    adb -s $D shell rm /data/local/tmp/nx-prefs.xml
    adb -s $D shell input keyevent HOME
    sleep 3
    if adb -s $D shell run-as $PKG cat $PREFS | cmp -s - "$DIR/prefs-backup.xml"; then
      rm -f "$DIR/prefs-backup.xml" "$DIR/prefs-apply.xml"; echo "restored (identical), backup removed"
    else
      echo "restored, but the app rewrote its prefs on start: compare with $DIR/prefs-backup.xml"
    fi ;;
esac
