#!/bin/sh
printf '['; first=1
for f in music/*; do [ $first ] || printf ','; first=; printf '"%s"' "$(basename "$f")"; done
echo ']'
