import { useState } from "react";
import axios from "../api/axios";
import {
  Bot,
  Briefcase,
  Gauge,
  Sparkles,
  Loader2,
  FileQuestion,
  Send,
  ArrowRight,
  Award,
  MessageSquareText,
  CheckCircle2,
  Lightbulb,
} from "lucide-react";

const Interview = () => {
  const [role, setRole] = useState("Python Developer");
  const [difficulty, setDifficulty] = useState("Medium");

  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState(null);
  const [evaluating, setEvaluating] = useState(false);

  const generateInterview = async () => {
    try {
      setLoading(true);

      const res = await axios.post("/interview/generate", {
        role,
        difficulty,
      });

      setQuestions(res.data.questions || []);
      setCurrentQuestion(0);
      setAnswer("");
      setResult(null);
    } catch (err) {
      console.log(err);
      alert("Unable to generate interview.");
    } finally {
      setLoading(false);
    }
  };

  const submitAnswer = async () => {
    if (!answer.trim()) {
      alert("Please write your answer before submitting.");
      return;
    }

    try {
      setEvaluating(true);

      const currentQ = questions[currentQuestion];
      const questionText =
        typeof currentQ === "string" ? currentQ : currentQ.question;

      const res = await axios.post("/interview/evaluate", {
        role,
        difficulty,
        question: questionText,
        answer,
      });

      if (res.data?.result) {
        setResult(res.data.result);
      } else {
        alert(res.data?.message || "Evaluation completed without result details.");
      }
    } catch (err) {
      console.log(err);
      alert("Unable to evaluate answer.");
    } finally {
      setEvaluating(false);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setAnswer("");
      setResult(null);
    } else {
      alert("Interview Completed 🎉");
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] px-4 py-10 sm:px-6 lg:px-10">
      <div className="max-w-3xl mx-auto">

        {/* Page Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-11 h-11 rounded-xl bg-[#2563EB]/10 flex items-center justify-center text-[#2563EB]">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC] tracking-tight">
              AI Interview Practice
            </h1>
            <p className="text-sm text-[#94A3B8] mt-0.5">
              Sharpen your skills with role-based mock interviews.
            </p>
          </div>
        </div>

        {/* Setup Card */}
        <div className="bg-[#111827] border border-[#334155] rounded-2xl shadow-lg shadow-black/20 p-6 sm:p-8">

          <div className="mb-5">
            <label className="flex items-center gap-1.5 text-sm font-medium text-[#F8FAFC] mb-1.5">
              <Briefcase className="w-3.5 h-3.5 text-[#94A3B8]" />
              Select Role
            </label>

            <select
              className="w-full px-4 py-2.5 rounded-lg bg-[#020617] text-[#F8FAFC] border border-[#334155] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/30 text-sm transition-colors appearance-none cursor-pointer"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option>Python Developer</option>
              <option>Java Developer</option>
              <option>Frontend Developer</option>
              <option>Backend Developer</option>
              <option>Full Stack Developer</option>
            </select>
          </div>

          <div className="mb-6">
            <label className="flex items-center gap-1.5 text-sm font-medium text-[#F8FAFC] mb-1.5">
              <Gauge className="w-3.5 h-3.5 text-[#94A3B8]" />
              Difficulty
            </label>

            <select
              className="w-full px-4 py-2.5 rounded-lg bg-[#020617] text-[#F8FAFC] border border-[#334155] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/30 text-sm transition-colors appearance-none cursor-pointer"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
            >
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </select>
          </div>

          <button
            className="w-full flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#3B82F6] disabled:opacity-70 disabled:cursor-not-allowed text-white py-3 rounded-lg font-semibold text-sm transition-colors duration-200 shadow-lg shadow-[#2563EB]/20"
            onClick={generateInterview}
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Generate Interview
              </>
            )}
          </button>

        </div>

        {questions.length > 0 && (

          <div className="bg-[#111827] border border-[#334155] rounded-2xl shadow-lg shadow-black/20 mt-6 p-6 sm:p-8">

            <div className="flex items-center justify-between mb-4">
              <h5 className="flex items-center gap-2 text-sm font-medium text-[#94A3B8]">
                <FileQuestion className="w-4 h-4 text-[#2563EB]" />
                Question {currentQuestion + 1} / {questions.length}
              </h5>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-[#1E293B] rounded-full h-2.5 mb-6 overflow-hidden">
              <div
                className="bg-[#2563EB] h-2.5 rounded-full transition-all duration-500 flex items-center justify-end"
                style={{
                  width: `${((currentQuestion + 1) / questions.length) * 100}%`,
                }}
              />
            </div>

            <h4 className="text-lg font-semibold text-[#F8FAFC] mb-6 leading-relaxed">
              {typeof questions[currentQuestion] === "string"
                ? questions[currentQuestion]
                : questions[currentQuestion].question}
            </h4>

            <textarea
              className="w-full px-4 py-3 rounded-lg bg-[#020617] text-[#F8FAFC] placeholder-[#94A3B8]/60 border border-[#334155] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/30 text-sm transition-colors resize-none"
              rows="6"
              placeholder="Write your answer here..."
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
            />

            <button
              className="mt-4 w-full sm:w-auto flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#3B82F6] disabled:opacity-70 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-semibold text-sm transition-colors duration-200 shadow-lg shadow-[#2563EB]/20"
              onClick={submitAnswer}
              disabled={evaluating}
            >
              {evaluating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Evaluating...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Submit Answer
                </>
              )}
            </button>

            {result && (

              <div className="bg-[#0B1220] border border-[#334155] rounded-xl mt-6 p-6">

                <h4 className="flex items-center gap-2 text-lg font-bold text-emerald-400 mb-4">
                  <Award className="w-5 h-5" />
                  Score: {result.score}/10
                </h4>

                <hr className="border-[#334155] mb-4" />

                <div className="mb-4">
                  <h5 className="flex items-center gap-1.5 text-sm font-semibold text-[#F8FAFC] mb-1.5">
                    <MessageSquareText className="w-3.5 h-3.5 text-[#2563EB]" />
                    Feedback
                  </h5>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">{result.feedback}</p>
                </div>

                <div className="mb-4">
                  <h5 className="flex items-center gap-1.5 text-sm font-semibold text-[#F8FAFC] mb-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB]" />
                    Correct Answer
                  </h5>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">{result.correct_answer}</p>
                </div>

                <div className="mb-2">
                  <h5 className="flex items-center gap-1.5 text-sm font-semibold text-[#F8FAFC] mb-1.5">
                    <Lightbulb className="w-3.5 h-3.5 text-[#2563EB]" />
                    Improvement
                  </h5>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">{result.improvement}</p>
                </div>

                <button
                  className="mt-4 w-full sm:w-auto flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#3B82F6] text-white px-6 py-3 rounded-lg font-semibold text-sm transition-colors duration-200 shadow-lg shadow-[#2563EB]/20"
                  onClick={nextQuestion}
                >
                  Next Question
                  <ArrowRight className="w-4 h-4" />
                </button>

              </div>

            )}

          </div>

        )}

      </div>
    </div>
  );
};

export default Interview;