"use client";

import Particles, { ParticlesProvider } from "@tsparticles/react";
import type { Container, Engine, ISourceOptions } from "@tsparticles/engine";
import { loadBasic } from "@tsparticles/basic";
import { loadImageShape } from "@tsparticles/shape-image";
import { loadRotateUpdater } from "@tsparticles/updater-rotate";
import { loadInteractivityPlugin } from "@tsparticles/plugin-interactivity";
import { loadParticlesLinksInteraction } from "@tsparticles/interaction-particles-links";
import { loadExternalRepulseInteraction } from "@tsparticles/interaction-external-repulse";
import { loadMotionPlugin } from "@tsparticles/plugin-motion";
import { loadResponsivePlugin } from "@tsparticles/plugin-responsive";
import { eagerModules } from "./eagerModules";

// Only the tsParticles pieces the background uses, instead of a full bundle:
// basic (circles, movement, colour, opacity and size), image shapes for the
// turnips, rotation, links between dots, hover repulse, the reduced-motion
// switch and the phone layout. Module-level, so the reference stays stable:
// ParticlesProvider throws if its init callback changes.
const loadPlugins = async (engine: Engine) => {
    // Reading the list keeps those modules in this chunk (see eagerModules.js).
    if (eagerModules.some((module) => !module)) {
        throw new Error("tsParticles: a bundled module is missing");
    }
    await loadBasic(engine);
    await loadInteractivityPlugin(engine);
    await Promise.all([
        loadImageShape(engine),
        loadRotateUpdater(engine),
        loadParticlesLinksInteraction(engine),
        loadExternalRepulseInteraction(engine),
        loadMotionPlugin(engine),
        loadResponsivePlugin(engine),
    ]);
};

interface ParticlesCanvasProps {
    options: ISourceOptions;
    loaded: (container?: Container) => Promise<void> | void;
}

// Loaded with next/dynamic (see Particles.tsx), so all of tsParticles lives in
// its own chunk, fetched after the page has rendered. Both props must keep
// their identity: Particles rebuilds the canvas whenever they change.
const ParticlesCanvas = ({ options, loaded }: ParticlesCanvasProps) => (
    <ParticlesProvider init={loadPlugins}>
        <Particles id="tsparticles" options={options} particlesLoaded={loaded} />
    </ParticlesProvider>
);

export default ParticlesCanvas;
