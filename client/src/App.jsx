import { useEffect, useState } from "react";
import axios from "axios";

import { useEffect, useState } from "react";
import axios from "axios";

const API = import.meta.env.VITE_API_URL;

function App() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);

  const getNotes = async () => {
    setLoading(true);
    const res = await axios.get(`${API}/notes`);
    setNotes(res.data);
    setLoading(false);
  };

  useEffect(() => {
    getNotes();
  }, []);

  const createNote = async () => {
    if (!title || !description) return alert("Fill all fields");
    setLoading(true);
    await axios.post(`${API}/notes`, { title, description });
    setTitle("");
    setDescription("");
    getNotes();
  };

  const updateNote = async () => {
    setLoading(true);
    await axios.put(`${API}/notes/${editId}`, { title, description });
    setEditId(null);
    setTitle("");
    setDescription("");
    getNotes();
  };

  const deleteNote = async (id) => {
    setLoading(true);
    await axios.delete(`${API}/notes/${id}`);
    getNotes();
  };

  const filteredNotes = notes.filter((n) =>
    n.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "sans-serif",
      }}
    >
      <div
      classname="container"
        style={{
          background: "#fff",
          padding: "30px",
          borderRadius: "15px",
          width: "420px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
          
        
        }}
      >
        <h1 style={{ textAlign: "center" }}> Mini Notes App </h1>

        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={inputStyle}
        />

        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={inputStyle}
        />

        <button
          onClick={editId ? updateNote : createNote}
          style={mainBtn}
        >
          {editId ? "Update Note" : "Add Note"}
        </button>

        <hr />

        <input
          placeholder="Search notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={inputStyle}
        />

        {loading && <p style={{ textAlign: "center" }}>Loading...</p>}

        {filteredNotes.map((note) => (
          <div key={note._id} style={cardStyle}>
            <h3>{note.title}</h3>
            <p>{note.description}</p>
            <small>
              {new Date(note.createdAt).toLocaleString()}
            </small>

            <div style={{ marginTop: "10px" }}>
              <button
                style={editBtn}
                onClick={() => {
                  setEditId(note._id);
                  setTitle(note.title);
                  setDescription(note.description);
                }}
              >
                Edit
              </button>

              <button
                style={deleteBtn}
                onClick={() => deleteNote(note._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Styles */

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginTop: "10px",
  borderRadius: "8px",
  border: "1px solid #ccc",
};

const mainBtn = {
  width: "100%",
  marginTop: "15px",
  padding: "10px",
  background: "#667eea",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

const cardStyle = {
  marginTop: "20px",
  padding: "15px",
  borderRadius: "10px",
  background: "#f5f5f5",
};

const editBtn = {
  padding: "5px 10px",
  background: "#28a745",
  color: "white",
  border: "none",
  borderRadius: "5px",
  marginRight: "10px",
  cursor: "pointer",
};

const deleteBtn = {
  padding: "5px 10px",
  background: "red",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};

export default App;