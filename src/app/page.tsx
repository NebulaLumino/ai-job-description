"use client";
import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({ jobTitle: "", department: "", seniorityLevel: "Mid-level", remotePolicy: "", keyResponsibilities: "", requiredQualifications: "", niceToHave: "", salaryRange: "", benefitsHighlights: "" });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const generate = async () => {
    if (!form.jobTitle) { setError("Job title is required."); return; }
    setLoading(true); setError(""); setResult("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Error"); return; }
      setResult(data.result);
    } catch { setError("Failed to generate."); } finally { setLoading(false); }
  };

  const copy = async () => { await navigator.clipboard.writeText(result); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-fuchsia-950 to-slate-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-fuchsia-400 to-pink-400 bg-clip-text text-transparent mb-3">Job Description Generator</h1>
          <p className="text-slate-400">Inclusive, compelling job descriptions that attract the right candidates.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-6 space-y-4">
            <div>
              <label className="block text-sm text-slate-300 mb-1">Job Title *</label>
              <input name="jobTitle" value={form.jobTitle} onChange={handleChange} placeholder="e.g., Senior Product Designer"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-fuchsia-500 focus:outline-none" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-300 mb-1">Department</label>
                <input name="department" value={form.department} onChange={handleChange} placeholder="e.g., Engineering, Product"
                  className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-fuchsia-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Seniority Level</label>
                <select name="seniorityLevel" value={form.seniorityLevel} onChange={handleChange}
                  className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white focus:border-fuchsia-500 focus:outline-none">
                  {["Entry-level", "Mid-level", "Senior", "Staff", "Principal", "Lead", "Manager", "Director"].map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Remote Policy</label>
              <input name="remotePolicy" value={form.remotePolicy} onChange={handleChange} placeholder="e.g., Remote, Hybrid, On-site"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-fuchsia-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Key Responsibilities</label>
              <textarea name="keyResponsibilities" value={form.keyResponsibilities} onChange={handleChange} rows={3}
                placeholder="Main duties and expectations for this role..."
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-fuchsia-500 focus:outline-none resize-none" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Required Qualifications</label>
              <textarea name="requiredQualifications" value={form.requiredQualifications} onChange={handleChange} rows={2}
                placeholder="Must-have skills and experience..."
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-fuchsia-500 focus:outline-none resize-none" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-300 mb-1">Salary Range (optional)</label>
                <input name="salaryRange" value={form.salaryRange} onChange={handleChange} placeholder="e.g., $120-150K + equity"
                  className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-fuchsia-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Benefits Highlights</label>
                <input name="benefitsHighlights" value={form.benefitsHighlights} onChange={handleChange}
                  placeholder="e.g., Health, 401k, Unlimited PTO"
                  className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-fuchsia-500 focus:outline-none" />
              </div>
            </div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button onClick={generate} disabled={loading}
              className="w-full bg-fuchsia-600 hover:bg-fuchsia-500 disabled:bg-fuchsia-900 text-white font-semibold py-3 rounded-xl transition-colors">
              {loading ? "Generating..." : "Generate Job Description"}
            </button>
          </div>
          <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-6 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-fuchsia-300">Job Description</h2>
              {result && <button onClick={copy} className="text-sm text-fuchsia-400 hover:text-fuchsia-300 border border-fuchsia-500/40 px-3 py-1 rounded-lg">{copied ? "✓ Copied" : "Copy"}</button>}
            </div>
            <div className="flex-1 bg-slate-800/50 rounded-xl p-5 overflow-y-auto max-h-[600px]">
              {result ? <pre className="whitespace-pre-wrap text-slate-200 text-sm leading-relaxed">{result}</pre> : (
                <div className="flex items-center justify-center h-full text-slate-500"><p>Job description will appear here...</p></div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
