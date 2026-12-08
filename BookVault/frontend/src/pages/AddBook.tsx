import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import api from "../api/api.ts";
import { useToast } from "../components/Toast.tsx";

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
  const toast = useToast();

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
          toast.error("Could not load book", "It may have been deleted.");
        });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, reset]);

  const save = async (data: BookFormData) => {
    try {
      if (id) {
        await api.put(`/books/${id}`, data);
        toast.success("Book updated", `"${data.title}" was updated successfully.`);
      } else {
        await api.post("/books", data);
        toast.success("Book added", `"${data.title}" was added to your library.`);
      }
      navigate("/");
    } catch (err) {
      console.error("Save failed:", err);
      toast.error(
        id ? "Could not update book" : "Could not add book",
        "Please check that the server is running and try again."
      );
    }
  };

  const inputCls =
    "w-full px-4 py-2.5 text-sm bg-white border rounded-lg border-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400";
  const labelCls = "block mb-1.5 text-sm font-medium text-slate-700";
  const errCls = "mt-1 text-xs text-red-500";

  return (
    <div className="max-w-xl mx-auto">
      <button
        type="button"
        onClick={() => navigate("/")}
        className="mb-4 text-sm font-medium text-slate-500 hover:text-indigo-600"
      >
        ← Back to library
      </button>
      <div className="overflow-hidden bg-white border shadow-lg rounded-2xl border-slate-200">
        <div className="px-8 py-6 text-white bg-gradient-to-r from-indigo-600 to-violet-600">
          <h2 className="text-2xl font-bold">{id ? "Edit Book" : "Add a New Book"}</h2>
          <p className="mt-1 text-sm text-indigo-100">
            {id ? "Update the details of this book." : "Fill in the details to add it to your library."}
          </p>
        </div>
        <form onSubmit={handleSubmit(save)} className="p-8 space-y-5">
          <div>
            <label className={labelCls}>Title</label>
            <input {...register("title")} placeholder="e.g. Atomic Habits" className={inputCls} />
            <p className={errCls}>{errors.title?.message}</p>
          </div>
          <div>
            <label className={labelCls}>Author</label>
            <input {...register("author")} placeholder="e.g. James Clear" className={inputCls} />
            <p className={errCls}>{errors.author?.message}</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={labelCls}>Genre</label>
              <input {...register("genre")} placeholder="e.g. Self-help" className={inputCls} />
              <p className={errCls}>{errors.genre?.message}</p>
            </div>
            <div>
              <label className={labelCls}>Rating (1-5)</label>
              <input
                type="number"
                {...register("rating")}
                placeholder="5"
                className={inputCls}
              />
              <p className={errCls}>{errors.rating?.message}</p>
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 px-4 py-2.5 text-sm font-semibold text-white transition bg-indigo-600 rounded-lg shadow-sm hover:bg-indigo-700"
            >
              {id ? "Update" : "Add"} Book
            </button>
            <button
              type="button"
              onClick={() => navigate("/")}
              className="px-5 py-2.5 text-sm font-semibold transition rounded-lg text-slate-700 bg-slate-100 hover:bg-slate-200"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBook;
