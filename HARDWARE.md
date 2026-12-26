# Hardware and graphics

Verify the laptop in its current state, resolve driver issues and test again before desktop setup.

## A. Identify the machine

Confirm Fedora edition and release, kernel, Plasma and KWin versions, and session type. These desktop recipes target Plasma 6 on Wayland. Use the integrated GPU for everyday work and test NVIDIA offload with a demanding app. Check display routing separately.

Read sys_vendor and product_name under /sys/class/dmi/id, firmware mode, Secure Boot, display outputs, power profiles and GPU PCI IDs. Run lspci -nnk and check each GPU's Kernel driver in use. Check for existing driver packages, repositories, blacklists, global PRIME environment overrides and GPU management services. Inspect relevant boot errors locally. Missing NVIDIA can mean firmware Eco mode. Confirm the physical model and supported hybrid mode before suggesting a firmware change. Record prior mode.

## B. Resolve drivers and tools

1. Report findings and ask permission for a specific transaction with package sources, restart needs and fallback. Keep the last working kernel or Atomic deployment. Check available space and kernel updates. Use current release-specific instructions. Use a single compatible driver source. For Atomic use its documented deployment and signing process, not host DNF instructions.
2. Resolve missing commands with the Fedora package provider search, e.g. dnf provides '*/glxinfo'. Check pciutils, mokutil, Mesa GL/EGL and Vulkan diagnostics, vulkan-tools, switcheroo-control, NVIDIA management tools and relevant Intel firmware/Mesa packages. Install only missing appropriate components. Confirm Intel uses the supported i915 or xe driver and hardware rendering. Check VA-API with vainfo on the Intel render node when video playback matters.
3. Match the NVIDIA PCI ID to the currently supported driver branch. Consult [RPM Fusion NVIDIA](https://rpmfusion.org/Howto/NVIDIA) and [Secure Boot](https://rpmfusion.org/Howto/Secure%20Boot) live. For conventional Fedora a supported recent GPU may use akmod-nvidia. Verify branch, kernel development files, matching userspace and whether 32-bit libraries are needed for Steam. Preserve the current Secure Boot setting. Follow the signing guide, let the owner handle passwords and firmware enrollment, and verify enrollment and module signer. Never share keys. Before reboot verify the build finished for the actual target kernel with modinfo -k TARGET_KERNEL nvidia and inspect akmods failures. Do not reboot on a failed build. Ask before reboot and leave resume instructions.
4. After login recheck uname -r, lspci -nnk, module version and signer, nvidia-smi if using the NVIDIA driver, and kernel messages for rejected modules, firmware errors or GPU faults. Check Wi-Fi, Bluetooth, keyboard brightness, touchpad, speakers, mic, webcam, charging and function keys. Resolve missing firmware through supported sources. Offer firmware updates separately with AC power and consent.
5. For supported ASUS ROG/TUF machines consult the [ASUS Linux Fedora guide](https://asus-linux.org/guides/fedora-guide/) or [Atomic guide](https://asus-linux.org/guides/fedora-silverblue-guide/). Offer asusctl and asusctl-rog-gui (ROG Control Center) where supported. Verify package trust, asusd status and controls actually exposed by asusctl armoury list or the installed equivalent. Confirm the GUI opens and reads real profile/charge controls. Keep dGPU available for offload. For other brands use the matching supported tools only. Never disable a GPU driving an active screen.

## C. Prove switching

Use the owner's graphical terminal. Confirm switcheroo-control.service is available and running, enable it if needed with approval. See [switcherooctl manual](https://man.archlinux.org/man/switcherooctl.1.en). Run these individually, substituting the actual NVIDIA number from the list.

    switcherooctl list
    glxinfo -B
    switcherooctl launch -g NUMBER glxinfo -B
    vulkaninfo --summary

Check the default renderer is integrated on the intended hybrid setup, the second NVIDIA, neither llvmpipe nor software. GLX tests XWayland only. Also test a native Wayland app or game with its renderer diagnostics, then a real chosen workload launched on NVIDIA. Confirm the process with the app's GPU overlay or nvidia-smi while running. If KDE offers a dedicated-GPU launch action use it. Otherwise create a user application entry with PrefersNonDefaultGPU=true or a tested switcherooctl wrapper, preserving arguments. Test the actual menu launch, including Flatpak runtime driver compatibility where applicable. Close existing single-instance apps before retesting. Keep browsers and ordinary apps on defaults.

Close the workload and monitoring tools. Unplug external screens when safe and check the NVIDIA PCI device's power/runtime_status under /sys/bus/pci/devices after idle on battery. Repeated nvidia-smi polling may wake it. Investigate unexpected activity, including display wiring and background apps. Test AC/battery transition, brightness, sleep/resume, video and any available HDMI/USB-C outputs, then repeat offload. Ask the owner about stutter and screen glitches. Do not force runtime suspend.

Before sign-off, compare brightness and contrast after idle, lock, wake and unplugging. If brightness stays low, distinguish software dimming from backlight level and test disabling idle dimming in the affected KDE power profile only. For washed-out highlights compare HDR or extended brightness settings on the actual output. Restore any ineffective change.

For an unusually long black screen after a kernel update, check the boot timeline and akmods service journal for ongoing or failed builds before diagnosing another sleep failure. Do not interrupt a running build.

## D. Verify before desktop setup

Save a local results table with evidence, failures, unavailable tests and exact steps to launch a game on NVIDIA. Block desktop changes until the correct drivers, normal desktop rendering and real offload are verified on hybrid hardware. If a reboot, manual enrollment or owner test is pending, stop here with a resume checklist. For genuinely different hardware document why a test is inapplicable. Diagnose regressions using the known working boot entry and change log. Summarize verified results in one plain sentence and proceed directly to the desktop question in AGENTS.md.
