const express = require("express");
const path = require("path");

// Import Resume Route
const resumeRoute = require("./routes/resume");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve Static Files
app.use(express.static(path.join(__dirname, "public")));

// Resume API
app.use("/api/resume", resumeRoute);

// Home Route
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});


// 404 Handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

// Error Handler
app.use((err, req, res, next) => {
    console.error(err);

    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
});

const PORT = process.env.PORT || 2000;

app.listen(PORT, () => {

    console.log("======================================");
    console.log("🚀 InterviewAI Server Started");
    console.log(`🌐 http://localhost:${PORT}`);
    console.log("======================================");

});