# Choose useful extras

Reuse compatible apps already installed. Use Fedora packages or verified Flatpaks where available, check publishers and explain integration differences. Sign-ins and subscriptions belong to the owner.

## Capture

Check spectacle --help for the flags in bin/spectacle-copy-region, wl-copy from wl-clipboard, Python 3, Pillow, notify-send, libtesseract and the requested traineddata packs. Verify the library and TESSDATA_DIR paths in bin/spectacle-ocr-region. It reads ocrLanguages in spectaclerc and falls back to English or an available language. Install the chosen helpers per AGENTS.md. Bind via LAUNCHER.md. Test with a harmless sentence, paste into an editor, then test cancellation and an image paste. OCR notifications omit the recognized text. Remind the owner that clipboard managers can retain both images and text.

## Sound and calls

Ask “Do you swap between headphones and speakers, or also share individual app audio on calls?” For switching install bin/pick-audio-output with Python 3, pactl, PipeWire Pulse compatibility and Vicinae dmenu support. Check pactl -f json list sinks and vicinae dmenu --help. Play music, select another device, verify the existing stream moves, then switch back. The helper moves all playback streams. Avoid using it during custom routing.

For browser meetings, test built-in tab audio sharing first. Call processing can suppress music mixed into a microphone. Confirm playback with a listener before relying on this route. If wpctl lists virtual devices but Plasma hides them, enable Show virtual devices in the Audio Volume applet. Reopen OBS after a PipeWire restart.

For opt-in advanced routing only, check existing PipeWire nodes for collisions. Stage audio/60-obs-virtual-audio.conf under ~/.config/pipewire/pipewire.conf.d first. Sign back in when convenient. Check wpctl status for OBS Virtual Sink and OBS Virtual Mic. Set OBS monitoring device to that sink and enable monitoring only for desired sources. Select OBS Virtual Mic in a local test recorder. For optional direct sharing add 61-share-to-meet.conf alongside it, reload at a safe time, keep physical headphones as default and send only a chosen music app to Share to Meet through the volume mixer. Keep calls out of that sink and mute duplicate desktop capture. Verify local playback, remote audio and mic separately in a private recording before a call. Remove drop-ins in reverse order if feedback or routing problems arise. Restore original devices.

## Browser and messaging choices

Offer Dark Reader, SponsorBlock, Global Speed, Plasma Integration, Vicinae Integration, Proton Pass, Proton VPN, Peek Pop, Better Lyrics, GoFullPage, Control Panel for Twitter, Free Download Manager and uBlock Origin where compatible. Ask separately about Tampermonkey and review scripts individually. Use official browser stores. Avoid duplicate blockers, password managers or automatic PiP tools. In Zen offer Disable Status Bar, Animations Plus, Pimp your PiP, Vertical Split Tab Groups and Better Unloaded Tabs. Explain hiding status reduces link visibility. Check downloads, portal file picker, tab search, video playback, screen sharing and PiP. Offer a separate fresh Meet profile for isolated calls.

For Vesktop offer BetterGifPicker, ClearURLs, ImageZoom, QuickReply, SpotifyControls and WebScreenShareFixes after discussing third-party client implications. For Spotify offer Spicetify Marketplace only if requested, explain update breakage and keep a stock restore path. For dictation offer Wispr Flow or OpenWhispr, discuss local versus cloud processing, microphone access and Ctrl+Space conflicts with input methods.

## Terminal and editor

For a developer terminal install Ghostty, Zsh, JetBrainsMono Nerd Font and Starship first. Verify the shell path, installed font and theme. Merge terminal/config into the Ghostty config and terminal/starship.toml into the Starship config. Keep clipboard paste protection. Test a new window before closing the old one.

Offer fzf, zoxide, Atuin, zsh-autosuggestions and zsh-syntax-highlighting. Merge only missing initialization into interactive .zshrc. Use installed plugin locations and supported commands. Load fzf --zsh, zoxide init zsh, atuin init zsh --disable-up-arrow and starship init zsh through the respective shell initialization snippets. Load highlighting last. Leave history sync off unless requested. Validate with zsh -n and a new interactive shell. Offer a Dolphin service menu using ghostty +new-window --working-directory=%f for one local directory. To put the action at the top level, adapt the installed Ghostty service menu under the user KIO servicemenus directory, set X-KDE-Priority=TopLevel and mark that reviewed desktop file executable. Test a path with spaces. For Zed offer VS Code bindings, Vim mode off, autosave on window change, UI 16, JetBrains Mono 15 and default icons.

