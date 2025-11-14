import { Button } from '@/shared/components/ui/button';
import React from 'react'
import q from './questions.json';
import { ChevronLeftIcon, ChevronRightIcon, Send } from 'lucide-react';

interface FooterProps {
    setDirection: React.Dispatch<React.SetStateAction<number>>;
    currentQuestionIndex: number;
    setCurrentQuestionIndex: React.Dispatch<React.SetStateAction<number>>;
}

export default function Footer({ setDirection, currentQuestionIndex, setCurrentQuestionIndex }: FooterProps) {
    return (
        <div className="flex justify-between p-4 fixed bg-blue-400 bottom-0 w-full">
            <Button
                variant={'outline'}
                onClick={() => {
                    setDirection(-1); // 👈 movimiento hacia atrás
                    setCurrentQuestionIndex((prev) => Math.max(prev - 1, 0));
                }}
                disabled={currentQuestionIndex === 0}
                className="px-4 py-2 rounded-full gap-1 flex items-center justify-center disabled:opacity-50"
            >
                <ChevronLeftIcon className="w-4 h-4" /> Anterior
            </Button>

            {currentQuestionIndex === q.questions.length - 1 ? (
                <Button
                    variant={'default'}
                    onClick={() => {
                        alert('Encuesta completada. ¡Gracias por participar!');
                    }}
                    className="px-4 py-2 rounded-full gap-2 flex items-center justify-center"
                >
                    Finalizar <Send className="w-4 h-4 rotate-45" />
                </Button>
            ) : (
                <Button
                    variant={'outline'}
                    onClick={() => {
                        setDirection(1); // 👈 movimiento hacia adelante
                        setCurrentQuestionIndex((prev) =>
                            Math.min(prev + 1, q.questions.length - 1)
                        );
                    }}
                    disabled={currentQuestionIndex === q.questions.length - 1}
                    className="px-4 py-2 rounded-full gap-1 flex items-center justify-center disabled:opacity-50"
                >
                    Siguiente <ChevronRightIcon className="w-4 h-4 " />
                </Button>
            )}
        </div>
    )
}