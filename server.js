const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { Resend } = require("resend");

dotenv.config();

const app = express();
const resend = new Resend(process.env.RESEND_API_KEY);
console.log("RESEND_API_KEY:", process.env.RESEND_API_KEY);
console.log("ENV KEYS:", Object.keys(process.env));

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://your-frontend.vercel.app",
        
    ],
    credentials: true,
  })
);
app.use(express.json());


// Test Route
app.get("/", (req, res) => {
  res.send("Backend is Running...");
});

// Send Email Route
app.post("/send-email", async (req, res) => {
   
  try {
    const { name, email, project, message } = req.body;

    // Validation
    if (!name || !email || !project || !message) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields.",
      });
    }
console.log("Before Resend");
    // Send Email
    const data = await resend.emails.send({
      from: "Portfolio <onboarding@resend.dev>", // Testing sender
      to: "sherazsabir.dev@gmail.com", // Replace with your email
      subject: `New Portfolio Contact - ${project}`,
      html: `
        <h2>New Contact Form Submission</h2>

        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Project:</strong> ${project}</p>

        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    });
console.log("AFter Resend");

    res.status(200).json({
      success: true,
      message: "Email sent successfully.",
      data,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Something went wrong.",
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});