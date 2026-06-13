const groq = require("./groq");

async function evaluateAnswers(questions, answers) {
  try {
    const prompt = `
You are a technical interviewer.

Interview Questions:
${JSON.stringify(questions, null, 2)}

Candidate Answers:
${JSON.stringify(answers, null, 2)}

Evaluate each answer.

For every answer provide:
1. Score out of 10
2. Strengths
3. Weaknesses
4. Improvement suggestions

At the end provide:
- Overall Score
- Overall Feedback
`;

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      model: "llama-3.3-70b-versatile",
    });

    return chatCompletion.choices[0].message.content;
  } catch (error) {
    console.log("EVALUATION ERROR:", error);
  }
}

module.exports = evaluateAnswers;