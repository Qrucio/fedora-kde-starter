# Desktop and browser recipes



## Display and input options

For battery-conscious users, compare supported lower and higher refresh rates at native resolution on the internal display. Test unplug, reconnect and resume before offering automation. Keep external screens unchanged. Offer per-device KDE touchpad scroll speed, natural scrolling and flat mouse acceleration separately. Try a 0.4 scroll factor only if default scrolling feels too fast.

## Dark desktop

* Apply Breeze Dark first, without resetting layout. Use Breeze Dark icons, Breeze window decorations, Inter 10 for UI, Inter 8 for small text and JetBrainsMono Nerd Font Mono 10 for fixed text. Match GTK dark preference and Inter. Set a comfortable display scale and cursor size on their screen.
* Offer Darkly widget style and color scheme only if maintained for their Qt/Plasma release. Optional Better Blur DX uses strength 10, noise 2, saturation 110 and refraction mode 1 as starting values. Check compatibility and test before turning off standard blur. Use one blur effect at a time. Restore standard blur if rendering fails. Offer Magic Lamp instead of Squash, hide cursor while typing, bottom-right Show Desktop, two horizontal desktops with wraparound, and 4px tiling gaps.
* Use panel edit mode. Bottom, 40 logical pixels, Fedora icon on Kickoff, flexible spacer, centered icons-only tasks, flexible spacer, system tray with battery percentage and digital clock with date hidden. Pin their file manager, chosen browsers, music app, terminal and editor using discovered desktop IDs. Offer Modern Clock and KDE Control Station separately. Check tray access, maximized windows, scaling and fullscreen playback.

## Pin and unpin

Install bin/toggle-panel-pin as an executable and register the absolute path as a KDE command shortcut. It uses Python 3 and busctl. One panel is detected automatically. For multiple panels run it without arguments to list matches, identify the chosen panel in Plasma and pass its numeric ID as argument. With one panel running it toggles immediately. State lives under XDG_STATE_HOME/panel-pin or ~/.local/state/panel-pin. It remembers the last non-pinned mode and floating choice. First unpin defaults to floating auto-hide. Test twice, including after login. If Plasma denies scripting, use panel settings manually.

## KWin packages

Each folder under kwin/scripts or kwin/effects is one complete source package. Inspect metadata.json. Check kpackagetool6 --list-types and --help. Use the matching KWin/Script or KWin/Effect type with --install and an absolute package directory, as the desktop user. Check for existing IDs before upgrading. Enable selected scripts in System Settings → Window Management → KWin Scripts and effects under Desktop Effects. If absent check the relevant kwinrc Plugins key (package ID plus Enabled), reconfigure through KWin D-Bus if supported or arrange a normal sign-out. Verify actual behavior. Undo by disabling and removing only the new package with the same type and ID.

* almost-maximize registers Ctrl+Alt+Meta+C. Check a resizable window centers at 90% of the usable area.
* vicinae-no-animation grabs open/close animations. Compare launcher responsiveness before and after.

## Picture in picture

Repeat for each selected browser. Use the matching bundled script for Ardia, Helium or Zen. For Chrome start with detected KDE window rules. Verify manual PiP first. Zen offers automatic switching in browser preferences and the optional Pimp your PiP mod. In Helium offer Automatic Picture-in-Picture after reviewing its permissions. For Ardia check its installed browser settings. Use one trigger per browser.

1. Open a public test video. Use KDE Window Rules → Add New → Detect Window Properties on the actual PiP. Match exact app class AND a narrow PiP title. Expected classes include ardia, helium, net.imput.helium, zen, zen-browser or app.zen_browser.zen. English title regex is `^[Pp]icture[- ][Ii]n[- ][Pp]icture$`. Use the localized title when needed. Inspect the script matcher too. If it differs adapt a staged copy and retest.
2. Set Keep above to Force temporarily where available, Skip taskbar, pager and switcher to Force Yes, and focus stealing prevention to Extreme for PiP only. Confirm ordinary windows are unaffected. Merge through the UI, preserving existing rule order and IDs.
3. Enable the corresponding placement package. Test bottom-right placement with 24px margins, retained typing focus, manual move, aspect ratio after resize, reopening, a second screen and panel access. Check KWin logs if the script API changed. For Chrome or Firefox use detected rules first and adapt a copy with a new plugin ID only after inspecting actual classes and titles.
4. Optional Helium exceptions for Meet pop-outs and DaTimer need separate narrow rules. Confirm pop-out titles cannot match a regular tab before forcing above.

## Advanced desktop widget fade

Explain the update risk and ask separately. widget-fade.patch targets Plasma 6.8.4 desktop containment. It hides widgets while a window is focused and reveals them on Peek at Desktop or edit mode. Locate the installed org.kde.desktopcontainment package. Copy that version to a staging folder. From there run patch --dry-run --fuzz=0 -p1 < /absolute/path/widget-fade.patch. If context or imports differ, skip or port deliberately. Apply to staging only, inspect diff and validate QML. Install the staged package under the user's local plasma/plasmoids directory only after backing up existing overrides. Sign in again and test widget dragging and editing. Remove or rebase after Plasma upgrades.
