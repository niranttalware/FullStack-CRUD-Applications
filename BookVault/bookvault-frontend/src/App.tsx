import React from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import BookList from "./pages/BookList.tsx";
import AddBook from "./pages/AddBook.tsx";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<BookList />} />
        <Route path="/add-book" element={<AddBook />} />
        <Route path="/edit-book/:id" element={<AddBook />} />
      </Routes>
    </Router>
  );
};

export default App;
