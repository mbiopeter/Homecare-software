import React from "react";

const Loader = ({ type = "blue", size = 56 }) => {
    // Map loader color styles dynamically
    const colorMap = {
        white: {
            light: "rgba(255, 255, 255, 0.5)",
            medium: "rgba(255, 255, 255, 0.75)",
            solid: "rgba(255, 255, 255, 1)",
        },
        blue: {
            light: "rgba(59, 130, 246, 0.5)",
            medium: "rgba(59, 130, 246, 0.75)",
            solid: "rgba(59, 130, 246, 1)",
        },
        red: {
            light: "rgba(239, 68, 68, 0.5)",
            medium: "rgba(239, 68, 68, 0.75)",
            solid: "rgba(239, 68, 68, 1)",
        },
        green: {
            light: "rgba(34, 197, 94, 0.5)",
            medium: "rgba(34, 197, 94, 0.75)",
            solid: "rgba(34, 197, 94, 1)",
        },
    };

    const color = colorMap[type] || colorMap.white;

    return (
        <>
            <style>
                {`
                    .spinner {
                        width: ${size}px;
                        height: ${size}px;
                        display: grid;
                        border-radius: 50%;
                        -webkit-mask: radial-gradient(farthest-side, #0000 40%, ${color.solid} 41%);
                        background:
                            linear-gradient(
                                0deg,
                                ${color.light} 50%,
                                ${color.solid} 0
                            ) center/4.5px 100%,
                            linear-gradient(
                                90deg,
                                ${color.light} 50%,
                                ${color.medium} 0
                            ) center/100% 4.5px;
                        background-repeat: no-repeat;
                        animation: spinner-rotate 1s infinite steps(12);
                        transition: background 0.3s ease;
                    }

                    .spinner::before,
                    .spinner::after {
                        content: "";
                        grid-area: 1/1;
                        border-radius: 50%;
                        background: inherit;
                        opacity: 0.915;
                        transform: rotate(30deg);
                    }

                    .spinner::after {
                        opacity: 0.83;
                        transform: rotate(60deg);
                    }

                    @keyframes spinner-rotate {
                        100% { transform: rotate(1turn); }
                    }
                `}
            </style>

            <div className="spinner"></div>
        </>
    );
};

export default Loader;
