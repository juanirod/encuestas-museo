"use client";

import { motion } from "framer-motion";
import { useSurvey } from "@/features/survey/contexts/SurveyContext";
import React from "react";

export default function StepperLinear() {
    const { currentQuestionIndex } = useSurvey();
    const totalSteps = 8; // Cambiá según tu cantidad de pasos
    const progress = ((currentQuestionIndex + 1) / totalSteps) * 100;

    return (
        <div className="w-full py-6 bg-blue-400 flex flex-col items-center">
            <div className="relative w-full  max-w-md">
                {/* Fondo de la barra */}
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    {/* Barra animada */}
                    <motion.div
                        className="h-full bg-white rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                    />
                </div>

                {/* Puntos / Steps */}

            </div>

            {/* Número del paso actual */}
            <motion.div
                className="mt-4 text-lg text-primary-foreground font-medium"
                key={currentQuestionIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
            >
                Pregunta {currentQuestionIndex + 1} de {totalSteps}
            </motion.div>
        </div>
    );
}
