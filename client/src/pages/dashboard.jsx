import { useState } from "react";
import axios from "axios";

function Dashboard() {
  const [file, setFile] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [uploaded, setUploaded] = useState(false);

  // handle file change
  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  // handle answer typing
  const handleAnswerChange = (index, value) => {
    setAnswers({
      ...answers,
      [index]: value,
    });
  };

  // upload resume
  const handleUpload = async () => {
    if (!file) {
      setError("Please select a resume first.");
      return;
    }

setError("");
  console.log("BUTTON CLICKED");
  console.log(file);

  try {
    const formData = new FormData();

    formData.append("resume", file);

    console.log("SENDING REQUEST");

    const response = await axios.post(
      "http://localhost:5000/api/resume/upload",
      formData
    );

    console.log("RESPONSE RECEIVED");

    console.log(response.data);

    setQuestions(response.data.questions);
    setUploaded(true);
  } catch (error) {
    console.log("UPLOAD ERROR");

    console.log(error);
  }
};

const handleSubmitAnswers = async () => {
  const answeredQuestions = Object.values(answers).filter(
    (answer) => answer.trim() !== ""
  );

  if (answeredQuestions.length === 0) {
    alert("Please answer at least one question before submitting.");
    return;
  }

  try {
    setLoading(true);
    const response = await axios.post(
      "http://localhost:5000/api/interview/evaluate",
      {
        questions,
        answers,
      }
    );

    setFeedback(response.data.feedback);
  } catch (error) {
    console.log(error);
  }finally {
    setLoading(false);
  }
};

<nav className="bg-white shadow-md p-4 mb-8 rounded-xl">
  <div className="max-w-4xl mx-auto flex justify-between items-center">
    
    <h1 className="text-2xl font-bold text-blue-600">
      PrepAI
    </h1>

    <div className="flex gap-4">
      <a
        href="/dashboard"
        className="text-gray-700 hover:text-blue-600"
      >
        Dashboard
      </a>

      <a
        href="/history"
        className="text-gray-700 hover:text-blue-600"
      >
        History
      </a>
    </div>
  </div>
</nav>

  return (
  <div className="min-h-screen bg-gray-100 p-8">
    <nav className="bg-white shadow-md p-4 mb-8 rounded-xl">
      <div className="max-w-4xl mx-auto flex justify-between items-center">

        <h1 className="text-2xl font-bold text-blue-600">
          PrepAI
        </h1>

        <div className="flex gap-6">
          <a
            href="/dashboard"
            className="text-gray-700 hover:text-blue-600 font-medium"
          >
            Dashboard
          </a>

          <a
            href="/history"
            className="text-gray-700 hover:text-blue-600 font-medium"
          >
            History
          </a>
        </div>

      </div>
    </nav>
    <div className="max-w-5xl mx-auto bg-white p-6 rounded-2xl shadow-lg">

      <div className="text-center mb-10">

        <h1 className="text-5xl font-extrabold text-blue-600 mb-4">
          PrepAI
        </h1>

        <p className="text-gray-600 text-lg">
          AI-powered interview preparation platform
        </p>

        <div className="flex justify-center gap-6 mt-6">

          <div className="bg-blue-100 px-5 py-3 rounded-xl shadow-sm">
            <h3 className="font-bold text-blue-700 text-xl">
              Resume Analysis
            </h3>
          </div>

          <div className="bg-green-100 px-5 py-3 rounded-xl shadow-sm">
            <h3 className="font-bold text-green-700 text-xl">
              AI Evaluation
            </h3>
          </div>

          <div className="bg-purple-100 px-5 py-3 rounded-xl shadow-sm">
            <h3 className="font-bold text-purple-700 text-xl">
              Interview History
            </h3>
          </div>

        </div>
      </div>

      <div className="flex gap-4 mb-6">
        <input
          type="file"
          onChange={handleFileChange}
          className="border p-2 rounded-lg w-full"
        />

        <button
          type="button"
          onClick={handleUpload}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
        >
          Upload Resume
        </button>
      </div>

      {error && (
        <p className="text-red-500 mb-4">
          {error}
        </p>
      )}

      {uploaded && (
        <p className="text-green-600 mb-4 font-semibold">
          Resume uploaded successfully.
        </p>
      )}

      <hr className="mb-6" />

      <div>
        <h2 className="text-2xl font-bold mb-6">
          Interview Questions
        </h2>

        {questions.map((question, index) => (
          <div
            key={index}
            className="border rounded-2xl p-6 mb-6 shadow-md bg-white hover:shadow-lg transition-all duration-300"
          >
            <h3 className="font-bold text-lg mb-3">
              Question {index + 1}
            </h3>

            <p className="mb-4 text-gray-700">
              {question}
            </p>

            <textarea
              rows="4"
              placeholder="Type your answer here..."
              onChange={(e) =>
                handleAnswerChange(index, e.target.value)
              }
              className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-gray-50"
            />
          </div>
        ))}

        {questions.length > 0 && (
        <div className="flex justify-center mt-8">
          <button
            onClick={handleSubmitAnswers}
            disabled={loading}
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 disabled:bg-gray-400"
          >
            {loading ? "Evaluating..." : "Submit Answers"}
          </button>
        </div>
        )}

        {feedback && (
          <div className="mt-10 bg-white p-8 rounded-2xl border shadow-md">
            <div className="bg-green-100 border border-green-300 p-4 rounded-xl mb-5">
              <h3 className="text-2xl font-bold text-green-700">
                Interview Evaluation Complete
              </h3>

              <p className="text-gray-700 mt-2">
                AI feedback generated successfully.
              </p>
            </div>
            <h2 className="text-2xl font-bold mb-4 text-green-700">
              Interview Feedback
            </h2>

            <div className="whitespace-pre-wrap text-sm text-gray-800 leading-7">
              {feedback}
            </div>
          </div>
        )}
      </div>
    </div>
  </div>
);
}
export default Dashboard;