export default function QuestionCard({ questionData }) {
  if (!questionData) return null;

  return (
    <div className="bg-white shadow-md rounded-xl p-6 max-w-2xl w-full">
      
      {/* Category + difficulty */}
      <div className="flex justify-between text-sm mb-3">
        <span className="text-gray-500">
          {questionData.category || "General"}
        </span>

        <span
          className={
            questionData.difficulty === "hard"
              ? "text-red-500"
              : questionData.difficulty === "medium"
              ? "text-yellow-500"
              : "text-green-500"
          }
        >
          {questionData.difficulty || "easy"}
        </span>
      </div>

      {/* Question */}
      <h2 className="text-xl font-semibold text-gray-800 leading-relaxed">
        {questionData.question}
      </h2>
    </div>
  );
}