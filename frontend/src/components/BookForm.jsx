import { useState, useEffect } from "react";

const emptyBook = {
  isbn: "",
  title: "",
  author: "",
  publishedDate: "",
  publisher: "",
  pages: "",
};

export default function BookForm({ onSubmit, editingBook, onCancel }) {
  const [form, setForm] = useState(emptyBook);

  useEffect(() => {
    if (editingBook) {
      setForm({
        isbn: editingBook.isbn || "",
        title: editingBook.title || "",
        author: editingBook.author || "",
        publishedDate: editingBook.publishedDate
          ? editingBook.publishedDate.slice(0, 10)
          : "",
        publisher: editingBook.publisher || "",
        pages: editingBook.pages || "",
      });
    } else {
      setForm(emptyBook);
    }
  }, [editingBook]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    if (!editingBook) setForm(emptyBook);
  };

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <h2>{editingBook ? "Edit Book" : "Add Book"}</h2>

      <input
        name="isbn"
        placeholder="ISBN"
        value={form.isbn}
        onChange={handleChange}
        required
      />
      <input
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={handleChange}
        required
      />
      <input
        name="author"
        placeholder="Author"
        value={form.author}
        onChange={handleChange}
        required
      />
      <input
        type="date"
        name="publishedDate"
        value={form.publishedDate}
        onChange={handleChange}
      />
      <input
        name="publisher"
        placeholder="Publisher"
        value={form.publisher}
        onChange={handleChange}
      />
      <input
        type="number"
        name="pages"
        placeholder="Pages"
        value={form.pages}
        onChange={handleChange}
        min="1"
      />

      <div className="form-actions">
        <button type="submit">{editingBook ? "Update" : "Add"}</button>
        {editingBook && (
          <button type="button" className="secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
