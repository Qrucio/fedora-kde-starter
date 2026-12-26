# Ghostty on every setup

After hardware verification, install Ghostty and make it the default terminal as part of the desktop phase. Include it in the phase summary without a separate choice. Use the owner’s account for configuration and the backups in AGENTS.md.

## Install and load the profile

1. Resolve a maintained native Ghostty build for this Fedora edition. Install Zsh, JetBrainsMono Nerd Font, Starship, fzf, zoxide, Atuin, zsh-autosuggestions, zsh-syntax-highlighting and Fastfetch. Verify executable locations, plugin paths and the font with fc-match. If a dependency is unavailable, complete the working parts and identify the missing piece in the handoff.
2. Use the files below from terminal/. Paths are relative to the user’s configuration directory, usually ~/.config. Merge settings when files already exist. Check both config and config.ghostty for Ghostty overrides. Confirm the effective values with ghostty +show-config.

| File | Destination |
|---|---|
| config | ghostty/config or the active Ghostty config |
| ghostty.zsh | ghostty/ghostty.zsh |
| starship.toml | starship.toml |
| atuin.toml | atuin/config.toml |
| fastfetch/config.jsonc and fastfetch/black-prism.raw | fastfetch/ with both names preserved |

3. Adjust the Zsh command and plugin paths to installed locations. Point Fastfetch’s logo source at the installed raw file if the config root differs. Copy the animation byte-for-byte. The theme is Ghostty’s built-in TokyoNight Night with JetBrainsMono Nerd Font 11, a 130×35 window, balanced padding, integrated tabs and clipboard paste protection. Run ghostty +validate-config. If the installed version rejects async-backend, use its supported default.
4. Add this line once to the active interactive .zshrc, merging any existing shell initialization so each tool loads once. Ghostty launches Zsh directly and the account login shell stays the same.

```zsh
source "${XDG_CONFIG_HOME:-$HOME/.config}/ghostty/ghostty.zsh"
```

5. Run zsh -n on the profile and .zshrc separately. In a new Ghostty window confirm the prism banner, prompt, completion, suggestions, syntax colors, Ctrl+R search, arrow-key history and zoxide. Atuin uses local shell history. Explain that bare ls opens a searchable directory picker, Escape cancels and ls -la prints a regular listing.

## Make Ghostty the default

* In KDE System Settings → Default Applications → Terminal Emulator, select Ghostty. Verify the TerminalApplication and TerminalService entries in the General group of kdeglobals where available. Resolve the installed desktop ID, normally com.mitchellh.ghostty.desktop.
* Make that ID the first terminal choice in xdg-terminals.list, retaining fallbacks. Check desktop-specific preference files if xdg-terminal-exec opens a different app. Set Vicinae’s terminal preference to Ghostty and verify its terminal alias.
* In KDE Keyboard → Shortcuts, assign Windows + Enter (Meta+Return) to Ghostty’s application launch action. Transfer a prior terminal binding to Ghostty. Preserve accessibility actions and report any unresolved conflict. Press it twice from the desktop and verify new Ghostty windows.
* Install terminal/com.mitchellh.ghostty.desktop as an executable KDE service menu under ~/.local/share/kio/servicemenus/ or the matching XDG data directory. This belongs in servicemenus, separate from the application launcher. Check Dolphin’s “Open Ghostty Here” on a folder containing spaces and verify pwd. Test the default-terminal action separately. Dolphin’s embedded terminal is a different feature.

Confirm the default and shortcut again after the next login.
