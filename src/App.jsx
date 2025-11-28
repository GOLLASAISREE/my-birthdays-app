import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";

const STORAGE_KEY = "students_birthdays_v1";

function useStudents() {
  const [students, setStudents] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }, [students]);

  return { students, setStudents };
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 p-8 font-sans">
        <div className="max-w-4xl mx-auto bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl p-10 border border-white/40">
          <header className="mb-8 text-center">
            <h1 className="text-4xl font-extrabold text-gray-800 drop-shadow">🎓 Student Birthday Manager</h1>
            <p className="text-gray-600 mt-2">A clean, modern 3‑page React application</p>
          </header>

          <Routes>
            <Route path="/" element={<MainPage />} />
            <Route path="/list" element={<ListPage />} />
            <Route path="/add" element={<AddStudentPage />} />
          </Routes>

          <footer className="mt-10 text-center text-xs text-gray-500">React • Tailwind • Router</footer>
        </div>
      </div>
    </BrowserRouter>
  );
}

function MainPage() {
  const { students, setStudents } = useStudents();
  const navigate = useNavigate();

  return (
    <main>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10 justify-items-center">
        <Link
          to="/list"
          className="p-6 text-center rounded-2xl bg-white shadow-lg hover:shadow-2xl transition max-w-sm w-full sm:w-auto border border-gray-200 hover:border-blue-400"
        >
          📋 <br /> <span className="font-semibold text-lg">View Birthdays</span>
        </Link>

        <Link
          to="/add"
          className="p-6 text-center rounded-2xl bg-white shadow-lg hover:shadow-2xl transition max-w-sm w-full sm:w-auto border border-gray-200 hover:border-purple-400"
        >
          ➕ <br /> <span className="font-semibold text-lg">Add Student</span>
        </Link>

        <button
          onClick={() => navigate('/list')}
          className="p-6 text-center rounded-2xl bg-white shadow-lg hover:shadow-2xl transition max-w-sm w-full sm:w-auto border border-gray-200 hover:border-green-400"
        >
          🚀 <br /> <span className="font-semibold text-lg">Quick View</span>
        </button>
      </div>

      <div className="bg-white p-5 rounded-xl shadow border border-gray-200 max-w-md mx-auto mt-6">
        <p className="text-gray-700 text-center text-lg">
          Total Students Saved: <span className="font-bold text-blue-600">{students.length}</span>
        </p>
      </div>
    </main>
  );
}

function ListPage() {
  const { students, setStudents } = useStudents();
  const navigate = useNavigate();

  const sorted = [...students].sort((a, b) => a.dob.localeCompare(b.dob));

  return (
      <div className="max-w-3xl mx-auto">
        <div>
          <button
            onClick={() => navigate('/')}
            className="mb-6 px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
          >⬅ Back</button>

          <h2 className="text-2xl font-bold mb-6 text-gray-800">🎉 Students' Birthdays</h2>

          {sorted.length === 0 ? (
            <div className="p-6 bg-yellow-100 border border-yellow-300 rounded-xl text-center text-gray-700">
              No students added yet.
            </div>
          ) : (
            <ul className="space-y-4">
              {sorted.map((s) => (
                <li
                  key={s.id}
                  className="p-5 bg-white border rounded-2xl shadow hover:shadow-xl transition flex justify-between items-center"
                >
                  <div>
                    <p className="font-semibold text-lg text-gray-800">{s.name}</p>
                    <p className="text-gray-600">DOB: {s.dob}</p>
                  </div>

                  <button
                    onClick={() => setStudents(students.filter((x) => x.id !== s.id))}
                    className="px-3 py-1 rounded-md bg-red-500 text-white hover:bg-red-600"
                  >Delete</button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
  );
}

function AddStudentPage() {
  const { students, setStudents } = useStudents();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");

  function submit(e) {
    e.preventDefault();
    if (!name.trim()) return alert("Enter a name");
    setStudents([...students, { id: Date.now(), name, dob }]);
    navigate('/list');
  }

  return (
      <div className="max-w-lg mx-auto">
        <button
          onClick={() => navigate('/')}
          className="mb-6 px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
        >⬅ Back</button>

        <h2 className="text-2xl font-bold mb-6 text-gray-800">➕ Add Student</h2>

        <form onSubmit={submit} className="space-y-6 bg-white p-8 rounded-2xl shadow border border-gray-200">
        <div>
          <label className="block mb-1 text-gray-700 font-medium">Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 rounded-lg border shadow-sm focus:ring focus:ring-blue-200"
            required
          />
        </div>

        <div>
          <label className="block mb-1 text-gray-700 font-medium">Date of Birth</label>
          <input
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            className="w-full p-3 rounded-lg border shadow-sm focus:ring focus:ring-purple-200"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-blue-600 text-white rounded-xl text-lg font-semibold hover:bg-blue-700 shadow-lg"
        >Save</button>
      </form>
    </div>
  );
}
