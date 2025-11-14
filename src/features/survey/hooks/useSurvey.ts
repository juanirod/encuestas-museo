import q from '@/features/survey/components/survey-form/questions.json';
import React from 'react';
import { toast } from 'sonner';


export const useSurvey = () => {
    
    const [currentQuestionIndex, setCurrentQuestionIndex] = React.useState(0);
    const question = q.questions[currentQuestionIndex];
    const [isLoading, setIsLoading] = React.useState(false);
    const [error, setError] = React.useState<null | string>(null);
    const [success, setSuccess] = React.useState<null | string>(null);


    const onSubmit = async () => {
        setIsLoading(true);
        setError(null);
        setSuccess(null);
        try {
            const response = await fetch('/api/send-survey', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ question }),
            });
            if (!response.ok) {
                toast.error('Error al enviar la encuesta');
                return
            } else {
                toast.success('Encuesta enviada con éxito');
            }
        } catch (error: any) {
            setError(error.message);
        } finally {
            setIsLoading(false);
        }
    }

    return {
        question, currentQuestionIndex, setCurrentQuestionIndex, onSubmit,
        isLoading, error, success
    };
}