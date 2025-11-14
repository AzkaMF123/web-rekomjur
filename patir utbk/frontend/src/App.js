import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import API from './api';
import Hero from './components/Hero';
import SubjectSelector from './components/SubjectSelector';
import ResultCard from './components/ResultCard';

export default function App() {
  const [subjects, setSubjects] = useState([]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    API.get('/subjects')
      .then((r) => setSubjects(r.data.subjects))
      .catch(() => {});
  }, []);

  async function handleSearch(s1, s2) {
    setLoading(true);
    try {
      const res = await API.post('/recommend', { subject1: s1, subject2: s2 });
      setResult(res.data);
    } catch (err) {
      setResult({ error: err.response?.data?.error || 'Server error' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
  className="min-h-screen flex flex-col items-center py-12 px-4 bg-cover bg-center bg-no-repeat"
  style={{
    backgroundImage: "url('/BG.png')",
    backgroundAttachment: "fixed",
  }}
>
      <div className="w-full max-w-5xl">

        
        <Hero />
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-3xl shadow-xl p-8 -mt-8"
        >
          <SubjectSelector subjects={subjects} onSearch={handleSearch} />

          {loading && (
            <p className="text-center text-brandBlue font-medium animate-pulse">
              Mencari rekomendasi...
            </p>
          )}

          {result && (
            <div className="mt-6">
              {result.error && (
                <div className="text-red-600 text-center">{result.error}</div>
              )}

              {result.note && (
                <div className="bg-yellow-50 text-yellow-700 p-3 rounded-lg mb-4">
                  {result.note}
                </div>
              )}

              {result.majors &&
                result.majors.map((m, i) => <ResultCard key={i} major={m} />)}
            </div>
          )}
        </motion.div>

        <p className="text-center text-gray-500 mt-6">
          Made by kelompok dedi
        </p>
      </div>
    </div>
  );
}
