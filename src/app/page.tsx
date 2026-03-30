"use client";

import { useState } from "react";

const STYLES = ["Classic", "Modern", "Nature-inspired", "Literary", "Geographic", "Any"];
const ORIGINS = ["Any", "English", "Greek", "Hebrew", "Irish", "Italian", "Japanese", "Latin", "Norse", "Spanish", "Other"];
const VIBES = ["Timeless & Sweet", "Strong & Bold", "Elegant & Sophisticated", "Cute & Playful", "Unique & Unusual", "Nature-inspired"];

export default function Home() {
  const [form, setForm] = useState({
    style: "",
    origin: "",
    vibe: "",
    letters: "",
    count: "20",
    avoid: "",
  });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const generate = async () => {
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        return;
      }
      setResult(data.result);
    } catch {
      setError("Failed to connect to the naming service.");
    } finally {
      setLoading(false);
    }
  };

  const copyResult = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatResult = (text: string) => {
    return text
      .replace(/## /g, '<h2 style="color:#be185d;font-weight:800;font-size:0.95rem;margin-top:22px;margin-bottom:12px;padding-bottom:5px;border-bottom:2px solid #fce7f3">')
      .replace(/\n/g, '<br/>');
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50">
      <header className="bg-white/80 backdrop-blur-sm border-b border-pink-100 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center gap-3">
          <span className="text-3xl">👶</span>
          <div>
            <h1 className="text-xl font-bold text-gray-900">AI Baby Name Generator</h1>
            <p className="text-xs text-gray-400">Find the perfect name · Powered by DeepSeek</p>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="text-center mb-10 space-y-1">
          <h2 className="text-4xl font-extrabold text-gray-900">Find the perfect name 💖</h2>
          <p className="text-gray-500 text-sm max-w-lg mx-auto">
            Tell us your preferences — get beautiful, meaningful baby name suggestions with origins, meanings, and sibling pairings.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Input */}
          <div className="bg-white rounded-2xl shadow-lg border border-pink-100 p-6 space-y-5">
            <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wide">Preferences</h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">Style</label>
                <select name="style" value={form.style} onChange={handleChange} className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all bg-white">
                  <option value="">Any</option>
                  {STYLES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5"># of Names</label>
                <select name="count" value={form.count} onChange={handleChange} className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all bg-white">
                  <option value="10">10 names</option>
                  <option value="20">20 names</option>
                  <option value="30">30 names</option>
                  <option value="40">40 names</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">Origin</label>
                <select name="origin" value={form.origin} onChange={handleChange} className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all bg-white">
                  <option value="">Any</option>
                  {ORIGINS.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">Name Length</label>
                <input type="text" name="letters" value={form.letters} onChange={handleChange} placeholder="e.g. 3-5 letters" className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">Vibe / Feeling</label>
              <div className="flex flex-wrap gap-2 mt-1">
                {VIBES.map((v) => (
                  <button key={v} onClick={() => setForm((prev) => ({ ...prev, vibe: prev.vibe === v ? "" : v }))}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${form.vibe === v ? "bg-pink-500 text-white shadow-md" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
                    {v}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">Names to Avoid</label>
              <textarea name="avoid" value={form.avoid} onChange={handleChange} placeholder="Names you dislike or that are taken by family members..." rows={2}
                className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent resize-none transition-all" />
            </div>

            <button onClick={generate} disabled={loading}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all disabled:opacity-60 flex items-center justify-center gap-2">
              {loading ? (
                <span><span className="animate-spin">⚙️</span> Finding names...</span>
              ) : (
                <span>👶 Find Baby Names</span>
              )}
            </button>

            {error && <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-600">{error}</div>}
          </div>

          {/* Output */}
          <div>
            {result ? (
              <div className="bg-white rounded-2xl shadow-lg border border-pink-100 overflow-hidden h-full">
                <div className="bg-gradient-to-r from-pink-500 to-purple-500 px-6 py-4 flex items-center justify-between">
                  <h3 className="text-white font-bold text-sm">👶 Baby Name Ideas</h3>
                  <button onClick={copyResult} className="text-xs text-white/90 hover:text-white bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg transition-all">
                    {copied ? "✅ Copied!" : "📋 Copy"}
                  </button>
                </div>
                <div className="px-6 py-5 overflow-y-auto max-h-[70vh]">
                  <div className="text-gray-700 text-sm" style={{ fontSize: "0.88rem", lineHeight: "1.85" }}
                    dangerouslySetInnerHTML={{ __html: formatResult(result) }} />
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-lg border border-pink-100 p-8 text-center h-full flex flex-col justify-center items-center">
                <span className="text-5xl mb-4">👶</span>
                <p className="text-base font-medium text-gray-500">No names yet</p>
                <p className="text-xs text-gray-400 mt-1">Set your preferences and click Find Baby Names</p>
              </div>
            )}
          </div>
        </div>

        <p className="text-center text-xs text-gray-400 mt-10 pb-4">AI Baby Name Generator · {new Date().getFullYear()}</p>
      </div>
    </main>
  );
}
