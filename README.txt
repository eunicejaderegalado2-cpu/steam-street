STEAM STREET MANAGER - DESKTOP APP (Windows)

One-time: install Node.js LTS from https://nodejs.org (next, next, finish).

A) Just run it:  double-click  1-Run-App.bat
B) Make a real installer:  double-click  2-Build-Installer.bat
   (needs internet the first time). When it finishes, open the "dist" folder
   and run "Steam Street Manager Setup 1.0.0.exe". It installs the app with a
   Desktop and Start Menu shortcut, like any other program.

Moving your data: the desktop app keeps its own storage. In your current copy go to
Back up/Settings > Copy JSON, then open the desktop app > Back up/Settings > Restore > paste > Import JSON.
Keep the app open for the due-order alarm to ring.

UPDATES (no reinstall needed)
Whenever a new version is ready, you get a new steam-street.html file.
Open the desktop app > Back up/Settings > Desktop updates > Choose updated file.
Your orders and settings stay. Optional: host that file at a web link (GitHub Pages, Netlify Drop)
and paste the link in "Auto-update link" so the app checks it every time it opens.
"Use built-in version" goes back to the version that came with the installer.
