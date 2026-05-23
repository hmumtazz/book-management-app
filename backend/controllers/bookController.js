import Book from "../models/Book.js";
import { asyncHandler } from "../middleware/errorHandler.js";

export const getBooks = asyncHandler(async (req, res) => {
  const books = await Book.find().sort({ createdAt: -1 });
  res.status(200).json(books);
});

export const getBookById = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) {
    res.status(404);
    throw new Error("Book not found");
  }
  res.status(200).json(book);
});

export const createBook = asyncHandler(async (req, res) => {
  const { isbn, title, author, publishedDate, publisher, pages } = req.body;

  if (!isbn || !title || !author) {
    res.status(400);
    throw new Error("isbn, title and author are required");
  }

  const book = await Book.create({
    isbn,
    title,
    author,
    publishedDate,
    publisher,
    pages,
  });

  res.status(201).json(book);
});

export const updateBook = asyncHandler(async (req, res) => {
  const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!book) {
    res.status(404);
    throw new Error("Book not found");
  }

  res.status(200).json(book);
});

export const deleteBook = asyncHandler(async (req, res) => {
  const book = await Book.findByIdAndDelete(req.params.id);
  if (!book) {
    res.status(404);
    throw new Error("Book not found");
  }
  res.status(200).json({ message: "Book deleted" });
});
