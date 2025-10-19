"use client"

import { useState, useEffect } from "react";

export default function RegisterForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // ✅ Load data dari localStorage saat komponen pertama kali render
  useEffect(() => {
    const savedEmail = localStorage.getItem("email");
    const savedPassword = localStorage.getItem("password");

    if (savedEmail) setEmail(savedEmail);
    if (savedPassword) setPassword(savedPassword);
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.includes(".com")) {
      alert("Email invalid");
      return;
    }
    if (password.length < 5) {
      alert("Password harus minimal 5 karakter");
      return;
    }

    // ✅ Simpan data ke cache browser
    localStorage.setItem("email", email);
    localStorage.setItem("password", password);

    alert("Registrasi berhasil dan data tersimpan di browser!");
  };

  return (
    <div className="container mx-auto px-6 py-20 max-w-[600px]">
      <form className="grid gap-5" onSubmit={handleSubmit}>
        <div className="grid gap-1">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="Masukkan email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border px-3 py-2 rounded"
            required
          />
        </div>

        <div className="grid gap-1">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Masukkan password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border px-3 py-2 rounded"
            required
          />
        </div>

        <button
          type="submit"
          className="bg-gray-200 px-5 py-2 rounded hover:bg-gray-300 transition"
        >
          Register
        </button>
      </form>
    </div>
  );
}
