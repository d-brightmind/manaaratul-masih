import express from 'express';
import cors from 'cors';
import helmet from 'helmet';

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'ims-api' });
});

app.get('/api/v1/analytics/dashboard', (_req, res) => {
  res.json({
    students: 0,
    staff: 0,
    admissionsPending: 0,
    revenueMonthly: 0,
    message: 'Replace with production service layer aggregations'
  });
});

const port = Number(process.env.PORT ?? 4000);
app.listen(port, () => console.log(`API listening on ${port}`));
