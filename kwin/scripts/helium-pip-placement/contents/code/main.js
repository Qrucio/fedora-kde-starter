/*
 * Enhances Helium Picture-in-Picture windows on KDE Plasma 6 (Wayland):
 * 1. Places new PiP windows cleanly in the bottom-right corner of PlacementArea.
 * 2. Prevents new PiP windows from stealing focus from the active window.
 * 3. Enforces uniform (aspect-ratio-locked) resizing on interactive resize finish,
 *    keeping the corner opposite the dragged edge/side anchored cleanly.
 */

const MARGIN_RIGHT = 24;
const MARGIN_BOTTOM = 24;
const INITIAL_RESIZE_GRACE_MS = 1500;
const FOCUS_STEAL_GRACE_MS = 800;

let lastNonPipActiveWindow = null;

function isHeliumWindow(window) {
    if (!window || !window.normalWindow) {
        return false;
    }
    const cls = (window.resourceClass || "").toString().toLowerCase();
    return cls === "helium" || cls === "net.imput.helium";
}

function isHeliumPip(window) {
    if (!isHeliumWindow(window)) {
        return false;
    }
    const title = (window.caption || "").toString().trim().toLowerCase();
    return title === "picture in picture" || title === "picture-in-picture";
}

function isHeliumDaTimerPip(window) {
    if (!isHeliumWindow(window)) {
        return false;
    }
    const title = (window.caption || "").toString().trim();
    return !/helium/i.test(title) && /(datimer|datimer\.netlify\.app)/i.test(title);
}

function isAnyHeliumPipForStacking(window) {
    return isHeliumPip(window) || isHeliumDaTimerPip(window);
}

function isPanelWindow(window) {
    return !!(window && !window.deleted && window.dock);
}

function constrainPipBelowPanel(pipWindow, panelWindow) {
    if (!pipWindow || pipWindow.deleted || !panelWindow || panelWindow.deleted || pipWindow === panelWindow) {
        return;
    }
    workspace.constrain(pipWindow, panelWindow);
}

function constrainPipBelowAllPanels(pipWindow) {
    if (!pipWindow || pipWindow.deleted) {
        return;
    }
    const windows = workspace.windowList();
    for (let i = 0; i < windows.length; i++) {
        if (isPanelWindow(windows[i])) {
            constrainPipBelowPanel(pipWindow, windows[i]);
        }
    }
}

function constrainAllPipsBelowPanel(panelWindow) {
    if (!isPanelWindow(panelWindow)) {
        return;
    }
    const windows = workspace.windowList();
    for (let i = 0; i < windows.length; i++) {
        const w = windows[i];
        if (w && !w.deleted && isAnyHeliumPipForStacking(w)) {
            constrainPipBelowPanel(w, panelWindow);
        }
    }
}

function cloneRect(r) {
    return { x: r.x, y: r.y, width: r.width, height: r.height };
}

function captureAspectRatio(window) {
    const fg = window.frameGeometry;
    const cg = window.clientGeometry || fg;
    if (!fg || !cg || cg.width <= 0 || cg.height <= 0) {
        return;
    }
    window._pipDecoW = Math.max(0, fg.width - cg.width);
    window._pipDecoH = Math.max(0, fg.height - cg.height);
    window._pipAspect = cg.width / cg.height;
}

function restoreFocusIfStolen(pipWindow) {
    if (!pipWindow || !pipWindow._pipNoStealUntil) {
        return;
    }
    if (Date.now() > pipWindow._pipNoStealUntil) {
        return;
    }
    if (workspace.activeWindow !== pipWindow) {
        return;
    }
    if (lastNonPipActiveWindow && !lastNonPipActiveWindow.deleted && lastNonPipActiveWindow !== pipWindow) {
        workspace.activeWindow = lastNonPipActiveWindow;
    }
}

