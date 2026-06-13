import { useEffect, useState } from "react";
import QuestionCard from "../components/QuestionCard";

// const [questions, setQuestions] = useState([]);
// const [currentIndex, setCurrentIndex] = useState(0);
// const [answer, setAnswer] = useState("");
// const [feedback, setFeedback] = useState(null);

export default function Interview() {
  const [question, setQuestion] = useState(null);
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    fetch("http://localhost:5000/api/question", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        role: "frontend developer",
        level: "junior",
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        // IMPORTANT: normalize response
        setQuestion({
          id: Date.now(),
          question: data.question,
          difficulty: "medium",
          category: "Frontend",
        });
      });
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <QuestionCard questionData={question} />
    </div>
  );
}