import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function SubjectSelector({ subjects = [], onSearch }) {
  const [s1, setS1] = useState('');
  const [s2, setS2] = useState('');

  function submit(e) {
    e.preventDefault();
    if (!s1 || !s2) return alert('Pilih 2 mata pelajaran dulu');
    if (s1 === s2) return alert('Pilih mata pelajaran berbeda');
    onSearch(s1, s2);
  }

  return (
    <form
      onSubmit={submit}
      className="flex flex-col md:flex-row gap-4 items-center"
    >
      <select
        value={s1}
        onChange={(e) => setS1(e.target.value)}
        className="w-full md:w-1/3 p-3 rounded-xl border-2 border-indigo-100 focus:border-brandBlue focus:ring-2 focus:ring-indigo-100"
      >
        <option value="">-- Pilih Mata Pelajaran 1 --</option>
        {subjects.map((s, i) => (
          <option key={i} value={s}>
            {s}
          </option>
        ))}
      </select>

      <select
        value={s2}
        onChange={(e) => setS2(e.target.value)}
        className="w-full md:w-1/3 p-3 rounded-xl border-2 border-indigo-100 focus:border-brandBlue focus:ring-2 focus:ring-indigo-100"
      >
        <option value="">-- Pilih Mata Pelajaran 2 --</option>
        {subjects.map((s, i) => (
          <option key={i} value={s}>
            {s}
          </option>
        ))}
      </select>

      <motion.button
        whileHover={{ scale: 1.04 }}
        type="submit"
        className="w-full md:w-auto bg-gradient-to-r from-brandBlue to-brandPurple text-white px-6 py-3 rounded-xl font-semibold shadow-lg"
      >
        Cari Rekomendasi
      </motion.button>
    </form>
  );
}
