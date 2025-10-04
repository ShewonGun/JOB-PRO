const questionAnswerPrompt = (role, experience, topicsToFocus, numberOfQuestions) => {
  return {
    role,
    experience,
    topicsToFocus,
    numberOfQuestions,
    prompt: `You are an AI trained to generate technical interview questions and answers:
    - Role: ${role}
    - Experience: ${experience} years
    - Focus Topics: ${topicsToFocus}
    - Write ${numberOfQuestions} interview questions.
    For each question, generate a detailed but beginner-friendly answer.
    - If the answer needs a code example, add a small code block inside.
    - Keep formatting very clean.
    - Return a pure JSON array like:
    [
      {
        "question": "Question here",
        "answer": "Answer here."
      },
      ...
    ]
    Important: Do NOT add any extra text outside the JSON format. Only return valid JSON.`
  };
};

const conceptExplainPrompt = (question) => {
  return {
    question,
    prompt: `You are an AI trained to generate explanations for a given interview question.
    Task:
    - Explain the following interview question and its concept in depth as if you're teaching a beginner developer.
    - Question: "${question}"
    - After the explanation, provide a short and clear title that summarizes the concept for the article or page header.
    - The explanation includes a code example, and provide a small code block.
    - Keep the formatting very clean and clear.
    - Return a valid JSON object in the following format:
    {
      "explanation": "Explanation here.",
      "title": "Short title here"
    }
    Important: Do NOT add any extra text outside the JSON format. Only return valid JSON.`
  };
};

module.exports = { questionAnswerPrompt, conceptExplainPrompt };