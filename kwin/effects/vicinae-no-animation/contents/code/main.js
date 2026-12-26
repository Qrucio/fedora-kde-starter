"use strict";

function isVicinae(window) {
    return window && window.windowClass && window.windowClass.toLowerCase().includes("vicinae");
}

function onWindowAdded(window) {
    if (!isVicinae(window)) {
        return;
    }
    effect.grab(window, Effect.WindowAddedGrabRole);
}

function onWindowClosed(window) {
    if (!isVicinae(window)) {
        return;
    }
    effect.grab(window, Effect.WindowClosedGrabRole);
}

effects.windowAdded.connect(onWindowAdded);
effects.windowClosed.connect(onWindowClosed);
