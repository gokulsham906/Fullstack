import React, { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please enter both email and password");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        window.location.href = "/#/dashboard";
      } else {
        setError(data.message);
      }
    } catch {
      setError("Server error. Try again later.");
    }
  };

  return (
    <div
      className="h-screen w-full flex items-center justify-center relative"
      style={{
        backgroundImage: "url(/images/newbg.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-70"></div>

      <div className="relative z-10 w-full max-w-md p-8">
        <img src="/images/netlogo.png" alt="Logo" className="w-36 mx-auto mb-8" />

        <form className="bg-black bg-opacity-80 p-8 rounded-md flex flex-col gap-4" onSubmit={handleSubmit}>
          <h1 className="text-3xl font-bold text-white text-center mb-6">Sign In</h1>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-3 rounded bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-3 rounded bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600"
          />
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <button className="bg-red-600 hover:bg-red-700 p-3 rounded font-semibold text-white mt-2">Sign In</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
