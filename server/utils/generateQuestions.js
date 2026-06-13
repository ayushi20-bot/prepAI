const groq = require("./groq");

async function generateQuestions(resumeText) {
  console.log("RESUME TEXT RECEIVED:");
console.log(resumeText);

  try {
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "user",
          content: `
Generate 10 interview questions based on this resume.

Resume:
${resumeText}
`,
        },
      ],

      model: "llama-3.3-70b-versatile",
    });

    const text = chatCompletion.choices[0].message.content;

    const questions = text
    .split("\n")
    .filter(
      (q) =>
        q.trim() !== "" &&
        q.includes("?")
    );

    return questions;
  } catch (error) {
    console.log("GROQ ERROR:", error);
  }
}

module.exports = generateQuestions;