
const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const cors = require("cors");
const { Resend } = require("resend");




const app = express();
const resend = new Resend(process.env.RESEND_API_KEY);


app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

app.use(cors({
  origin: "https://portfolio-frontend-lyart-six.vercel.app",
}));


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