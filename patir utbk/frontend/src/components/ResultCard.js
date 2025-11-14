import React from 'react';
import { motion } from 'framer-motion';

export default function ResultCard({ major }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="bg-white border border-gray-100 rounded-2xl p-5 mb-4 shadow-sm"
    >
      <div className="flex justify-between items-start gap-4">
        <div>
          <h3 className="text-xl font-bold text-brandBlue">{major.name}</h3>
          <p className="text-gray-700 mt-1">{major.description}</p>
        </div>
      </div>

      {major.recommended_universities && (
        <div className="mt-3">
          <strong className="text-gray-600">Kampus rekomendasi:</strong>
          <ul className="list-disc list-inside text-gray-700 mt-2">
            {major.recommended_universities.map((u, i) => (
              <li key={i}>
                <span className="font-medium">{u.name}</span>
                {u.note ? ` — ${u.note}` : ''}
              </li>
            ))}
          </ul>
        </div>
      )}
    </motion.div>
  );
}