import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const analyzeMedicalReport = async (file, fileName) => {
    try {
        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

        // Convert file to base64
        const base64Data = file.data.toString('base64');
        
        const prompt = `
        Analyze this medical report and provide:
        1. Simple English summary (for non-medical person)
        2. Roman Urdu summary (simple language)
        3. List abnormal values with parameter, value, normal range, and significance
        4. 3-5 questions patient should ask doctor
        5. Food suggestions (what to eat and what to avoid)
        6. Simple home remedies if applicable
        7. Always end with: "Always consult your doctor before making any decision."

        Format the response as JSON:
        {
            "englishSummary": "",
            "urduSummary": "",
            "abnormalValues": [
                {
                    "parameter": "",
                    "value": "",
                    "normalRange": "",
                    "significance": ""
                }
            ],
            "doctorQuestions": [],
            "foodSuggestions": {
                "toEat": [],
                "toAvoid": []
            },
            "homeRemedies": [],
            "friendlyNote": "Always consult your doctor before making any decision."
        }
        `;

        const result = await model.generateContent([
            prompt,
            {
                inlineData: {
                    mimeType: getMimeType(fileName),
                    data: base64Data
                }
            }
        ]);

        const response = await result.response;
        const text = response.text();
        
        // Extract JSON from response
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            return JSON.parse(jsonMatch[0]);
        } else {
            // Fallback response if JSON parsing fails
            return {
                englishSummary: "AI analysis completed. Please consult your doctor for detailed explanation.",
                urduSummary: "AI analysis complete. Tafseel ke liye apne doctor se mashwara karein.",
                abnormalValues: [],
                doctorQuestions: ["What do these results mean?", "Are there any concerning values?", "What should I do next?"],
                foodSuggestions: {
                    toEat: ["Balanced diet with fruits and vegetables"],
                    toAvoid: ["Processed foods and excessive sugar"]
                },
                homeRemedies: ["Get adequate rest", "Stay hydrated"],
                friendlyNote: "Always consult your doctor before making any decision."
            };
        }

    } catch (error) {
        console.error('Gemini analysis error:', error);
        // Return fallback response on error
        return {
            englishSummary: "Unable to analyze report at the moment. Please try again later.",
            urduSummary: "Report analyze karne mein samasya aa rahi hai. Baad mein dobara koshish karein.",
            abnormalValues: [],
            doctorQuestions: ["Please explain my report", "What should I focus on?", "Any immediate actions needed?"],
            foodSuggestions: {
                toEat: ["Consult doctor for dietary advice"],
                toAvoid: ["Consult doctor for restrictions"]
            },
            homeRemedies: ["Follow medical advice"],
            friendlyNote: "Always consult your doctor before making any decision."
        };
    }
};

const getMimeType = (fileName) => {
    const ext = fileName.split('.').pop().toLowerCase();
    const mimeTypes = {
        'pdf': 'application/pdf',
        'jpg': 'image/jpeg',
        'jpeg': 'image/jpeg',
        'png': 'image/png'
    };
    return mimeTypes[ext] || 'application/octet-stream';
};