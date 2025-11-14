const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const DATA = JSON.parse(fs.readFileSync('./data.json'));

function findMapping(s1, s2) {
  return DATA.mappings.find(m => {
    const a = m.subjects.map(x => x.toLowerCase());
    return (a.includes(s1.toLowerCase()) && a.includes(s2.toLowerCase()));
  });
}

app.get('/api/subjects', (req, res) => {
  res.json({ subjects: DATA.subjects });
});

app.post('/api/recommend', (req, res) => {
  const { subject1, subject2 } = req.body || {};
  if (!subject1 || !subject2) return res.status(400).json({ error: 'Kirim subject1 & subject2' });

  const mapping = findMapping(subject1, subject2);
  if (mapping) return res.json({ majors: mapping.majors });

  const partial = DATA.mappings.filter(m =>
    m.subjects.map(x => x.toLowerCase()).includes(subject1.toLowerCase()) ||
    m.subjects.map(x => x.toLowerCase()).includes(subject2.toLowerCase())
  );

  if (partial.length) {
    const majors = [];
    partial.forEach(p => p.majors.forEach(j => {
      if (!majors.find(x => x.name === j.name)) majors.push(j);
    }));
    return res.json({
      majors,
      note: 'Hasil gabungan karena tidak ada mapping persis.'
    });
  }

  res.json({
    majors: [{
      name: 'Pelajari lebih lanjut',
      description: 'Tidak ada rekomendasi khusus untuk kombinasi ini. Coba ganti mapel atau gunakan tes minat.'
    }]
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log('Server berjalan di port', PORT));
