import { useEffect, useState } from "react";
import axios from "axios";

function History() {
  const [interviews, setInterviews] = useState([]);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/interview/history"
      );

      setInterviews(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
  <div className="min-h-screen bg-gray-100 p-8">

    <nav className="bg-white shadow-md p-4 mb-8 rounded-xl">
      <div className="max-w-5xl mx-auto flex justify-between items-center">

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
            className="text-blue-600 font-bold"
          >
            History
          </a>
        </div>

      </div>
    </nav>

    <div className="max-w-5xl mx-auto">

      <div className="text-center mb-10">

        <h1 className="text-5xl font-extrabold text-purple-600 mb-4">
          Interview History
        </h1>

        <p className="text-gray-600 text-lg">
          View all your previous AI interview evaluations
        </p>

      </div>

      {interviews.map((item) => (
        <div
          key={item._id}
          className="bg-white shadow-md rounded-2xl p-6 mb-6 border"
        >

          <div className="flex justify-between items-center mb-4">

            <div>
              <h2 className="text-2xl font-bold text-blue-600">
                {item.role}
              </h2>

              <p className="text-gray-500">
                {new Date(item.createdAt).toLocaleString()}
              </p>
            </div>

            <div className="flex gap-3">

              <div className="bg-green-100 text-green-700 px-4 py-2 rounded-xl font-bold">
                Questions: {item.questions.length}
              </div>

              <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-xl font-bold">
                Score: {item.score}
              </div>

            </div>

          </div>

          <details className="mt-4">

            <summary className="cursor-pointer text-purple-600 font-semibold">
              View AI Feedback
            </summary>

            <div className="mt-4 bg-gray-100 p-5 rounded-xl whitespace-pre-wrap leading-7 text-sm">
              {item.feedback}
            </div>

          </details>

        </div>
      ))}

    </div>
  </div>
);
}

export default History;