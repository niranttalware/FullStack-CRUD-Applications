import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api.ts";
import { useToast } from "../components/Toast.tsx";
import ConfirmModal from "../components/ConfirmModal.tsx";

interface Book {
  _id: string;
  title: string;
  author: string;
  genre: string;
  rating: number;
}

const Stars = ({ value }: { value: number }) => {
  const rounded = Math.round(Number(value) || 0);
  return (
    <div className="flex items-center gap-0.5" aria-label={`Rating ${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg
          key={n}
          viewBox="0 0 20 20"
          className={`w-4 h-4 ${n <= rounded ? "text-amber-400" : "text-slate-200"}`}
          fill="currentColor"
        >
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
      <span className="ml-1.5 text-xs font-semibold text-slate-500">
        {value ?? "-"}
      </span>
    </div>
  );
};

const accents = [
  "from-indigo-500 to-violet-600",
  "from-emerald-500 to-teal-600",
  "from-rose-500 to-pink-600",
  "from-amber-500 to-orange-600",
  "from-sky-500 to-blue-600",
];

const BookList = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [bookToDelete, setBookToDelete] = useState<Book | null>(null);
  const navigate = useNavigate();
  const toast = useToast();

  const fetchBooks = async () => {
    try {
      const res = await api.get<Book[]>("/books");
      setBooks(res.data);
    } catch (error) {
      console.error("Failed to fetch books:", error);
      toast.error("Could not load books", "Please check that the server is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const confirmDelete = async () => {
    if (!bookToDelete) return;
    const book = bookToDelete;
    setBookToDelete(null);
    try {
      await api.delete(`/books/${book._id}`);
      toast.success("Book deleted", `"${book.title}" was deleted successfully.`);
      fetchBooks();
    } catch (error) {
      console.error("Delete error:", error);
      toast.error("Could not delete book", "Please try again.");
    }
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return books;
    return books.filter((b) =>
      [b.title, b.author, b.genre].some((f) => (f || "").toLowerCase().includes(q))
    );
  }, [books, query]);

  const avg = books.length
    ? (books.reduce((s, b) => s + (Number(b.rating) || 0), 0) / books.length).toFixed(1)
    : "0.0";
  const genres = new Set(books.map((b) => (b.genre || "").toLowerCase()).filter(Boolean)).size;

  return (
    <div>
      {/* Hero */}
      <section className="p-8 mb-8 text-white shadow-lg rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600">
        <h1 className="text-3xl font-extrabold tracking-tight">Your Library</h1>
        <p className="mt-1 text-indigo-100">
          Organize, rate and manage every book you love in one place.
        </p>
        <div className="grid grid-cols-3 gap-4 mt-6 max-w-lg">
          {[
            { label: "Books", value: books.length },
            { label: "Genres", value: genres },
            { label: "Avg. rating", value: avg },
          ].map((s) => (
            <div key={s.label} className="px-4 py-3 rounded-xl bg-white/15 backdrop-blur">
              <div className="text-2xl font-bold">{s.value}</div>
              <div className="text-xs tracking-wide text-indigo-100 uppercase">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Toolbar */}
      <div className="flex flex-col gap-3 mb-6 sm:flex-row sm:items-center sm:justify-between">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by title, author or genre..."
          className="w-full px-4 py-2.5 text-sm bg-white border rounded-lg shadow-sm sm:max-w-sm border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <button
          onClick={() => navigate("/add-book")}
          className="px-5 py-2.5 text-sm font-semibold text-white transition bg-indigo-600 rounded-lg shadow-sm hover:bg-indigo-700"
        >
          + Add New Book
        </button>
      </div>

      {/* Content */}
      {loading ? (
        <div className="py-20 text-center text-slate-400">Loading your books...</div>
      ) : filtered.length === 0 ? (
        <div className="py-16 text-center bg-white border border-dashed rounded-2xl border-slate-300">
          <div className="text-5xl">📖</div>
          <h3 className="mt-3 text-lg font-semibold text-slate-700">
            {books.length === 0 ? "No books yet" : "No matching books"}
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            {books.length === 0
              ? "Add your first book to start building your library."
              : "Try a different search term."}
          </p>
          {books.length === 0 && (
            <button
              onClick={() => navigate("/add-book")}
              className="px-5 py-2.5 mt-5 text-sm font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700"
            >
              + Add a Book
            </button>
          )}
        </div>
      ) : (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((book, i) => (
            <li
              key={book._id}
              className="flex flex-col overflow-hidden transition bg-white border shadow-sm group rounded-2xl border-slate-200 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className={`h-2 bg-gradient-to-r ${accents[i % accents.length]}`} />
              <div className="flex flex-col flex-1 p-5">
                <span className="self-start px-2.5 py-1 text-xs font-semibold text-indigo-700 rounded-full bg-indigo-50">
                  {book.genre || "Uncategorized"}
                </span>
                <h3 className="mt-3 text-lg font-bold leading-snug text-slate-900">
                  {book.title}
                </h3>
                <p className="mt-1 text-sm text-slate-500">by {book.author || "Unknown"}</p>
                <div className="mt-3">
                  <Stars value={book.rating} />
                </div>
                <div className="flex gap-2 pt-5 mt-auto">
                  <button
                    onClick={() => navigate(`/edit-book/${book._id}`)}
                    className="flex-1 px-3 py-2 text-sm font-medium transition rounded-lg text-slate-700 bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700"
                  >
                    ✏️ Edit
                  </button>
                  <button
                    onClick={() => setBookToDelete(book)}
                    className="flex-1 px-3 py-2 text-sm font-medium text-red-600 transition rounded-lg bg-red-50 hover:bg-red-100"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <ConfirmModal
        open={!!bookToDelete}
        variant="danger"
        title="Delete book?"
        confirmText="Yes, Delete"
        onConfirm={confirmDelete}
        onCancel={() => setBookToDelete(null)}
      >
        Are you sure you want to delete <strong>{bookToDelete?.title}</strong>? This action
        cannot be undone.
      </ConfirmModal>
    </div>
  );
};

export default BookList;
