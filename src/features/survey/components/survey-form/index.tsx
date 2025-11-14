"use client"
import { useSurvey } from '@/features/survey/contexts/SurveyContext';
import { Input } from '@/shared/components/ui/input';
import { Textarea } from '@/shared/components/ui/textarea';
import { AnimatePresence, motion } from 'framer-motion';
import React from 'react';
import Footer from './Footer';
import { Button } from '@/shared/components/ui/button';
import Link from 'next/link';
import { ArrowLeftCircle } from 'lucide-react';

export default function SurveyForm() {
  const { question, currentQuestionIndex, setCurrentQuestionIndex } = useSurvey();
  const [direction, setDirection] = React.useState(1);
 

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 200 : -200,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.4, ease: "easeInOut" as const },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -200 : 200,
      opacity: 0,
      transition: { duration: 0.4, ease: "easeInOut" as const },
    }),
  };

  

  return (
    <div className='h-[80vh] w-full flex flex-col justify-between'>
      <div className="relative max-w-xl w-full mx-auto flex-1">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={question.id}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            custom={direction} // 👉 esto es importante para pasar la dirección
            className="absolute w-full max-w-xl mx-auto p-6"

          >
            <motion.h3
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="text-xl font-semibold">{question.text}</motion.h3>

            {question.type === "multiple-choice" && (
              <div className="mt-4 space-y-2">
                {question.options!.map((option, index) => (
                  <motion.label
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                    key={index} className="block cursor-pointer">
                    <input type="checkbox" className="mr-2" />
                    {option}
                  </motion.label>
                ))}
              </div>
            )}

            {question.type === "single-choice" && (
              <div className="mt-4 space-y-2">
                {question.options!.map((option, index) => (
                  <motion.label
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                    key={index} className="block cursor-pointer">
                    <input
                      type="radio"
                      name={`question-${question.id}`}
                      className="mr-2"
                    />
                    {option}
                  </motion.label>
                ))}
                {question.placeholder && (
                  <Input placeholder={question.placeholder} className="mt-2" />
                )}
              </div>
            )}

            {question.type === "text" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="mt-4">
                <Input type="text" placeholder={question.placeholder} className="w-full p-2 border border-gray-300 rounded" />
              </motion.div>
            )}
            {question.type === "text-area" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="mt-4">
                <Textarea placeholder={question.placeholder} className="w-full p-2 border border-gray-300 rounded h-32" />
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <Footer setDirection={setDirection} currentQuestionIndex={currentQuestionIndex} setCurrentQuestionIndex={setCurrentQuestionIndex} />
    </div>
  )
}

