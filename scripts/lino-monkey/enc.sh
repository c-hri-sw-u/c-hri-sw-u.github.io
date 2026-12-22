#!/bin/bash
# enc.sh <a|b> <colour> <frames>: the clip and its poster on a flat card
# Tagged as sRGB: with BT.709's curve a Mac's browser lifts the dark ground, and the card brightens as the clip takes over from its poster
ffmpeg -v error -y -framerate 30 -i all/%04d.png -vf "crop=1080:1230:0:90,pad=1170:1290:45:0:color=black@0,scale=780:860:flags=lanczos,format=gbrap,split[a][b];[a]drawbox=c=$2:t=fill:replace=1[bg];[bg][b]overlay=format=gbrp,format=gbrp,scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p" -frames:v ${3:-9999} -c:v libx264 -crf 21 -preset medium -tune animation -colorspace bt709 -color_primaries bt709 -color_trc iec61966-2-1 -bsf:v h264_metadata=transfer_characteristics=13 -color_range tv -movflags +faststart -an out/monkey-$1.mp4
ffmpeg -v error -y -i out/monkey-$1.mp4 -frames:v 1 out/p-$1.png && cwebp -quiet -q 86 out/p-$1.png -o out/monkey-$1-poster.webp
