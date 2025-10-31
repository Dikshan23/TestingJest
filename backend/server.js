const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();

// Enable CORS for Vite frontend
app.use(cors({ origin: "http://localhost:5173" }));

// Parse JSON request bodies
app.use(bodyParser.json());

// In-memory student storage
let students = [];

// -------------------- Routes --------------------

// GET /students → list all students
app.get("/students", (req, res) => {
    res.json(students);
});

// POST /students → add new student
app.post("/students", (req, res) => {
    const { name, email, roll, course } = req.body;
    if (!name || !email || !roll) {
        return res.status(400).json({ error: "Missing required fields" });
    }

    const newStudent = {
        id: students.length + 1,
        name,
        email,
        roll,
        course: course || ""
    };

    students.push(newStudent);
    res.json({ message: "Student added successfully", student: newStudent });
});

// -------------------- Start Server --------------------
const PORT = 5000;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
