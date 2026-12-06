import type { ISourceOptions } from "@tsparticles/engine";
import { TURNIP_HEIGHT, TURNIP_WIDTH, turnipImageSrc } from "../Turnip/Turnip";

// tsParticles v4 options. Ported from the v1 config (react-tsparticles):
// v1 `random: true` plus `anim.*_min` meant "start anywhere up to `value`,
// then oscillate down to the minimum", which v4 writes as a {min, max} range
// with the animation enabled.
const baseOptions: ISourceOptions = {
    // Stop the animation entirely for users who ask the OS for reduced
    // motion (the default only slows it down). Needs the motion plugin.
    motion: {
        disable: true,
    },
    // Sized by our own CSS (#tsparticles in index.scss): the canvas fills
    // the fixed, full-viewport wrapper and sits behind the page.
    fullScreen: {
        enable: false,
    },
    detectRetina: true,
    particles: {
        // Fewer than the engine default of 100, to keep the background calm.
        number: {
            value: 35,
        },
        paint: {
            fill: {
                enable: true,
                color: {
                    value: ["#f8c210", "#2F5753", "#018C99"],
                },
            },
        },
        shape: {
            type: "circle",
        },
        opacity: {
            value: {min: 0.15, max: 0.6},
            animation: {
                enable: true,
                speed: 0.5,
                sync: false,
            },
        },
        size: {
            value: {min: 0.15, max: 7},
            animation: {
                enable: true,
                speed: 1,
                sync: false,
            },
        },
        links: {
            enable: true,
            distance: 90,
            color: "#787878",
            opacity: 0.1,
            width: 1,
        },
        move: {
            enable: true,
            speed: 0.6,
            direction: "none",
            random: false,
            straight: false,
            outModes: "out",
        },
    },
    // The canvas sits behind the page (z-index -100) and never receives
    // pointer events, so the hover repulse listens on the window.
    interactivity: {
        detectsOn: "window",
        events: {
            onHover: {
                enable: true,
                mode: "repulse",
            },
        },
    },
    // Phones get fewer still: a narrow screen crowds quickly. tsParticles
    // re-applies this on resize. Needs the responsive plugin.
    responsive: [
        {
            maxWidth: 600,
            options: {
                particles: {
                    number: {
                        value: 14,
                    },
                    groups: {
                        turnips: {
                            number: {
                                value: 2,
                            },
                        },
                    },
                },
            },
        },
    ],
};

// A few tiny pixel turnips drift among the dots, slowly turning. They come
// out of the total count above (35 → 31 dots + 4 turnips; 14 → 12 + 2 on
// phones) and override only what differs from the dots. The image needs the
// page's CSS variables, which only exist in the browser: during prerendering
// (ParticlesBg's state is still initialised there, though the canvas is never
// rendered) the plain dots are returned. Reduced motion stops the rotation
// along with everything else.
export const particlesOptions = (): ISourceOptions => typeof document === "undefined" ? baseOptions : ({
    ...baseOptions,
    particles: {
        ...baseOptions.particles,
        groups: {
            turnips: {
                number: {
                    value: 4,
                },
                shape: {
                    type: "image",
                    options: {
                        image: {
                            src: turnipImageSrc(),
                            width: TURNIP_WIDTH,
                            height: TURNIP_HEIGHT,
                        },
                    },
                },
                // Steady and fully visible: the dots' fade and shrink would
                // make a turnip flicker or vanish.
                opacity: {
                    value: 0.9,
                    animation: {
                        enable: false,
                    },
                },
                // Size is the radius: about 18px across.
                size: {
                    value: 9,
                    animation: {
                        enable: false,
                    },
                },
                // Random start angle and direction; one full turn every
                // ~15-30s. `sync` skips the extra random multiplier that
                // would leave some turnips almost still.
                rotate: {
                    value: {min: 0, max: 360},
                    direction: "random",
                    animation: {
                        enable: true,
                        speed: {min: 1.5, max: 3},
                        sync: true,
                    },
                },
                // No link lines to or from a turnip.
                links: {
                    enable: false,
                },
            },
        },
    },
});
