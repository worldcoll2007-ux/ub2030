#!/bin/bash
# asm.sh <folder with the 15 scenes> <out.mp4> [score.wav] : joins the scenes, adds the music, then makes the file to send (H.264, about 13 Mbit/s)
set -e; d=$(realpath "$1"); o="$2"; w="${3:-/home/claude/trailer_ub/score.wav}"; l=$(mktemp /tmp/listXXXX.txt)
for n in dawn metro mcar sport drive cops club casino park job season zombie net dev logo; do [ -s "$d/$n.mp4" ] || { echo "missing $n"; exit 1; }; echo "file '$d/$n.mp4'" >> $l; done
ffmpeg -y -loglevel error -f concat -safe 0 -i $l -i "$w" -map 0:v -map 1:a -c:v libx264 -preset medium -crf 20 -maxrate 14M -bufsize 28M -pix_fmt yuv420p -profile:v high -colorspace bt709 -color_primaries bt709 -color_trc bt709 -af "volume=-1.6dB,alimiter=limit=0.84:level=false" -c:a aac -b:a 256k -movflags +faststart "${o%.mp4}.tmp.mp4"
mv "${o%.mp4}.tmp.mp4" "$o"; ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height,nb_frames -of compact "$o"
