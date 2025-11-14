import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <div className="flex flex-col md:flex-row items-center gap-6 mb-6">
      {/* Kiri: teks dan tombol */}
      <div className="flex-1">
        <motion.h1
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-extrabold text-brandBlue leading-tight"
        >
          Temukan jurusan & kampus yang cocok untukmu
        </motion.h1>

        <motion.p
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.08, duration: 0.6 }}
          className="text-white text-base md:text-lg font-medium leading-snug mt-3"
        >
          Pilih dua mata pelajaran yang kamu suka — kami akan rekomendasikan
          jurusan yang relevan dan kampus terkemuka.
        </motion.p>

        <div className="mt-4 flex gap-3">
          <motion.button
            whileHover={{ scale: 1.03 }}
            className="px-4 py-2 bg-brandBlue text-white rounded-xl shadow"
          >
            Mulai
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03 }}
            className="px-4 py-2 bg-white text-black border border-gray-200 rounded-xl"
          >
            Pelajari lebih lanjut
          </motion.button>
        </div>
      </div>

      {/* Kanan: ilustrasi */}
      <div className="flex-1 hidden md:flex justify-end">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.12 }}
          className="w-[320px] h-[200px] rounded-2xl border border-indigo-100 shadow-md overflow-hidden relative"
        >
          <img
            src="/nigger.png"
            alt="Kampus di Indonesia"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </motion.div>
      </div>
    </div>
  );
}
