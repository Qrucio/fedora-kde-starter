# Set up Fedora KDE

Work in the owner’s desktop session. Start with HARDWARE.md. Verify graphics before changing the desktop. Use FIXES.md when a symptom appears.

## Conversation

Ask these three questions one at a time, using answers already given.

1. During the initial read-only check, ask “What do you mostly use your laptop for? Classes, browsing, gaming or editing videos?” Pick a realistic test based on the answer.
2. Once graphics work, ask “Would you like your friend’s dark desktop and shortcuts, just the shortcuts with your current look, or to pick things yourself?” Recommend the first option if they’re unsure.

3. Follow the app menu in EXTRAS.md for every preset. Include Spotify in the base setup and Blip as the default transfer app. In the same multi-select menu, show Helium, Ardia, Google Chrome and Zen Browser alongside VLC and Steam with Proton. Accept any combination. Reuse choices already given.

Make technical decisions from the installed software, hardware and language. Explain the result in everyday words. In custom mode, discuss one requested feature at a time. The module guides are recipes you can consult as needed.

## Applying changes

Group the work into hardware and desktop phases. For each phase, describe the visible changes, any new software sources or elevated privileges, and how to undo them. Get approval once for that scope. Pause for new risks, restarts or actions that need the owner. Have the owner handle credentials directly.

Create a dated backup under ~/.local/state/fedora-kde-setup with umask 077. Record package versions, service states, shortcuts and changes. Preserve each affected file with cp -a and its relative path, marking new files as ABSENT. Respect managed symlinks and XDG paths. Use KDE settings or supported APIs for live configuration. Install selected bin helpers with install -Dm755 into ~/.local/bin as the owner.

## Set up the selected apps

Install and configure Ghostty from TERMINAL.md on every setup, including custom and basics. Include it with Spotify, Blip and selected extras in the desktop approval. Treat Ghostty as a required component, with no separate preference question. For Steam, complete STEAM.md. Install and configure them before arranging panel icons and launcher shortcuts. Follow the setup and testing steps in EXTRAS.md. Include the results in the handoff.

## Desktop presets

Both presets include the following features. Preserve existing shortcut assignments where they conflict, especially accessibility bindings.

* **App search** — Follow LAUNCHER.md. Set Alt+Space to open Vicinae. Merge the appearance, navigation and action-panel settings from launcher/preferences.json. Additional providers, clipboard storage, indexing, and automatic paste require opt-in.
* **Taskbar** — Start visible. Bind Meta+Alt+S to the panel helper in DESKTOP.md.
* **Floating video** — Configure manual picture-in-picture for each selected browser (or the existing default if none are selected) using DESKTOP.md.
* **Screenshots** — Follow EXTRAS.md for Print to copy a region and Meta+Shift+T to copy text in the current language.

The full preset adds the dark style, fonts and bottom panel from DESKTOP.md. Use the remaining recipes for custom requests.

## Verify and hand over

Test each change. If it fails, restore that component and continue independent work. Ask for a hands-on check when the result depends on what the owner sees or hears.

Finish with the working shortcuts, any unresolved issues, tests still needed and the local backup path. To undo changes, reverse the log, restore prior bindings and service states, then restore affected settings while preserving later edits. Remove kit-created files only if unchanged. For a broken Plasma override, move it aside from a TTY, restore its predecessor and sign back in.
