/* Particles.js configuration with theme awareness */

window.initPortfolioParticles = function (theme) {
    if (typeof particlesJS !== "function") return;

    const container = document.getElementById("particles-js");
    if (!container) return;

    // Clear previous canvas instance if re-initializing on theme switch
    container.innerHTML = "";

    const isLight = theme === "light";
    const particleColors = isLight
        ? ["#4f46e5", "#0891b2", "#d97706"]
        : ["#818cf8", "#22d3ee", "#f59e0b"];
    const lineColor = isLight ? "#4f46e5" : "#6366f1";

    particlesJS("particles-js", {
        particles: {
            number: {
                value: 65,
                density: {
                    enable: true,
                    value_area: 900
                }
            },
            color: {
                value: particleColors
            },
            shape: {
                type: "circle"
            },
            opacity: {
                value: isLight ? 0.42 : 0.55,
                random: true,
                anim: {
                    enable: true,
                    speed: 0.8,
                    opacity_min: 0.15,
                    sync: false
                }
            },
            size: {
                value: 3.5,
                random: true,
                anim: {
                    enable: false
                }
            },
            line_linked: {
                enable: true,
                distance: 150,
                color: lineColor,
                opacity: isLight ? 0.22 : 0.28,
                width: 1
            },
            move: {
                enable: true,
                speed: 2.2,
                direction: "none",
                random: true,
                straight: false,
                out_mode: "out",
                bounce: false,
                attract: {
                    enable: false
                }
            }
        },
        interactivity: {
            detect_on: "canvas",
            events: {
                onhover: {
                    enable: true,
                    mode: "grab"
                },
                onclick: {
                    enable: true,
                    mode: "push"
                },
                resize: true
            },
            modes: {
                grab: {
                    distance: 180,
                    line_linked: {
                        opacity: 0.65
                    }
                },
                push: {
                    particles_nb: 3
                }
            }
        },
        retina_detect: true
    });
};

(function () {
    const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
    window.initPortfolioParticles(savedTheme);
})();