const request = require("supertest");
const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

let students = [];

app.post("/students", (req, res) => {
    const { name, email, roll } = req.body;
    if(!name || !email || !roll) return res.status(400).json({ error: "Missing fields" });
    const newStudent = { id: students.length+1, ...req.body };
    students.push(newStudent);
    res.json(newStudent);
});

app.get("/students", (req, res) => {
    res.json(students);
});

describe("Student API Tests", () => {
    it("should add a student successfully", async () => {
        const res = await request(app).post("/students").send({ name: "Test Student", email: "test@example.com", roll: "101" });
        expect(res.statusCode).toBe(200);
        expect(res.body.name).toBe("Test Student");
    });

    it("should return all students", async () => {
        const res = await request(app).get("/students");
        expect(res.statusCode).toBe(200);
        expect(res.body.length).toBeGreaterThan(0);
    });
});
