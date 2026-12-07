import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import api from "../api/api.ts";

interface BookFormData {
  title: string;
  author: string;
  genre: string;
  rating: number;
}

const schema = yup.object({
  title: yup.string().required("Title is required"),
  author: yup.string().required("Author is required"),
  genre: yup.string().required("Genre is required"),
  rating: yup
    .number()
    .typeError("Rating must be a number")
    .required("Rating is required")
    .min(1, "Minimum rating is 1")
    .max(5, "Maximum rating is 5"),
});

const AddBook = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<BookFormData>({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    if (id) {
      api
        .get(`/books/${id}`)
        .then((res) => reset(res.data))
        .catch((err) => {
          console.error("Failed to load book:", err);
        });
    }
  }, [id, reset]);

  const onSubmit = async (data: BookFormData) => {
    try {
      if (id) {
        await api.put(`/books/${id}`, data);
        alert("Book updated successfully!");
      } else {
        await api.post("/books", data);
        alert("Book added successfully!");
      }
      navigate("/");
    } catch (err) {
      console.error("Save failed:", err);
      alert("Error saving book.");
    }
  };

  return (
    <div className="max-w-xl p-6 mx-auto mt-10 bg-white rounded shadow">
      <h2 className="text-2xl font-bold text-center text-indigo-600 mb-9">
        {id ? "✏️ Edit Book" : "📖 Add Book"}
      </h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label>Title</label>
          <input {...register("title")} className="w-full p-2 border rounded" />
          <p className="text-sm text-red-500">{errors.title?.message}</p>
        </div>
        <div>
          <label>Author</label>
          <input {...register("author")} className="w-full p-2 border rounded" />
          <p className="text-sm text-red-500">{errors.author?.message}</p>
        </div>
        <div>
          <label>Genre</label>
          <input {...register("genre")} className="w-full p-2 border rounded" />
          <p className="text-sm text-red-500">{errors.genre?.message}</p>
        </div>
        <div>
          <label>Rating</label>
          <input
            type="number"
            {...register("rating")}
            className="w-full p-2 border rounded"
          />
          <p className="text-sm text-red-500">{errors.rating?.message}</p>
        </div>
        <div className="flex justify-center gap-5 p-5">
          <button type="submit" className="px-4 py-2 text-white bg-green-600 rounded">
            {id ? "Update" : "Add"} Book
          </button>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="px-4 py-2 text-white bg-gray-600 rounded"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddBook;
