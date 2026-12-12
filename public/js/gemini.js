

import { GEMINI_API_KEY } from "./config.js";

const API_URL =
`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`;

export async function askGemini(prompt) {

    try {

        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                contents: [
                    {
                        parts: [
                            {
                                text: prompt
                            }
                        ]
                    }
                ]
            })
        });

        const data = await response.json();

        console.log(data);

        if (!response.ok) {
            throw new Error(data.error?.message || "Gemini API Error");
        }

        if (!data.candidates || !data.candidates.length) {
            throw new Error("No response returned from Gemini.");
        }

        return data.candidates[0].content.parts[0].text;

    }
    catch (error) {

    console.error("Gemini Error:", error);

    return "ERROR_GEMINI";

    }
}