# Steam and Proton

Use this recipe when Steam is selected. Start after the graphics checks in HARDWARE.md. Include the client, Proton and required runtimes in the plan. Let the owner sign in and handle Steam Guard directly.

## 1. Install and start Steam

Identify the existing install with rpm -q steam, flatpak info com.valvesoftware.Steam and the KDE launcher. Reuse one working client. On conventional Fedora with RPM Fusion available, the native package is steam. For Flatpak, verify the Steam source and update matching graphics runtimes. Check the selected client has the required 32-bit and 64-bit Vulkan support for the installed drivers. Keep libraries on a Linux filesystem where possible.

Launch from the graphical session as the owner. For diagnostics use /usr/bin/steam for the Fedora RPM or flatpak run com.valvesoftware.Steam for Flatpak. The first launch can download and unpack the client and runtime before showing a window. Tell the owner when the download is progressing. Check terminal output and bootstrap_log.txt under the client's logs directory. Typical locations are ~/.local/share/Steam/logs and ~/.var/app/com.valvesoftware.Steam/.local/share/Steam/logs.

* If downloads or extraction are progressing, let them finish. If stalled, check free space, connectivity and the last repeating error.
* If launching directly works but the menu fails, compare the user steam.desktop Exec entries and command -v steam with the working launch path. Back up stale overrides before restoring the packaged launcher. Refresh the KDE application cache and retest the pinned icon.
* For a modified RPM launcher, resolve the target with readlink -f /usr/bin/steam and check rpm -V steam against the installed package. If its launcher was replaced, back up the changed files, get approval to reinstall the same trusted package and verify it again. Point KDE at the restored package entry so future updates apply.
* If Steam hangs after adding a third-party plugin, use its supported disable option and test the stock client. For a blank window check the web helper logs and graphics runtime. Preserve game libraries, saves and account data.

Confirm the login or library window appears. Use Steam → Exit, allow shutdown to finish and reopen from KDE. Test both launches before reporting success.

## 2. Download Valve Proton and check compatibility

After sign-in open Steam Settings → Compatibility. Check Steam Play for Windows titles and enable it if the installed client exposes a toggle and it is off. Use Valve’s recommended default. In Library include Tools, locate the current stable numbered Proton release and install it if missing. Let Steam finish the downloads, including any Steam Linux Runtime dependencies. Confirm installed status in Tools and check Downloads for failures.

Choose an owned Windows game the owner wants to play. Prefer an installed title or a small approved download. For a game needing a specific version, use its Properties → Compatibility to select the matching Valve Proton build. If stable fails, try Proton Experimental for that game, let it download, and compare. Restore the original choice if it worked better. Check game-specific publisher and anti-cheat support before diagnosing a driver problem. See [Valve’s Proton guide](https://github.com/ValveSoftware/Proton).

## 3. Verify the game

Launch the game through Steam, allow first-run setup and reach a playable scene. Confirm the game process uses NVIDIA with the game overlay or GPU diagnostics from HARDWARE.md. Check sound, controls and a second launch. Close the game and check idle behavior. If downloads interfere with normal browsing, test a temporary Steam bandwidth cap.

Report the client launch result, installed Proton version, tested game and GPU. If login or an owned test game is unavailable, mark the remaining steps pending and give the owner one clear way to resume.
