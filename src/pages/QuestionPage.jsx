import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // ✅ for navigation

export default function QuestionPage() {
  const navigate = useNavigate();

  const questions = [
    { id: 1, text: "How satisfied are you with our products?", type: "rating", scale: 5 },
    { id: 2, text: "How fair are the prices compared to similar retailers?", type: "rating", scale: 5 },
    { id: 3, text: "How satisfied are you with the value for money of your purchase?", type: "rating", scale: 5 },
    { id: 4, text: "On a scale of 1-10, how would you recommend us to your friends and family?", type: "rating", scale: 10 },
    { id: 5, text: "What could we do to improve our service?", type: "text" }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [sessionId, setSessionId] = useState(""); // ✅ store unique session
  const currentQuestion = questions[currentIndex];

  // generate/load session ID once
  useEffect(() => {
    let id = localStorage.getItem("surveySession");
    if (!id) {
      id = Date.now().toString(); // simple unique ID
      localStorage.setItem("surveySession", id);
    }
    setSessionId(id);
  }, []);

  // handle answer save
  const handleAnswer = (value) => {
    setAnswers({ ...answers, [currentQuestion.id]: value });
  };

  const handleNext = () => {
  if (currentIndex === questions.length - 1) {
    // force save including last selected value
    const finalAnswers = { ...answers };
    localStorage.setItem("surveyAnswers", JSON.stringify(finalAnswers));

    console.log("✅ Saved to localStorage:", finalAnswers); // Debugging
    navigate("/thank-you");
  } else {
    setCurrentIndex(currentIndex + 1);
  }
};

  return (
    <div className="p-6 max-w-lg ml-40">
      {/* Progress */}
      <p className="text-sm text-gray-500 mb-4">
        Question {currentIndex + 1}/{questions.length}
      </p>

      {/* Question text */}
      <h2 className="text-lg font-semibold mb-4">{currentQuestion.text}</h2>

      {/* Rating question */}
      {currentQuestion.type === "rating" && (
        <div className="flex gap-4 flex-wrap">
          {Array.from({ length: currentQuestion.scale }, (_, i) => (
            <label key={i} className="flex items-center gap-2">
              <input
                type="radio"
                name={`q${currentQuestion.id}`}
                value={i + 1}
                checked={answers[currentQuestion.id] === i + 1}
                onChange={() => handleAnswer(i + 1)}
                className="text-indigo-600"
              />
              {i + 1}
            </label>
          ))}
        </div>
      )}

      {/* Text question */}
      {currentQuestion.type === "text" && (
        <textarea
          className="border p-2 w-full rounded mt-2"
          rows={4}
          value={answers[currentQuestion.id] || ""}
          onChange={(e) => handleAnswer(e.target.value)}
          placeholder="Type your answer here..."
        />
      )}

      {/* Navigation buttons */}
      <div className="flex justify-between mt-10">
        <button
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex(currentIndex - 1)}
          className="rounded-md bg-indigo-600 px-3 py-1 text-white font-semibold hover:bg-indigo-500 disabled:bg-gray-300"
        >
          Previous
        </button>

        <button
          onClick={handleNext}
          className="rounded-md bg-indigo-600 px-3 py-1 text-white font-semibold hover:bg-indigo-500"
        >
          {currentIndex === questions.length - 1 ? "Finish" : "Next"}
        </button>
      </div>
    </div>
  );
}
