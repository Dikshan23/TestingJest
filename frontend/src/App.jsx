import { useState, useEffect } from "react";

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", roll: "", course: "" });

  // Fetch students from backend
  const fetchStudents = async () => {
    const res = await fetch("http://localhost:5000/students");
    const data = await res.json();
    setStudents(data);
  };

  useEffect(() => { fetchStudents(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch("http://localhost:5000/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm({ name: "", email: "", roll: "", course: "" });
    fetchStudents();
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Student Management System</h1>
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required/>
        <input placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required/>
        <input placeholder="Roll" value={form.roll} onChange={e => setForm({...form, roll: e.target.value})} required/>
        <input placeholder="Course" value={form.course} onChange={e => setForm({...form, course: e.target.value})}/>
        <button type="submit">Add Student</button>
      </form>

      <h2>Students List</h2>
      <ul>
        {students.map(s => (<li key={s.id}>{s.name} ({s.roll}) - {s.email} - {s.course}</li>))}
      </ul>
    </div>
  );
}

export default App;
