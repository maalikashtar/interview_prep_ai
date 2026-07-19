import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import api, { getErrorMessage } from "../api/axios.js";
import Loader from "../components/Loader.jsx";

const EXPERIENCE_LEVELS = ["Intern", "Entry-level", "Mid-level", "Senior", "Staff / Lead"];

export default function Dashboard() {
  const navigate = useNavigate();
  const [sessions, setSessions] = useState([]);
  const [loadingList, setLoadingList] = useState(true);
  const [listError, setListError] = useState("");

  const [form, setForm] = useState({
    job_role: "",
    experience_level: EXPERIENCE_LEVELS[2],
    question_count: 8,
  });
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState("");

  const loadSessions = async () => {
    setLoadingList(true);
    setListError("");
    try {
      const res = await api.get("/sessions");
      setSessions(res.data);
    } catch (err) {
      setListError(getErrorMessage(err));
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    loadSessions();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: name === "question_count" ? Number(value) : value }));
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setCreateError("");
    setCreating(true);
    try {
      const res = await api.post("/sessions", form);
      navigate(`/sessions/${res.data.id}`);
    } catch (err) {
      setCreateError(getErrorMessage(err));
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this session and all its questions?")) return;
    try {
      await api.delete(`/sessions/${id}`);
      setSessions((prev) => prev.filter((s) => s.id !== id));
    } catch (err) {
      alert(getErrorMessage(err));
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="grid gap-8 lg:grid-cols-[380px_1fr]">
        <section className="card h-fit p-6">
          <h2 className="text-lg font-bold text-slate-900">New interview session</h2>
          <p className="mt-1 text-sm text-slate-500">
            Tell us the role and experience level — AI will generate tailored questions.
          </p>

          <form onSubmit={handleCreate} className="mt-5 space-y-4">
            <div>
              <label className="label" htmlFor="job_role">Job role</label>
              <input
                id="job_role"
                name="job_role"
                type="text"
                required
                className="input-field"
                placeholder="e.g. Backend Engineer (Python)"
                value={form.job_role}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="label" htmlFor="experience_level">Experience level</label>
              <select
                id="experience_level"
                name="experience_level"
                className="input-field"
                value={form.experience_level}
                onChange={handleChange}
              >
                {EXPERIENCE_LEVELS.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="label" htmlFor="question_count">
                Number of questions: {form.question_count}
              </label>
              <input
                id="question_count"
                name="question_count"
                type="range"
                min={3}
                max={20}
                value={form.question_count}
                onChange={handleChange}
                className="w-full accent-brand-600"
              />
            </div>

            {createError && <p className="text-sm text-red-600">{createError}</p>}

            <button type="submit" disabled={creating} className="btn-primary w-full">
              {creating ? "Generating with AI..." : "Generate questions"}
            </button>
          </form>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900">Your sessions</h2>

          {loadingList && (
            <div className="mt-8 flex justify-center">
              <Loader label="Loading sessions..." />
            </div>
          )}

          {!loadingList && listError && (
            <p className="mt-4 text-sm text-red-600">{listError}</p>
          )}

          {!loadingList && !listError && sessions.length === 0 && (
            <div className="card mt-4 p-8 text-center text-sm text-slate-500">
              No sessions yet. Create your first one to get started.
            </div>
          )}

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {sessions.map((session) => (
              <div key={session.id} className="card flex flex-col justify-between p-5">
                <div>
                  <h3 className="font-semibold text-slate-900">{session.job_role}</h3>
                  <p className="mt-1 text-sm text-slate-500">{session.experience_level}</p>
                  <p className="mt-2 text-xs text-slate-400">
                    {session.question_count} questions ·{" "}
                    {new Date(session.created_at).toLocaleDateString()}
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <Link
                    to={`/sessions/${session.id}`}
                    className="btn-primary flex-1 !py-2 text-sm"
                  >
                    Open
                  </Link>
                  <button
                    onClick={() => handleDelete(session.id)}
                    className="btn-secondary !py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
