import React, { useState } from "react";
import axios from "axios";

const AddUser = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const [suggestions, setSuggestions] = useState<string[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    if (name === "address") {
      fetchAddressSuggestions(value);
    }
  };

  const fetchAddressSuggestions = async (query: string) => {
    try {
      if (!query) {
        setSuggestions([]);
        return;
      }

      navigator.geolocation.getCurrentPosition(async (pos) => {
        const { latitude, longitude } = pos.coords;

        const res = await axios.get("https://nominatim.openstreetmap.org/search", {
          params: {
            q: query,
            format: "json",
            addressdetails: 1,
            limit: 5,
            countrycodes: "in",
            viewbox: `${longitude - 0.1},${latitude + 0.1},${longitude + 0.1},${latitude - 0.1}`,
            bounded: 1,
          },
          headers: {
            "Accept-Language": "en", // Optional but helps
          },
        });

        const addresses = res.data.map((item: any) => item.display_name);
        setSuggestions(addresses);
      });
    } catch (err) {
      console.error("Error fetching address suggestions", err);
    }
  };

  const handleSuggestionClick = (selected: string) => {
    setForm({ ...form, address: selected });
    setSuggestions([]);
  };

  const handleSubmit = async () => {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords;

      await axios.post("http://localhost:5000/users/add", {
        ...form,
        latitude,
        longitude,
      });

      alert("User added successfully!");
      setForm({ name: "", email: "", phone: "", address: "" });
      setSuggestions([]);
    });
  };

  return (
    <div className="bg-white shadow-md rounded-xl p-6 max-w-md mx-auto space-y-4">
      <h2 className="text-xl font-semibold text-blue-600">➕ Add New User</h2>
      <input
        name="name"
        value={form.name}
        placeholder="Name"
        onChange={handleChange}
        className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input
        name="email"
        value={form.email}
        placeholder="Email"
        onChange={handleChange}
        className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input
        name="phone"
        value={form.phone}
        placeholder="Phone"
        onChange={handleChange}
        className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <div className="relative">
        <input
          name="address"
          value={form.address}
          placeholder="Address"
          onChange={handleChange}
          className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        {suggestions.length > 0 && (
          <ul className="absolute z-10 w-full bg-white border mt-1 rounded shadow max-h-48 overflow-y-auto">
            {suggestions.map((suggestion, idx) => (
              <li
                key={idx}
                onClick={() => handleSuggestionClick(suggestion)}
                className="px-3 py-2 hover:bg-blue-100 cursor-pointer"
              >
                {suggestion}
              </li>
            ))}
          </ul>
        )}
      </div>
      <button
        onClick={handleSubmit}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition duration-200"
      >
        Add User
      </button>
    </div>
  );
};

export default AddUser;
