import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fairscoreRoute from "./routes/fairscore";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => res.json({ ok: true }));

app.use("/v1", fairscoreRoute);

app.listen(process.env.PORT || 4000, () => {
    console.log(`API running on :${process.env.PORT || 4000}`);
});
