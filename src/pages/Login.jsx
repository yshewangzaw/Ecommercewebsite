import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { login } = useContext(AuthContext);

  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();

    const success = login(email, password);

    if (success) {
      navigate("/");
    } else {
      alert("Invalid email or password");
    }
  }

  return (
    <section className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
      <div
        className="
        bg-white
        shadow-xl
        rounded-xl
        p-8
        w-full
        max-w-md
        "
      >
        <h1
          className="
        text-3xl
        font-bold
        text-center
        text-yellow-600
        mb-8
        "
        >
          Login
        </h1>

        <form onSubmit={handleLogin}>
          <label className="block mb-2 font-semibold">Email</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="
            w-full
            border
            rounded-lg
            px-4
            py-3
            mb-5
            focus:outline-none
            focus:ring-2
            focus:ring-yellow-400
            "
          />

          <label className="block mb-2 font-semibold">Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="
            w-full
            border
            rounded-lg
            px-4
            py-3
            mb-6
            focus:outline-none
            focus:ring-2
            focus:ring-yellow-400
            "
          />

          <button
            type="submit"
            className="
            w-full
            bg-yellow-500
            text-white
            font-semibold
            py-3
            rounded-lg
            hover:bg-yellow-600
            transition
            "
          >
            Login
          </button>
        </form>

        <p className="text-center text-gray-600 mt-6">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="
            text-yellow-600
            font-semibold
            hover:underline
            "
          >
            Register
          </Link>
        </p>

        <div
          className="
          mt-8
          bg-yellow-50
          rounded-lg
          p-4
          text-center
          "
        >
          <h3 className="font-bold mb-2">Test Account</h3>

          <p className="text-gray-600">Email: test@gmail.com</p>

          <p className="text-gray-600">Password: 123456</p>
        </div>
      </div>
    </section>
  );
}
