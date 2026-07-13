import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const { login } = useContext(AuthContext);

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleRegister(e) {
    e.preventDefault();

    if (name.trim() === "" || email.trim() === "" || password.trim() === "") {
      alert("Please fill all fields");
      return;
    }

    const user = {
      id: Date.now(),
      name,
      email,
      password,
    };

    localStorage.setItem("registeredUser", JSON.stringify(user));

    // auto login after registration
    login(user);

    navigate("/");
  }

  return (
    <section
      className="
      min-h-screen
      bg-gray-50
      flex
      items-center
      justify-center
      px-6
      "
    >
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
          Create Account
        </h1>

        <form onSubmit={handleRegister}>
          <label className="block font-semibold mb-2">Full Name</label>

          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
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

          <label className="block font-semibold mb-2">Email</label>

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

          <label className="block font-semibold mb-2">Password</label>

          <input
            type="password"
            placeholder="Create password"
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
            Register
          </button>
        </form>

        <p className="text-center mt-6 text-gray-600">
          Already have an account?
          <Link
            to="/login"
            className="
            text-yellow-600
            font-semibold
            ml-1
            hover:underline
            "
          >
            Login
          </Link>
        </p>
      </div>
    </section>
  );
}
