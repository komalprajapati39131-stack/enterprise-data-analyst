import { useState } from "react";
import { askAI } from "../services/api";

import {
  Bot,
  Send,
  User,
  Sparkles,
} from "lucide-react";


function AIAnalyst() {

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


  const handleAsk = async () => {

    if (!question.trim()) {
      return;
    }

    try {

      setLoading(true);
      setError("");
      setAnswer("");

      const data = await askAI(question);

      setAnswer(data.answer);

    } catch (err) {

      console.error("AI Analyst Error:", err);

      setError(
        "Unable to get answer. Please check the backend."
      );

    } finally {

      setLoading(false);

    }
  };


  const handleKeyDown = (e) => {

    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleAsk();
    }

  };


  return (

    <div className="min-h-screen p-8">

      {/* Header */}

      <div className="mb-8">

        <div className="flex items-center gap-3">

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 text-white">

            <Bot size={24} />

          </div>

          <div>

            <h1 className="text-3xl font-bold text-slate-900">
              AI Analyst
            </h1>

            <p className="mt-1 text-slate-500">
              Ask questions about your business data
            </p>

          </div>

        </div>

      </div>


      {/* Question Box */}

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

        <div className="mb-4 flex items-center gap-2">

          <Sparkles
            size={18}
            className="text-violet-600"
          />

          <h2 className="font-semibold text-slate-900">
            Ask your data
          </h2>

        </div>


        <div className="flex gap-3">

          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="e.g. Which product generated the highest revenue?"
            rows={3}
            className="
              flex-1 resize-none rounded-xl
              border border-slate-200
              px-4 py-3
              text-sm
              outline-none
              transition
              focus:border-slate-400
              focus:ring-2
              focus:ring-slate-100
            "
          />

          <button
            onClick={handleAsk}
            disabled={loading || !question.trim()}
            className="
              self-end
              flex items-center gap-2
              rounded-xl
              bg-slate-900
              px-5 py-3
              text-sm font-medium
              text-white
              transition
              hover:bg-slate-800
              disabled:cursor-not-allowed
              disabled:opacity-50
            "
          >

            <Send size={17} />

            {loading ? "Analyzing..." : "Ask"}

          </button>

        </div>

      </div>


      {/* Error */}

      {error && (

        <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>

      )}


      {/* User Question */}

      {question && answer && (

        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">

          <div className="flex items-start gap-4">

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100">

              <User size={18} />

            </div>

            <div>

              <p className="text-xs font-medium text-slate-400">
                YOUR QUESTION
              </p>

              <p className="mt-1 text-slate-800">
                {question}
              </p>

            </div>

          </div>

        </div>

      )}


      {/* AI Answer */}

      {answer && (

        <div className="mt-4 rounded-2xl border border-violet-100 bg-white p-6 shadow-sm">

          <div className="flex items-start gap-4">

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-100 text-violet-600">

              <Bot size={18} />

            </div>

            <div className="flex-1">

              <p className="text-xs font-medium text-violet-500">
                AI ANALYST
              </p>

              <div className="mt-2 whitespace-pre-line text-sm leading-7 text-slate-700">
                {answer}
              </div>

            </div>

          </div>

        </div>

      )}


      {/* Example Questions */}

      {!answer && !loading && (

        <div className="mt-8">

          <p className="mb-3 text-sm font-medium text-slate-700">
            Try asking
          </p>

          <div className="grid gap-3 md:grid-cols-2">

            {[
              "Which product generated the highest revenue?",
              "Which region generated the highest revenue?",
              "Which month generated the highest revenue?",
              "What is the total revenue?",
            ].map((item) => (

              <button
                key={item}
                onClick={() => setQuestion(item)}
                className="
                  rounded-xl
                  border border-slate-200
                  bg-white
                  p-4
                  text-left
                  text-sm
                  text-slate-600
                  transition
                  hover:border-slate-400
                  hover:bg-slate-50
                "
              >
                {item}
              </button>

            ))}

          </div>

        </div>

      )}

    </div>
  );
}


export default AIAnalyst;