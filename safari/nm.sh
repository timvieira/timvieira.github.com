id=$(xcrun simctl list devices available | grep -E "iPhone 1[5-9]" | head -1 | grep -oE "[0-9A-F-]{36}"); xcrun simctl boot "$id"; xcrun simctl bootstatus "$id" -b > /dev/null; sleep 20; mkdir -p safari/shots
U=https://timvieira.github.io/blog/black-box-optimization/
xcrun simctl openurl "$id" "$U"; sleep 75; xcrun simctl openurl "$id" "$U?1#nelder-mead"; sleep 60
for i in 1 2 3 4; do xcrun simctl io "$id" screenshot "safari/shots/sim-$i.png" > /dev/null 2>&1 && echo "sim $i ok"; sleep 6; done
