import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import 'dotenv/config';

// Import your routers here
import foodRouter from "./routes/foodRoute.js";
import userRouter from "./routes/userRoute.js";

const app = express();
const port = process.env.PORT || 4000;

// 1. IMPROVED CORS Configuration
// We include both the new and old IPs to prevent the "Blocked by CORS" error.
const allowedOrigins = [
  'http://20.204.144.22', // Your CURRENT Frontend IP (from your error log)
  'http://20.207.117.77', // Your PREVIOUS Frontend IP
  'http://localhost:5173', // Vite local dev
  'http://localhost:3000'  // Create React App local dev
];

const corsOptions = {
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS policy'));
    }
  },
  methods: 'GET,POST,PUT,DELETE',
  credentials: true,
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.use(express.json());

// 2. Database Connection
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("DB Connected"))
  .catch((err) => console.log("DB Connection Error:", err));

// 3. Health Check Route (Crucial for AKS Liveness/Readiness)
app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

// 4. API Endpoints
app.use("/api/food", foodRouter);
app.use("/api/user", userRouter);
app.use("/images", express.static("uploads"));

app.get("/", (req, res) => {
  res.send("API Working");
});

app.listen(port, () => {
  console.log(`Server started on port: ${port}`);
});