import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import BookList from "./pages/BookList.tsx";
import AddBook from "./pages/AddBook.tsx";
import { ToastProvider } from "./components/Toast.tsx";

// Reset scroll to the top whenever the page changes
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App = () => {
  return (
    <ToastProvider>
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800">
        <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
          <div className="flex items-center justify-between max-w-6xl px-6 py-4 mx-auto">
            <Link to="/" className="flex items-center gap-3">
              <span className="flex items-center justify-center w-10 h-10 text-xl text-white shadow-md rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600">
                📚
              </span>
              <span className="text-xl font-extrabold tracking-tight text-slate-900">
                Book<span className="text-indigo-600">Vault</span>
              </span>
            </Link>
            <nav className="flex items-center gap-2 text-sm font-medium">
              <Link
                to="/"
                className="px-3 py-2 transition rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              >
                Library
              </Link>
              <Link
                to="/add-book"
                className="px-4 py-2 text-white transition bg-indigo-600 rounded-lg shadow-sm hover:bg-indigo-700"
              >
                + Add Book
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1 w-full max-w-6xl px-6 py-10 mx-auto">
          <Routes>
            <Route path="/" element={<BookList />} />
            <Route path="/add-book" element={<AddBook />} />
            <Route path="/edit-book/:id" element={<AddBook />} />
          </Routes>
        </main>

        <footer className="py-6 text-sm text-center text-slate-400">
          © {new Date().getFullYear()} BookVault · Your personal library
        </footer>
      </div>
    </Router>
    </ToastProvider>
  );
};

export default App;
