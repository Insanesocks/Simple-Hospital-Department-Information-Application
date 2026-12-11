# Starts the Expo dev server and shows the QR code for Expo Go.
# Uses a temporary Node 22 because this PC's Node 20 is too old for Expo.
New-Item -ItemType Directory -Force "$env:APPDATA\npm" | Out-Null
Set-Location $PSScriptRoot
npx -y -p node@22 -- node node_modules/expo/bin/cli start
