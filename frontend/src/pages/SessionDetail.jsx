import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import api, { getErrorMessage } from "../api/axios.js";
import AccordionItem from "../components/AccordionItem.jsx";
import Loader from "../components/Loader.jsx";

export default function SessionDetail() {
  const { sessionId } = useParams();
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError("");
    api
      .get(`/sessions/${sessionId}`)
      .then((res) => {
        if (!ignore) setSession(res.data);
      })
      .catch((err) => {
        if (!ignore) setError(getErrorMessage(err));
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [sessionId]);

  const handlePinToggle = (updatedQuestion) => {
    setSession((prev) => ({
      ...prev,
      questions: prev.questions.map((q) => (q.id === updatedQuestion.id ? updatedQuestion : q)),
    }));
  };

  if (loading) {
    return (
      <div className="flex justify-center py-16">
        <Loader label="Loading session..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8">
        <p className="text-sm text-red-600">{error}</p>
        <Link to="/dashboard" className="mt-4 inline-block text-sm text-brand-600 hover:underline">
          ← Back to dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <Link to="/dashboard" className="text-sm text-brand-600 hover:underline">
        ← Back to dashboard
      </Link>

      <div className="mt-3 mb-6">
        <h1 className="text-2xl font-bold text-slate-900">{session.job_role}</h1>
        <p className="mt-1 text-sm text-slate-500">
          {session.experience_level} · {session.questions.length} questions
        </p>
      </div>

      <div className="space-y-3">
        {session.questions.map((question, idx) => (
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
