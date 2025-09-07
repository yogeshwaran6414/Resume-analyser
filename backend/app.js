require('dotenv').config();
const express = require('express');
const cors = require('cors');
const resumesRouter = require('./routes/resumes');
const app = express();
const PORT = process.env.PORT || 5000;


app.use(cors());
app.use(express.json());
app.use('/api/resume', resumesRouter);
app.use('/api/resumes', resumesRouter);

app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message });
});

app.listen(PORT, () => console.log('Backend running on port ' + PORT));