## Application menu

### Check what Fedora already provides

Inventory installed RPMs, Flatpaks and application entries on the laptop. Check the actual browser, file manager, document viewer, office tools and media player. Common names to look for include Firefox, Dolphin, Okular, Gwenview, Haruna and KDE Connect. Summarize what is already available in one sentence. Use the installed apps for those roles.

Include Spotify for music in every preset. Use Blip for device transfers and as the transfer shortcut target. Reuse working installations. If either is missing, resolve the current Linux package from a trusted source. For Flatpak check com.spotify.Client and net.blip.Blip. Test Spotify startup and playback after sign-in. Open Blip and test a small disposable file with an owner-approved device when available.

### Ask once about extras

Show all four browsers together, marking any already installed. Reuse those installations. Omit other choices already answered. Keep VLC available even if another player is present. For existing Steam, offer the Proton setup if needed. Add at most two relevant options from the shortlist. For example, the agent could ask the following.

> I’ll set up Spotify for music and Blip for sending files. Which extras would you like?
>
> **Browsers — pick as many as you like**
>
> 1. Helium
> 2. Ardia
> 3. Google Chrome
> 4. Zen Browser
>
> **Other apps**
>
> 5. VLC — play videos (recommended)
> 6. Steam with Proton — play compatible Windows games
>
> Reply with numbers like “1, 3, 5”, app names, “all browsers”, or “just the basics”. You can also say “make Chrome my default”.

“Just the basics” means Spotify and Blip. For “your picks”, include VLC and add Steam if the owner mentioned gaming. Confirm any substitute for an unavailable app.

“All browsers” selects 1 through 4. Keep the existing default unless the owner names a replacement. Install and test every selected browser independently. Verify KDE launcher entries, video playback and floating video in each. Check that links from another app open in the intended default. If a browser is unavailable, complete the other selections and flag it in the handoff.

### Install, configure and verify

1. Resolve each choice to a trusted package for this Fedora edition. Include any new source, paid requirement or unusual permission in the desktop approval. Handle the packaging decisions yourself.
2. Install missing selections and apply the relevant recipes below or elsewhere in this guide. Keep existing file associations unless the owner requests a change. Let them sign in directly.
3. Confirm each selection appears in KDE and the chosen launcher. Launch it as the owner and test a basic task, such as opening a sample document, playing a local clip or creating a disposable note. For a browser, follow DESKTOP.md. For Steam, follow STEAM.md through the game test.
4. Report what works and flag pending sign-ins or device pairing. Continue with the other picks if one fails.

### Options for building the shortlist

* Notes and study — TickTick, ONLYOFFICE, Rnote.
* Transfer and remote work — RustDesk, Termius. Keep unattended access disabled.
* Credentials — Proton Pass, Ente Auth.
* Media and downloads — Stremio, qBittorrent, Free Download Manager.
* Creative — OBS Studio, Kooha, Kdenlive, Switcheroo. Check supported Linux options and licensing before considering Affinity.
* Chat — Telegram, Vesktop. Development — Zed, T3 Code, OpenCode, Antigravity, btop.
* Utilities — Gear Lever for trusted AppImages.

## Small KDE conveniences

Offer these once the core setup passes. Ask which habits the owner wants to keep.

* Dolphin can start in Downloads without restoring old tabs. Ask about newest-first sorting for Downloads separately from the global view and file picker. Test another directory to confirm its preferences survived.
* For drag and drop, preserve the action menu unless the owner prefers automatic moves on the same device. Where supported choose MoveIfSameDevice and demonstrate Shift for move, Ctrl for copy and Ctrl+Shift for link with disposable files.
* If Do Not Disturb hides transfer progress, offer standalone job windows in Plasma notification settings (Jobs / InNotifications=false in plasmanotifyrc where supported). Verify a file transfer while DND is active.
* Offer a Wayland-compatible color picker on Meta+Shift+C, such as Gluur if available from a trusted source. Verify the selected color pastes correctly.
