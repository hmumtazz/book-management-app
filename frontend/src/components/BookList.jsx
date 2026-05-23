export default function BookList({ books, onEdit, onDelete }) {
  if (books.length === 0) {
    return <p className="empty">No books yet. Add one above.</p>;
  }

  return (
    <table className="book-table">
      <thead>
        <tr>
          <th>ISBN</th>
          <th>Title</th>
          <th>Author</th>
          <th>Published</th>
          <th>Publisher</th>
          <th>Pages</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {books.map((book) => (
          <tr key={book._id}>
            <td>{book.isbn}</td>
            <td>{book.title}</td>
            <td>{book.author}</td>
            <td>
              {book.publishedDate
                ? new Date(book.publishedDate).toLocaleDateString()
                : "-"}
            </td>
            <td>{book.publisher || "-"}</td>
            <td>{book.pages || "-"}</td>
            <td className="row-actions">
              <button onClick={() => onEdit(book)}>Edit</button>
              <button className="danger" onClick={() => onDelete(book._id)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
