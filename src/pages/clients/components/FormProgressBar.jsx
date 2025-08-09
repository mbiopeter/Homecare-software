// FormProgressBar.js
import React from "react";
import { Tooltip } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const FormProgressBar = ({ steps, currentStep, iconMap = {} }) => {
    const normalizedSteps = steps.map(step => {
        if (typeof step === "string") {
            const { icon: IconComponent, label } = iconMap[step] || {};
            return {
                key: step,
                label: label || step,
                Icon: IconComponent || null
            };
        }
        return step;
    });

    return (
        <div className="w-full ">
            <div className="flex items-center justify-center px-4 mt-6 gap-6">
                {normalizedSteps.map((step, index) => {
                    const isCompleted = index < currentStep;
                    const isActive = index === currentStep;

                    return (
                        <div key={step.key} className="flex flex-col items-center relative">
                            <Tooltip title={step.label} arrow>
                                <div
                                    className={`w-12 h-12 flex items-center justify-center rounded-full border-2 transition-all duration-300 shadow-md
                                        ${isCompleted
                                            ? "bg-blue-500 border-blue-500 text-white shadow-lg"
                                            : isActive
                                                ? "border-blue-500 text-blue-500 bg-white"
                                                : "border-gray-300 text-gray-400 bg-white"}`}>
                                    {isCompleted ? (
                                        <CheckCircleIcon fontSize="medium" />
                                    ) : step.Icon ? (
                                        <step.Icon fontSize="medium" />
                                    ) : (
                                        <span className="text-sm">{index + 1}</span>
                                    )}
                                </div>
                            </Tooltip>

                            <span
                                className={`mt-2 text-xs font-medium transition-colors duration-300 text-center w-20 truncate
                                    ${isCompleted
                                        ? "text-blue-600"
                                        : isActive
                                            ? "text-blue-500"
                                            : "text-gray-500"}`}
                            >
                                {step.label}
                            </span>

                            {index !== normalizedSteps.length - 1 && (
                                <div
                                    className={`absolute top-6 left-[calc(50%+24px)] h-[2px] transition-all duration-500
                                        ${isCompleted ? "bg-blue-500" : "bg-gray-300"}`}
                                    style={{
                                        width: "calc(100% + 24px)"
                                    }}
                                ></div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default FormProgressBar;
