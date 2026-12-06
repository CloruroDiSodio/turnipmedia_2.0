// tsParticles v4 still loads a few of its own pieces with a dynamic import(),
// even from the eager entry points: the engine fetches its Container, and
// every plugin fetches its instance class, only when the first canvas starts.
// The bundler gives each one its own chunk, and they arrive one after
// another, which on a first visit adds several round trips (seconds on a
// slow connection; in dev each is also compiled on demand).
//
// Importing them here puts them in the particles chunk, so those import()s
// resolve from code that is already loaded. The packages' "exports" don't
// list these files, hence the paths into node_modules; "browser/" is the
// build the bundler picks for the packages' main entry, so they are the same
// modules. A future tsParticles release that moves them fails the build here
// rather than silently going back to the waterfall. The packages declare
// "sideEffects": false, so each class has to be used, not just imported:
// ParticlesCanvas reads this list. Plain JS, since these files ship no
// types; eagerModules.d.ts describes the export.
import { Container } from "../../../../node_modules/@tsparticles/engine/browser/Core/Container.js";
import { LinkInstance } from "../../../../node_modules/@tsparticles/interaction-particles-links/browser/LinkInstance.js";
import { BlendPluginInstance } from "../../../../node_modules/@tsparticles/plugin-blend/browser/BlendPluginInstance.js";
import { InteractivityPluginInstance } from "../../../../node_modules/@tsparticles/plugin-interactivity/browser/InteractivityPluginInstance.js";
import { MotionPluginInstance } from "../../../../node_modules/@tsparticles/plugin-motion/browser/MotionPluginInstance.js";
import { MovePluginInstance } from "../../../../node_modules/@tsparticles/plugin-move/browser/MovePluginInstance.js";
import { ResponsivePluginInstance } from "../../../../node_modules/@tsparticles/plugin-responsive/browser/ResponsivePluginInstance.js";
import { ImagePreloaderInstance } from "../../../../node_modules/@tsparticles/shape-image/browser/ImagePreloaderInstance.js";

export const eagerModules = [
    Container,
    LinkInstance,
    BlendPluginInstance,
    InteractivityPluginInstance,
    MotionPluginInstance,
    MovePluginInstance,
    ResponsivePluginInstance,
    ImagePreloaderInstance,
];
