# A keyboard-first desktop

For optional clipboard history, agree on retention and paste behavior first. History may retain sensitive text and images. Limit indexing to folders the owner selects.

## Vicinae

1. Install a compatible Vicinae build from a source the owner accepts. Check vicinae --help and the installed config schema against launcher/preferences.json. The file is a merge example for 0.31.2. Start once, quit before editing, preserve JSON comments where practical, and merge selected leaves into ~/.config/vicinae/settings.json. Preserve existing providers. Remove unavailable app IDs and declined providers. Set clipboard, emoji and snippet actions according to consent. For paste on Wayland verify the supported backend with harmless text. Do not grant broad input-device permissions automatically.
2. Use the shipped vicinae.service as a user service if provided. Check systemctl --user status vicinae.service and enable with --now if appropriate. Use one autostart method. Test vicinae toggle twice. Set the terminal via the launcher UI or xdg-terminals.list using the actual desktop ID. Choose favorites in order, for example music, browser, terminal, coding app and file transfer. Set fallback files:search then @mblode/store.raycast.google-search:index only if online search is wanted. Explain when text leaves the computer.
3. Review aliases in the JSON. Try f, g, vic, terminal, sys, obs, ssh, op and auth only for installed providers. Choose folders in File Search and wait for indexing. Verify Ctrl+K actions, arrow wrapping, Escape, reset on close, emoji and clipboard in a plain editor. Adjust 60% opacity for contrast. Offer the no-animation effect from DESKTOP.md.
4. Ask which extensions are useful. Install from the launcher's store, verifying publisher, permissions and dependencies. For compatible browsers install Vicinae Integration and verify native messaging via its supported setup. Test finding a harmless open tab. Check Flatpak sandbox compatibility before granting any access. Let the owner authorize each integration locally.

### Extension menu

* Start with Downloads Manager, Google Search, Bluetooth, Process Manager and Reminders.
* Developer choices include Port Manager, Systemd, Unix Timestamp, Ray.so, SVGL and the native Vicinae Zed Recents integration (see FIXES.md).
* Media choices include Spotify Player, GIF Search, Meme Generator, ProtonDB Search and Video Downloader.
* Ente Auth and Home Assistant need separate consent and fresh credentials. Resolve the local CLI path.

## Shortcuts

Check Meta+Alt+S for Toggle Screen Reader and Meta+Q for Manage Activities before assigning them. Preserve accessibility shortcuts and choose an alternate panel binding if occupied. A desktop file edit may leave a previously registered shortcut unchanged. Verify the active KDE assignment after login. Offer Shift+Print as an additional full Spectacle shortcut.

Use KDE System Settings → Keyboard → Shortcuts → Add command or application. Inspect conflicts first. Where command entries need a shell use a small executable wrapper. Use absolute resolved paths for kit helpers. Unassign only the exact conflicting bindings from KRunner, Klipper, Spectacle or Emoji Picker after testing replacements. Keep an alternate launcher shortcut.

| Keys | Command or KDE action |
|---|---|
| Alt+Space | vicinae toggle |
| Meta+V | vicinae cmd launch clipboard:history |
| Meta+. | vicinae cmd launch core:search-emojis |
| Meta+Enter | Ghostty |
| Meta+Alt+S | toggle-panel-pin |
| Print | spectacle-copy-region |
| Meta+Shift+S | Spectacle |
| Meta+Shift+T | spectacle-ocr-region |
| Meta+Tab / Meta+Shift+Tab | Next / previous desktop |
| Meta+Alt+1 or 2 | Select desktop |
| Alt+Tab | Switch windows |
| Meta+Q / Meta+M | Close / minimize |
| Meta+Up / Left / Right | Maximize / tile left / tile right |

## Optional Hyper

Ask “Tap Caps Lock for normal Caps Lock and hold it for shortcuts?” Explain keyd is system-wide. Check existing remappers and keyd device listing, avoid virtual inputs and restrict to intended keyboards. Merge into the selected device configuration, preserving existing mappings.

    [main]
    capslock = overload(hyper, capslock)

    [hyper:C-A-M]
    f1 = C-A-M-1

Validate with the installed keyd tools before enabling or reloading keyd. Keep a recovery terminal available. Test typing, tap, hold and release. Hyper means Ctrl+Alt+Meta. KDE can bind these chords without keyd too. Ask which apps should occupy the following slots.

| Hyper plus | Action |
|---|---|
| H / L / Enter / J | Tile left / right, maximize, peek at desktop |
| C | Almost Maximize script |
| Minus / Equal / 0 | Volume down / up / mute |
| 9 | pick-audio-output |
| S | spectacle-copy-region |
| F | vicinae cmd launch files:search |
| D | vicinae cmd launch @thomas/store.raycast.downloads-manager:manage-downloads |
| A / B / G | Antigravity / Blip / Gemini |
| 1 / 2 | Spotify / T3 Code |

For apps use vicinae app launch followed by the discovered desktop ID without .desktop, or KDE's native application shortcut. Check installed command IDs before binding. Use stable application paths. Test conflicts after logout and retain only working entries.
