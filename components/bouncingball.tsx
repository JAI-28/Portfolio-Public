"use client"
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadAll } from "@tsparticles/all";
import { useEffect, useMemo, useState } from "react";
import {
    type Container,
    type ISourceOptions
} from "@tsparticles/engine";
export default function BounceBall() {
    const [init, setInit] = useState(false);
    useEffect(() => {
        initParticlesEngine(async (engine) => {
            await loadAll(engine);
        }).then(() => {
            setInit(true);
        });
    }, []);
    const particlesLoaded = async (container?: Container): Promise<void> => {
        console.log(container);
    };

    const options: ISourceOptions = useMemo(
        () => ({
            fpsLimit: 60,

            interactivity: {
                detectsOn: "canvas",
                events: {
                    onClick: {
                        enable: true,
                        mode: "pull",
                    },
                    // onHover: {
                    //     enable: true,
                    //     mode: "repulse",
                    // }, 
                }
            },

            particles: {
                number: {
                    value: 10,
                    density: { enable: false }
                },

                life: {
                    duration: { value: 0 },
                    count: 0
                },

                color: {
                    value: [
                        "rgba(0, 173, 181, 0.45)",  // Primary Teal Glow
                        "rgba(57, 62, 70, 0.45)",   // Steel Grey Glow
                        "rgba(0, 150, 255, 0.45)",  // Cyan-Blue Glow
                        "rgba(255, 180, 80, 0.45)", // Soft Amber Glow
                        "rgba(255, 99, 72, 0.45)",  // Warm Coral
                        "rgba(130, 88, 255, 0.45)", // Violet Glow
                        "rgba(70, 200, 140, 0.45)"
                    ]
                },


                shape: { type: "circle" },

                size: {
                    value: 30,
                    random: { enable: true, minimumValue: 15 }
                },

                opacity: { value: 1 },
                collisions: { enable: true, mode: "bounce" },
                // move: {
                //     enable: true,
                //     speed: 15,
                //     direction: "top",
                //     random: false,
                //     straight: false,

                //     bounce: true,

                //     gravity: { enable: false },

                //     outModes: { default: "bounce" },

                //     attract: {
                //         enable: false,
                //         rotateX: 600,
                //         rotateY: 1200
                //     }
                // }
                move: {
                    enable: true,
                    speed: { min: 2, max: 6 },
                    direction: "none",
                    bounce: true,
                    gravity: {
                        enable: true,
                        acceleration: 4,
                        maxSpeed: 40,
                        invert: true
                    },
                    outModes: { default: "bounce" }
                },
                effect:{
                    type: "blur",
                    value: { blur: 10 }
                }

            },

            detectRetina: true
        }),
        [],
    );

    if (init) {
        return (
            <div className="background-balls">
                <Particles
                    id="tsparticles"
                    particlesLoaded={particlesLoaded}
                    options={options}
                />
            </div>
        );
    }
}