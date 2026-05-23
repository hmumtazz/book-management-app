// Wraps async route handlers so rejected promises reach the error middleware
// instead of being swallowed, removing the need for try/catch in every action.
export const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

export const errorHandler = (err, req, res, next) => {
  // A bad ObjectId or failed schema validation is a client error, not a 500.
  if (err.name === "CastError") {
    return res.status(404).json({ message: "Book not found" });
  }
  if (err.name === "ValidationError") {
    return res.status(400).json({ message: err.message });
  }

  const status = res.statusCode !== 200 ? res.statusCode : 500;
  res.status(status).json({ message: err.message });
};
