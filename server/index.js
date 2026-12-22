import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import nodemailer from "nodemailer";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  }),
);

app.use(express.json());

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

app.get("/api/health", (_, res) => {
  res.json({ ok: true });
});

app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      error: "All fields are required.",
    });
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({
      error: "Invalid email address.",
    });
  }

  try {
    await transporter.sendMail({
      from: `"Lateefat Adetoun Bankole | Portfolio" <${process.env.EMAIL_USER}>`,
      to: "lateefatadetoun4@gmail.com",
      replyTo: email,
      subject: `New Portfolio Message from ${name}`,
      text: `Hello Lateefat,

You have received a new message through your portfolio website.

Sender: ${name}
Email: ${email}

Message:
${message}

You can reply directly to this email to contact ${name}.`,
    });

    res.json({ ok: true });
  } catch (err) {
    console.error("Email delivery error:", err);

    res.status(500).json({
      error: "Could not send message. Try again later.",
    });
  }
});

app.listen(process.env.PORT || 5000, () => {
  console.log("Lateefat's Portfolio Backend is running.");
});
