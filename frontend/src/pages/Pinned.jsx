import React, { useEffect, useState } from "react";

import api, { getErrorMessage } from "../api/axios.js";
import AccordionItem from "../components/AccordionItem.jsx";
import Loader from "../components/Loader.jsx";

export default function Pinned() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/questions/pinned")
      .then((res) => setQuestions(res.data))
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  const handlePinToggle = (updatedQuestion) => {
    if (!updatedQuestion.is_pinned) {
      setQuestions((prev) => prev.filter((q) => q.id !== updatedQuestion.id));
    } else {
      setQuestions((prev) => prev.map((q) => (q.id === updatedQuestion.id ? updatedQuestion : q)));
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-bold text-slate-900">Pinned questions</h1>
      <p className="mt-1 text-sm text-slate-500">
        Quick access to the questions you marked as important.
      </p>

      {loading && (
        <div className="mt-10 flex justify-center">
          <Loader label="Loading pinned questions..." />
        </div>
      )}

      {!loading && error && <p className="mt-4 text-sm text-red-600">{error}</p>}

      {!loading && !error && questions.length === 0 && (
        <div className="card mt-6 p-8 text-center text-sm text-slate-500">
          You haven't pinned any questions yet. Open a session and click the pin icon.
        </div>
      )}

      <div className="mt-6 space-y-3">
        {questions.map((question, idx) => (
          <AccordionItem
            key={question.id}
            question={question}
            index={idx}
            onPinToggle={handlePinToggle}
          />
        ))}
      </div>
    </div>
  );
}
