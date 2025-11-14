import { CreateSurveyDTO } from "../(dtos)/CreateSurveyDTO";

const GOOGLE_FORM_BASE_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScKshPrHt3yWg0TXXAdriI0_jFOgjSnyb2npw6tn00ibpl6IQ/viewform?usp=pp_url';

export async function POST(request: Request) {
    //prepare urL
    const entries = {
        rango: 'entry.1391248246',
        profesion: 'entry.645404004',
        lugar: 'entry.537272197',
        existencia: 'entry.1427972071',
        experiencia: 'entry.843761904',
        recomendacion: 'entry.531444558',
        visita: 'entry.2141148242',
        comentario: 'entry.1198298210',
    }

    const body: CreateSurveyDTO = await request.json();
    const urlParams = new URLSearchParams();

    for (const key in entries) {
        const entryKey = entries[key as keyof typeof entries];
        const bodyValue = body[key as keyof CreateSurveyDTO];
        urlParams.append(entryKey, bodyValue);
    }
    const fullUrl = `${GOOGLE_FORM_BASE_URL}&${urlParams.toString()}`;
    try {
        const response = await fetch(fullUrl, {
            method: 'POST',
        });
    } catch (error) {
        console.error('Error submitting survey:', error);
        return new Response('Error submitting survey', { status: 500 });
    }

    return new Response('Survey submitted successfully', { status: 200 });
}

