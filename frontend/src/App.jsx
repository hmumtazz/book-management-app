import { useState, useEffect } from "react";
import BookForm from "./components/BookForm.jsx";
import BookList from "./components/BookList.jsx";

const API_URL = "/api/books";

export default function App() {
  const [books, setBooks] = useState([]);
  const [editingBook, setEditingBook] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error("Failed to load books");
      const data = await res.json();
      setBooks(data);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSubmit = async (form) => {
    try {
      const isEditing = Boolean(editingBook);
      const url = isEditing ? `${API_URL}/${editingBook._id}` : API_URL;
      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Failed to save book");

      setEditingBook(null);
      fetchBooks();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete book");
      fetchBooks();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container">
      <h1>Book Management</h1>
      {error && <p className="error">{error}</p>}

      <BookForm
        onSubmit={handleSubmit}
        editingBook={editingBook}
        onCancel={() => setEditingBook(null)}
      />

      <BookList
        books={books}
        onEdit={setEditingBook}
        onDelete={handleDelete}
      />
    </div>
  );
}
