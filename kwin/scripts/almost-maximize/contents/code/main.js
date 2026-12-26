const RESTORE_GRACE_MS = 300;

function computeTargetGeometry(win) {
    const area = workspace.clientArea(KWin.PlacementArea, win);
    if (!area || area.width <= 0 || area.height <= 0) {
        return null;
    }

    const width = Math.round(area.width * 0.9);
    const height = Math.round(area.height * 0.9);
    const x = Math.round(area.x + (area.width - width) / 2);
    const y = Math.round(area.y + (area.height - height) / 2);

    return { x: x, y: y, width: width, height: height };
}

function geometryMatches(a, b) {
    return (
        Math.abs(a.x - b.x) <= 1 &&
        Math.abs(a.y - b.y) <= 1 &&
        Math.abs(a.width - b.width) <= 1 &&
        Math.abs(a.height - b.height) <= 1
    );
}

function applyAlmostMaximize(win) {
    const target = computeTargetGeometry(win);
    if (!target) {
        return;
    }

    const current = win.frameGeometry;
    if (current && geometryMatches(current, target)) {
        return;
    }

    win._almostMaximizeApplying = true;
    try {
        win.frameGeometry = target;
    } finally {
        win._almostMaximizeApplying = false;
    }
}

function hookWindow(win) {
    if (win._almostMaximizeHooked) {
        return;
    }
    win._almostMaximizeHooked = true;

    win.frameGeometryChanged.connect(() => {
        if (win.deleted || win._almostMaximizeApplying) {
            return;
        }
        if (Date.now() > (win._almostMaximizeUntil || 0)) {
            return;
        }
        if (win.move || win.resize) {
            win._almostMaximizeUntil = 0;
            return;
        }
        if (win.fullScreen || win.tile || win.maximizeMode !== 0) {
            return;
        }
        applyAlmostMaximize(win);
    });
}

function almostMaximize() {
    const win = workspace.activeWindow;
    if (!win || !win.normalWindow || !win.resizeable || !win.moveable) {
        return;
    }

    const wasConstrained = Boolean(win.fullScreen || win.tile || win.maximizeMode !== 0);
    if (wasConstrained) {
        hookWindow(win);
        win._almostMaximizeUntil = Date.now() + RESTORE_GRACE_MS;

        if (win.fullScreen) {
            win.fullScreen = false;
        }
        if (win.tile) {
            try {
                win.tile = null;
            } catch (_e) {
                // Ignore if tile property is immutable for this window state.
            }
        }
        if (win.maximizeMode !== 0) {
            win.setMaximize(false, false);
        }
    } else {
        win._almostMaximizeUntil = 0;
    }

    applyAlmostMaximize(win);
}

registerShortcut(
    "AlmostMaximize",
    "Almost Maximize Window",
    "Ctrl+Alt+Meta+C",
    almostMaximize
);
