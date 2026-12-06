"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Container } from "@tsparticles/engine";
import { particlesOptions } from "./particlesOptions";
import { useParticlesMode } from "./particlesMode";

// tsParticles touches browser APIs (window/canvas), so it is loaded lazily, in
// its own chunk, and never rendered during server-side rendering.
const ParticlesCanvas = dynamic(() => import("./ParticlesCanvas"), {ssr: false});

// Stop the loop but render one frame, so "still" shows a frozen background
// instead of an empty canvas.
const freeze = (container: Container) => {
    container.pause();
    container.draw(false);
};

const ParticlesBg = () => {
    const mode = useParticlesMode();
    // Built once per mount so the reference never changes: the canvas is
    // destroyed and rebuilt whenever the options object differs.
    const [options] = useState(particlesOptions);
    const container = useRef<Container | null>(null);
    const modeRef = useRef(mode);

    // Stable callback (see `options`); reads the latest mode via the ref.
    const loaded = useCallback((loadedContainer?: Container) => {
        if (!loadedContainer) return;
        container.current = loadedContainer;
        // tsParticles resumes on its own (when the tab becomes visible again,
        // after a resize-triggered refresh), which would override a visitor's
        // pause. Only let it animate while the mode is "moving"; otherwise
        // render a single frame so the canvas never goes blank.
        const play = loadedContainer.play.bind(loadedContainer);
        loadedContainer.play = (force?: boolean) => {
            if (modeRef.current === "moving") play(force);
            else loadedContainer.draw(false);
        };
        if (modeRef.current === "still") freeze(loadedContainer);
    }, []);

    useEffect(() => {
        modeRef.current = mode;
        const current = container.current;
        if (!current) return;
        if (mode === "off") {
            // The canvas unmounts and destroys this container; a new one
            // arrives through `loaded` when the background comes back.
            container.current = null;
        } else if (mode === "still") {
            freeze(current);
        } else {
            current.play();
        }
    }, [mode]);

    if (mode === "off") return null;

    // Decorative only: hidden from assistive technology.
    return (
        <div aria-hidden="true">
            <ParticlesCanvas options={options} loaded={loaded} />
        </div>
    )
};

export default ParticlesBg;
