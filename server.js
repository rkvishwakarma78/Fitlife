const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend files
app.use(express.static(__dirname));

// ================= HOME =================
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

// ================= CONTACT FORM =================
app.post("/contact", (req, res) => {
  const { name, email, phone, service, message } = req.body;

  console.log("Contact Form Data:", req.body);

  if (!name || !email) {
    return res.json({ success: false, message: "Missing required fields" });
  }

  res.json({
    success: true,
    message: "Message sent successfully!"
  });
});

// ================= LOGIN =================
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  console.log("📩 Login attempt:");
  console.log("Email:", email);
  console.log("Password:", password);

  if (email === "admin@gmail.com" && password === "123456") {
    console.log("✅ Login SUCCESS\n");
    res.json({ success: true, message: "Login successful" });
  } else {
    console.log("❌ Login FAILED\n");
    res.json({ success: false, message: "Invalid credentials" });
  }
});

// ================= SEARCH =================
app.get("/search", (req, res) => {
  const query = req.query.q || "";

  const data = [
    "Weight Gain",
    "Fat Loss",
    "Muscle Building",
    "Yoga",
    "Cardio"
  ];

  const results = data.filter(item =>
    item.toLowerCase().includes(query.toLowerCase())
  );

  res.json(results);
});

// ================= NEWSLETTER =================
app.post("/subscribe", (req, res) => {
  const { email } = req.body;

  console.log("Subscribed Email:", email);

  if (!email) {
    return res.json({ success: false, message: "Email required" });
  }

  res.json({
    success: true,
    message: "Subscribed successfully!"
  });
});

// ================= PRICING PLAN =================
app.post("/select-plan", (req, res) => {
  const { plan } = req.body;

  res.json({
    success: true,
    message: `You selected ${plan} plan`
  });
});

// ================= TRAINERS API =================
app.get("/trainers", (req, res) => {
  res.json([
    { name: "Rahul Sharma", role: "Strength Coach" },
    { name: "Aman Verma", role: "Fat Loss Specialist" }
  ]);
});

// ================= START SERVER =================
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});