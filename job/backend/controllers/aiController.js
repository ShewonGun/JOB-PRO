const { conceptExplainPrompt, questionAnswerPrompt } = require("../utils/prompts.js");
const JSON5 = require('json5');
const axios = require('axios');

// @desc Generate interview questions
const generateInterviewQuestions = async (req, res) => {
    try {
        const { role, experience, topicToFocus, numberOfQuestions } = req.body;
        if (!role || !experience || !topicToFocus || !numberOfQuestions) {
            return res.status(400).json({ success: false, message: "All fields are required" });
        }

        // Get the prompt string from the prompt function
        const promptData = questionAnswerPrompt(role, experience, topicToFocus, numberOfQuestions);
        const promptText = promptData.prompt;

        // Call GitHub Models API
        const response = await axios.post('https://models.github.ai/inference/chat/completions', {
            messages: [
                {
                    role: 'user',
                    content: promptText
                }
            ],
            model: 'gpt-4o-mini',
            temperature: 0.7,
            max_tokens: 2000
        }, {
            headers: {
                'Authorization': `Bearer ${process.env.GITHUB_TOKEN}`,
                'Content-Type': 'application/json'
            }
        });

        console.log("API Response status:", response.status);
        console.log("API Response data:", JSON.stringify(response.data, null, 2));

        const result = response.data;

        // Check if the response has the expected structure
        if (!result || !result.choices || !Array.isArray(result.choices) || result.choices.length === 0) {
            console.error("Unexpected API response structure:", result);
            throw new Error(`Unexpected API response structure. Expected 'choices' array, got: ${JSON.stringify(result)}`);
        }
        let rawText = result.choices[0]?.message?.content || '';

        console.log("Raw AI Response:", rawText);

        let data;
        try {
            // Try to parse directly first - GitHub Models often returns valid JSON
            data = JSON.parse(rawText);
            console.log("Direct JSON parsing successful");
        } catch (directParseError) {
            console.log("Direct JSON parsing failed, attempting to clean and parse...");

            // More aggressive text cleaning for non-JSON responses
            const cleanedText = rawText
                .replace(/^```json\s*/i, '')  // Remove opening ```json
                .replace(/```\s*$/i, '')      // Remove closing ```
                .replace(/\r\n/g, '\n')        // Normalize line endings
                .replace(/\\n/g, '\n')         // Convert escaped newlines to actual newlines
                .replace(/\\"/g, '"')          // Convert escaped quotes to actual quotes
                .replace(/\\'/g, "'")          // Convert escaped single quotes
                .replace(/\\\\/g, '\\')        // Convert double backslashes to single
                .trim();

            console.log("Cleaned text:", cleanedText);

            try {
                data = JSON5.parse(cleanedText);
            } catch (parseError) {
                console.error("JSON Parse Error:", parseError);
                console.error("Problematic text:", cleanedText);

                // Try to extract JSON from the response manually
                const jsonMatch = cleanedText.match(/\[.*\]/s);
                if (jsonMatch) {
                    try {
                        data = JSON5.parse(jsonMatch[0]);
                    } catch (secondParseError) {
                        console.error("Second parse attempt failed:", secondParseError);
                        return res.status(500).json({
                            success: false,
                            message: "Failed to parse AI response",
                            rawResponse: rawText,
                            cleanedText: cleanedText
                        });
                    }
                } else {
                    return res.status(500).json({
                        success: false,
                        message: "Failed to parse AI response",
                        rawResponse: rawText,
                        cleanedText: cleanedText
                    });
                }
            }
        }

        res.status(200).json({
            success: true,
            questions: data
        });

    } catch (error) {
        console.error("Error generating interview questions:", error);

        // Handle axios errors specifically
        if (error.response) {
            console.error("API Error Response:", {
                status: error.response.status,
                statusText: error.response.statusText,
                data: error.response.data
            });
            return res.status(error.response.status || 500).json({
                success: false,
                message: `API Error: ${error.response.status} ${error.response.statusText}`,
                details: error.response.data
            });
        }

        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
}

// @desc Generate concept explanation
const generateConceptExplanation = async (req, res) => {
    try {
        const { question } = req.body;
        if (!question) {
            return res.status(400).json({
                success: false,
                message: "Question is required"
            });
        }

        // Get the prompt string from the prompt function
        const promptData = conceptExplainPrompt(question);
        const promptText = promptData.prompt;

        // Call GitHub Models API
        const response = await axios.post('https://models.github.ai/inference/chat/completions', {
            messages: [
                {
                    role: 'user',
                    content: promptText
                }
            ],
            model: 'gpt-4o-mini',
            temperature: 0.7,
            max_tokens: 2000
        }, {
            headers: {
                'Authorization': `Bearer ${process.env.GITHUB_TOKEN}`,
                'Content-Type': 'application/json'
            }
        });

        const result = response.data;
        let rawText = result.choices[0]?.message?.content || '';

        console.log("Raw Concept Explanation Response:", rawText);

        // Clean the response text and handle escape characters
        const cleanedText = rawText
            .replace(/^```\w*\s*/i, '')    // Remove opening code blocks
            .replace(/```\s*$/i, '')       // Remove closing code blocks
            .replace(/\r\n/g, '\n')        // Normalize line endings
            .replace(/\\n/g, '\n')         // Convert escaped newlines to actual newlines
            .replace(/\\"/g, '"')          // Convert escaped quotes to actual quotes
            .replace(/\\'/g, "'")          // Convert escaped single quotes
            .replace(/\\\\/g, '\\')        // Convert double backslashes to single
            .replace(/'/g, '"')            // Replace single quotes with double quotes
            .trim();

        console.log("Cleaned concept explanation:", cleanedText);

        // Parse the JSON response to extract title and explanation
        let parsedResponse;
        try {
            // More robust JSON extraction and parsing
            let jsonText = cleanedText;

            // Try to extract JSON if it's wrapped in other text
            const jsonMatch = jsonText.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                jsonText = jsonMatch[0];
            }

            console.log("Attempting to parse JSON:", jsonText.substring(0, 200) + "...");

            // Try direct parsing first
            try {
                parsedResponse = JSON5.parse(jsonText);
            } catch (directParseError) {
                // If direct parsing fails, try with more aggressive cleaning
                console.log("Direct parsing failed, trying aggressive cleaning...");

                // More aggressive approach: manually extract title and explanation
                const titleMatch = jsonText.match(/"title"\s*:\s*"([^"]+)"/);
                const explanationMatch = jsonText.match(/"explanation"\s*:\s*"([\s\S]*?)"\s*}/);

                if (titleMatch && explanationMatch) {
                    parsedResponse = {
                        title: titleMatch[1],
                        explanation: explanationMatch[1]
                            .replace(/\\n/g, '\n')
                            .replace(/\\"/g, '"')
                            .replace(/\\'/g, "'")
                            .replace(/\\\\/g, '\\')
                            .replace(/\\t/g, '\t')
                    };
                    console.log("Manual extraction successful");
                } else {
                    throw new Error("Could not extract title and explanation");
                }
            }

            // Clean the parsed explanation text from escape characters if not already done
            if (parsedResponse.explanation && typeof parsedResponse.explanation === 'string') {
                parsedResponse.explanation = parsedResponse.explanation
                    .replace(/\\n/g, '\n')
                    .replace(/\\"/g, '"')
                    .replace(/\\'/g, "'")
                    .replace(/\\\\/g, '\\')
                    .replace(/\\t/g, '\t');
            }

            console.log("Successfully parsed response:", parsedResponse);

        } catch (parseError) {
            console.error("Error parsing JSON response:", parseError);
            console.error("Raw text that failed to parse:", cleanedText);
            // Fallback: return the raw text if JSON parsing fails
            return res.status(200).json({
                success: true,
                question: question,
                title: "Concept Explanation",
                explanation: cleanedText
            });
        }

        res.status(200).json({
            success: true,
            question: question,
            title: parsedResponse.title || "Concept Explanation",
            explanation: parsedResponse.explanation || cleanedText
        });

    } catch (error) {
        console.error("Error generating concept explanation:", error);
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
}

module.exports = {
    generateInterviewQuestions,
    generateConceptExplanation
};