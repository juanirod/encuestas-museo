import { SurveyProvider } from '@/features/survey/contexts/SurveyContext'
import React from 'react'

export default function layout({ children }: { children: React.ReactNode }) {
  return (
    <SurveyProvider>
      {children}
    </SurveyProvider>
  )
}