function placeBottomRight(window) {
    if (!window || window._pipUserMoved || window._pipPlacing) {
        return;
    }
    const area = workspace.clientArea(KWin.PlacementArea, window);
    const g = window.frameGeometry;
    if (!g || g.width <= 0 || g.height <= 0 || area.width <= 0 || area.height <= 0) {
        return;
    }

    const targetX = Math.max(area.x, Math.round(area.x + area.width - g.width - MARGIN_RIGHT));
    const targetY = Math.max(area.y, Math.round(area.y + area.height - g.height - MARGIN_BOTTOM));

    if (Math.abs(g.x - targetX) <= 1 && Math.abs(g.y - targetY) <= 1) {
        return;
    }

    window._pipPlacing = true;
    try {
        window.frameGeometry = {
            x: targetX,
            y: targetY,
            width: g.width,
            height: g.height
        };
    } finally {
        window._pipPlacing = false;
    }
}

function enforceUniformResize(window) {
    const startRect = window._pipResizeStartRect;
    window._pipResizeStartRect = null;
    if (!startRect || !window._pipAspect || window._pipPlacing) {
        return;
    }

    const endRect = cloneRect(window.frameGeometry);
    const dw = endRect.width - startRect.width;
    const dh = endRect.height - startRect.height;

    // Ignore pure moves (width and height unchanged).
    if (Math.abs(dw) <= 1 && Math.abs(dh) <= 1) {
        return;
    }

    const area = workspace.clientArea(KWin.PlacementArea, window);
    const decoW = window._pipDecoW || 0;
    const decoH = window._pipDecoH || 0;
    const aspect = window._pipAspect;

    const minClientW = Math.max(120, (window.minSize ? window.minSize.width : 0) - decoW);
    const minClientH = Math.max(80, (window.minSize ? window.minSize.height : 0) - decoH);
    const maxClientW = Math.max(minClientW, area.width - decoW);
    const maxClientH = Math.max(minClientH, area.height - decoH);

    let clientW = Math.max(minClientW, endRect.width - decoW);
    let clientH = Math.max(minClientH, endRect.height - decoH);

    // Choose driving axis based on which dimension actually changed (or changed more).
    const wChanged = Math.abs(dw) > 1;
    const hChanged = Math.abs(dh) > 1;

    if (wChanged && !hChanged) {
        clientH = Math.round(clientW / aspect);
    } else if (hChanged && !wChanged) {
        clientW = Math.round(clientH * aspect);
    } else {
        const relW = Math.abs(dw) / Math.max(1, startRect.width);
        const relH = Math.abs(dh) / Math.max(1, startRect.height);
        if (relW >= relH) {
            clientH = Math.round(clientW / aspect);
        } else {
            clientW = Math.round(clientH * aspect);
        }
    }

    // Clamp proportionally to PlacementArea and minimum sizes.
    if (clientW > maxClientW) {
        clientW = maxClientW;
        clientH = Math.round(clientW / aspect);
    }
    if (clientH > maxClientH) {
        clientH = maxClientH;
        clientW = Math.round(clientH * aspect);
    }
    if (clientW < minClientW) {
        clientW = minClientW;
        clientH = Math.round(clientW / aspect);
    }
    if (clientH < minClientH) {
        clientH = minClientH;
        clientW = Math.round(clientH * aspect);
    }

    const targetW = Math.round(clientW + decoW);
    const targetH = Math.round(clientH + decoH);

    if (Math.abs(endRect.width - targetW) <= 1 && Math.abs(endRect.height - targetH) <= 1) {
        return;
    }

    const leftMoved = Math.abs(endRect.x - startRect.x) > 1;
    const rightMoved = Math.abs((endRect.x + endRect.width) - (startRect.x + startRect.width)) > 1;
    const topMoved = Math.abs(endRect.y - startRect.y) > 1;
    const bottomMoved = Math.abs((endRect.y + endRect.height) - (startRect.y + startRect.height)) > 1;

    let targetX;
    if (leftMoved && !rightMoved) {
        targetX = (startRect.x + startRect.width) - targetW;
    } else if (rightMoved && !leftMoved) {
        targetX = startRect.x;
    } else {
        // Vertical-only resize: keep right edge anchored if window sits in the right half.
        const centerX = startRect.x + startRect.width / 2;
        if (centerX > area.x + area.width / 2) {
            targetX = (startRect.x + startRect.width) - targetW;
        } else {
            targetX = endRect.x;
        }
    }

    let targetY;
    if (topMoved && !bottomMoved) {
        targetY = (startRect.y + startRect.height) - targetH;
    } else if (bottomMoved && !topMoved) {
        targetY = startRect.y;
    } else {
        // Horizontal-only resize: keep bottom edge anchored if window sits in the bottom half.
        const centerY = startRect.y + startRect.height / 2;
        if (centerY > area.y + area.height / 2) {
            targetY = (startRect.y + startRect.height) - targetH;
        } else {
            targetY = endRect.y;
        }
    }

    targetX = Math.max(area.x, Math.min(Math.round(targetX), Math.round(area.x + area.width - targetW)));
    targetY = Math.max(area.y, Math.min(Math.round(targetY), Math.round(area.y + area.height - targetH)));

    window._pipPlacing = true;
    try {
        window.frameGeometry = {
            x: targetX,
            y: targetY,
            width: targetW,
            height: targetH
        };
    } finally {
        window._pipPlacing = false;
    }
}

