import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import summaryRoutes from './routes/summary.routes.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/summary', summaryRoutes);

const PORT = process.env.PORT || 3000;


app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Server is working!',
  });
});

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
