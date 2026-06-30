import "dotenv/config";
import express from "express";
import cors from "cors";
import { sendTestEmail } from "./mailService.js";

const app = express();
const port = Number(process.env.PORT || 3001);

app.use(cors());
app.use(express.json());

app.get("/api/mail/health", (_req, res) => {
  res.json({ ok: true, service: "mail", provider: "resend" });
});

app.post("/api/mail/test", async (req, res) => {
  try {
    const { to, from, subject, html } = req.body || {};
    const result = await sendTestEmail({ to, from, subject, html });
    res.status(200).json({ ok: true, result });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: error instanceof Error ? error.message : "Failed to send email."
    });
  }
});

app.listen(port, () => {
  console.log(`Mail service running on http://localhost:${port}`);
});
