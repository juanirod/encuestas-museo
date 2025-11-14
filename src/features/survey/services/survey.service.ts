import { CreateSurveyDTO } from "@/app/api/(dtos)/CreateSurveyDTO";

export const SurveyService = {
    createSurvey: async (dto: CreateSurveyDTO) => {
        // Here you can implement any additional logic before sending the survey
        const response = await fetch('/api/send-survey', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(dto),
        });
        return response;
    }
}