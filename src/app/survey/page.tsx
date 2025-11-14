"use client"
import SurveyForm from '@/features/survey/components/survey-form'
import Stepper from '@/features/survey/components/survey-form/Stepper'
import { Button } from '@/shared/components/ui/button';
import { ArrowLeftCircle } from 'lucide-react';
import Link from 'next/link';
import React from 'react'

export default function page() {
    const [sendDate, setSendDate] = React.useState<string | null>(null);

    React.useEffect(() => {
        const date = localStorage.getItem('sendDate');
        setSendDate(date);
    }, []);
    const isSameDate = (dateString: string) => {
        const today = new Date().toLocaleDateString("en-CA"); // fecha local
        const stored = dateString.split("T")[0]; // 2025-11-13

        console.log("today:", today);
        console.log("stored:", stored);

        return stored === today;
    };

    if (sendDate && isSameDate(sendDate)) {
        return (
            <div className='h-[80vh] w-full flex flex-col justify-center items-center'>
                <h2 className='text-2xl text-center font-semibold'>Ya has completado la encuesta hoy. ¡Gracias!</h2>
                <Button className='mt-4 rounded-full bg-blue-500' asChild>
                    <Link href='/'>
                        <ArrowLeftCircle className="inline-block" /> Volver al inicio
                    </Link>
                </Button>
            </div>
        );
    } else if (sendDate && !isSameDate(sendDate)) {
        localStorage.removeItem('sendDate');
    }
    return (
        <main className='flex flex-col '>
            <Stepper />
            <SurveyForm />
        </main>
    )
}
