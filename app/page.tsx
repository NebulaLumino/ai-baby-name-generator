'use client';

import { useState } from 'react';

interface NameResult {
  name: string;
  origin: string;
  meaning: string;
  gender: 'boy' | 'girl' | 'unisex';
  style: string;
}

export default function BabyNameGenerator() {
  const [form, setForm] = useState({
    startsWith: '',
    endsWith: '',
    style: 'any',
    origin: 'any',
    gender: 'any'
  });
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<NameResult[]>([]);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResults([]);

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, type: 'baby-name' })
      });
      const data = await res.json();
      if (data.error) setError(data.error);
      else setResults(data.names || []);
    } catch (err) {
      setError('Failed to generate names');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-amber-50 to-sky-50 p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-slate-800 mb-2">
          👶 Baby Name Explorer
        </h1>
        <p className="text-center text-slate-600 mb-8">
          Discover meaningful names with cultural origins and beautiful meanings
        </p>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-6 mb-8">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Starts with</label>
              <input
                type="text"
                value={form.startsWith}
                onChange={e => setForm({...form, startsWith: e.target.value})}
                placeholder="e.g., A"
                maxLength={2}
                className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Ends with</label>
              <input
                type="text"
                value={form.endsWith}
                onChange={e => setForm({...form, endsWith: e.target.value})}
                placeholder="e.g., a"
                maxLength={2}
                className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Gender</label>
              <select
                value={form.gender}
                onChange={e => setForm({...form, gender: e.target.value})}
                className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-transparent"
              >
                <option value="any">Any</option>
                <option value="boy">Boy</option>
                <option value="girl">Girl</option>
                <option value="unisex">Unisex</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Origin</label>
              <select
                value={form.origin}
                onChange={e => setForm({...form, origin: e.target.value})}
                className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-transparent"
              >
                <option value="any">Any</option>
                <option value="hebrew">Hebrew</option>
                <option value="greek">Greek</option>
                <option value="latin">Latin</option>
                <option value="arabic">Arabic</option>
                <option value="japanese">Japanese</option>
                <option value="celtic">Celtic</option>
                <option value="sanskrit">Sanskrit</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Style</label>
              <select
                value={form.style}
                onChange={e => setForm({...form, style: e.target.value})}
                className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-transparent"
              >
                <option value="any">Any</option>
                <option value="classic">Classic</option>
                <option value="modern">Modern</option>
                <option value="unique">Unique</option>
                <option value="nature">Nature-inspired</option>
                <option value="virtue">Virtue/Meaningful</option>
              </select>
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-6 bg-gradient-to-r from-rose-500 to-amber-500 text-white py-3 px-6 rounded-lg font-semibold hover:from-rose-600 hover:to-amber-600 transition-all disabled:opacity-50"
          >
            {loading ? 'Generating Names...' : 'Generate Names'}
          </button>
        </form>

        {error && (
          <div className="bg-red-50 text-red-700 p-4 rounded-lg mb-6">{error}</div>
        )}

        {results.length > 0 && (
          <div className="grid md:grid-cols-2 gap-4">
            {results.map((name, i) => (
              <div key={i} className="bg-white rounded-xl shadow-lg p-5 hover:shadow-xl transition-shadow">
                <h3 className="text-xl font-bold text-slate-800">{name.name}</h3>
                <p className="text-sm text-rose-600 font-medium">{name.gender} • {name.origin}</p>
                <p className="text-slate-600 mt-2">{name.meaning}</p>
                <span className="inline-block mt-2 text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded-full">
                  {name.style}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}