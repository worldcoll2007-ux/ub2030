#!/bin/bash
# render.sh <WxH> <out> [scenes]: every scene in its own process, one file each; finished ones are skipped
cd "$(dirname "$0")"; mkdir -p $2
for n in ${3:-dawn metro mcar sport drive cops club casino park job season zombie net dev logo}; do [ -s $2/$n.mp4 ] || MODE=$([ $n = zombie ] && echo free || echo city) timeout 1500 node rec.js $1 $2 $n >> $2/log.txt 2>&1; done
echo ALLDONE >> $2/log.txt
