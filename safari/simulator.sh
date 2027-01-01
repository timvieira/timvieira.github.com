D=$(xcrun simctl list devices available | grep -E "iPhone 1[5-9]" | head -1); id=$(echo "$D" | grep -oE "[0-9A-F-]{36}"); echo "Simulator: $D"; xcrun simctl list runtimes | grep iOS | tail -1
xcrun simctl boot "$id"; xcrun simctl bootstatus "$id" -b > /dev/null; sleep 20
S=https://timvieira.github.io/; mkdir -p safari/shots
look() { xcrun simctl openurl "$id" "$S$2"; sleep "$3"; xcrun simctl io "$id" screenshot "safari/shots/sim-$1.png" > /dev/null 2>&1 && echo "sim $1 ok"; }
# This Mac emulates the phone slowly, so the waits are long.
look warmup "" 45; look post blog/importance-sampling-with-auxiliary-randomness/ 80
