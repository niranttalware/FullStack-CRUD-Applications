import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api.ts"; // ✅ Remove .ts extension — not needed when importing

interface Book {
  _id: string;
  title: string;
  author: string;
  genre: string;
  rating: number;
}

const BookList = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const navigate = useNavigate();

  const fetchBooks = async () => {
    try {
      const res = await api.get<Book[]>("/books");
      setBooks(res.data);
    } catch (error) {
      console.error("Failed to fetch books:", error);
      alert("Something went wrong while fetching books.");
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const deleteBook = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      try {
        await api.delete(`/books/${id}`);
        fetchBooks();
      } catch (error) {
        console.error("Delete error:", error);
        alert("Failed to delete book.");
      }
    }
  };

  return (
    <div className="p-10 m-auto mt-10 bg-white rounded shadow max-w-[31%]">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-indigo-600">📚 Book List</h2>
        <button
          onClick={() => navigate("/add-book")}
          className="px-2 py-2 text-white bg-blue-600 rounded"
        >
          ➕ Add New Book
        </button>
      </div>
      <ul className="space-y-4">
        {books.map((book) => (
          <li key={book._id} className="p-4 border rounded bg-slate-100">
            <h3 className="text-lg font-semibold">{book.title}</h3>
            <p>Author: {book.author}</p>
            <p>Genre: {book.genre}</p>
            <p>Rating: {book.rating}</p>
            <div className="flex justify-center gap-2 ml-[180px]">
              <button
                onClick={() => navigate(`/edit-book/${book._id}`)}
                className="px-3 py-1 text-white bg-yellow-500 rounded"
              >
                ✏️ Edit
              </button>
              <button 
                onClick={() => deleteBook(book._id)}
                className="px-3 py-1 text-white bg-red-600 rounded"
              >
                ❌ Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BookList;