function initPipWindow(window) {
    if (window._pipInitialized) {
        return;
    }
    window._pipInitialized = true;
    window._pipUserMoved = false;
    window._pipPlacing = false;
    window._pipCreatedAt = Date.now();
    window._pipNoStealUntil = window._pipCreatedAt + FOCUS_STEAL_GRACE_MS;

    captureAspectRatio(window);

    window.interactiveMoveResizeStarted.connect(() => {
        window._pipUserMoved = true;
        if (!window._pipAspect) {
            captureAspectRatio(window);
        }
        window._pipResizeStartRect = cloneRect(window.frameGeometry);
    });

    window.interactiveMoveResizeFinished.connect(() => {
        enforceUniformResize(window);
    });

    // Re-anchor & update aspect ratio if Helium adjusts the PiP video size right after mapping.
    window.frameGeometryChanged.connect(() => {
        if (window._pipUserMoved || window._pipPlacing) {
            return;
        }
        if (Date.now() - window._pipCreatedAt <= INITIAL_RESIZE_GRACE_MS) {
            captureAspectRatio(window);
            placeBottomRight(window);
        }
    });

    window.readyForPaintingChanged.connect(() => {
        if (!window._pipUserMoved && Date.now() - window._pipCreatedAt <= INITIAL_RESIZE_GRACE_MS) {
            captureAspectRatio(window);
            placeBottomRight(window);
        }
        constrainPipBelowAllPanels(window);
        restoreFocusIfStolen(window);
    });

    constrainPipBelowAllPanels(window);
    placeBottomRight(window);
    restoreFocusIfStolen(window);
}

function setupWindow(window) {
    if (isPanelWindow(window)) {
        constrainAllPipsBelowPanel(window);
        return;
    }
    if (!window || !window.normalWindow) {
        return;
    }
    if (isHeliumPip(window)) {
        initPipWindow(window);
        return;
    }
    if (isHeliumDaTimerPip(window)) {
        constrainPipBelowAllPanels(window);
        return;
    }

    const cls = (window.resourceClass || "").toString();
    if (!isHeliumWindow(window) && cls !== "") {
        return;
    }

    const createdAt = Date.now();
    const tryInit = () => {
        if (!window._pipInitialized && (Date.now() - createdAt <= INITIAL_RESIZE_GRACE_MS) && isHeliumPip(window)) {
            initPipWindow(window);
        } else if (isHeliumDaTimerPip(window)) {
            constrainPipBelowAllPanels(window);
        }
    };
    window.captionChanged.connect(tryInit);
    window.windowClassChanged.connect(tryInit);
}

if (workspace.activeWindow && !isHeliumPip(workspace.activeWindow)) {
    lastNonPipActiveWindow = workspace.activeWindow;
}

workspace.windowActivated.connect((window) => {
    if (!window) {
        return;
    }
    if (isHeliumPip(window)) {
        restoreFocusIfStolen(window);
    } else {
        lastNonPipActiveWindow = window;
    }
});

workspace.windowAdded.connect(setupWindow);
workspace.windowList().forEach(setupWindow);
