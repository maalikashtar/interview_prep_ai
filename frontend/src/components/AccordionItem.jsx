import React, { useState } from "react";

import api, { getErrorMessage } from "../api/axios.js";

export default function AccordionItem({ question, index, onPinToggle }) {
  const [open, setOpen] = useState(false);
  const [pinning, setPinning] = useState(false);
  const [explanation, setExplanation] = useState(null);
  const [explaining, setExplaining] = useState(false);
  const [explainError, setExplainError] = useState("");

  const togglePin = async (e) => {
    e.stopPropagation();
    setPinning(true);
    try {
      const res = await api.patch(`/questions/${question.id}/pin`, {
        is_pinned: !question.is_pinned,
      });
      onPinToggle(res.data);
    } catch (err) {
      console.error(getErrorMessage(err));
    } finally {
      setPinning(false);
    }
  };

  const handleExplain = async (e) => {
    e.stopPropagation();
    if (explanation) {
      setExplanation(null);
      return;
    }
    setExplaining(true);
    setExplainError("");
    try {
      const res = await api.post("/explain", {
        topic: question.question_text,
        context: question.answer_text,
      });
      setExplanation(res.data.explanation);
    } catch (err) {
      setExplainError(getErrorMessage(err));
    } finally {
      setExplaining(false);
    }
  };

  return (
    <div className="card overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
      >
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-700">
            {index + 1}
          </span>
          <span className="font-medium text-slate-900">{question.question_text}</span>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={togglePin}
            disabled={pinning}
            title={question.is_pinned ? "Unpin question" : "Pin question"}
            className={`rounded-lg p-1.5 transition ${
              question.is_pinned
                ? "text-amber-500 hover:bg-amber-50"
                : "text-slate-300 hover:bg-slate-100 hover:text-slate-500"
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill={question.is_pinned ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-5 w-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5V16h14v-1.5l-4.091-4.091a2.25 2.25 0 01-.659-1.591V3.104M9.75 3.104h4.5M9.75 3.104L9 3M14.25 3.104L15 3M12 16v5"
              />
            </svg>
          </button>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className={`h-5 w-5 text-slate-400 transition-transform ${open ? "rotate-180" : ""}`}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {open && (
        <div className="border-t border-slate-100 px-5 py-4">
          <p className="whitespace-pre-line text-sm leading-relaxed text-slate-600">
            {question.answer_text}
          </p>

          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={handleExplain}
              disabled={explaining}
              className="btn-secondary !px-3 !py-1.5 text-xs"
            >
              {explaining
                ? "Thinking..."
                : explanation
                ? "Hide AI explanation"
                : "✨ Explain this concept"}
            </button>
          </div>

          {explainError && (
            <p className="mt-3 text-sm text-red-600">{explainError}</p>
          )}

          {explanation && (
            <div className="mt-3 rounded-xl border border-brand-100 bg-brand-50/60 p-4">
              <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-brand-700">
                AI Explanation
              </p>
              <p className="whitespace-pre-line text-sm leading-relaxed text-slate-700">
                {explanation}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
