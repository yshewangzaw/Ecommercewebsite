import { useState, useContext } from "react";
import { ReviewContext } from "../context/ReviewContext";

export default function ReviewForm({ productId }) {
  const { addReview } = useContext(ReviewContext);

  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const newReview = {
      id: Date.now(),

      productId,

      user: name,

      rating,

      comment,

      date: new Date().toLocaleDateString(),
    };

    addReview(newReview);

    setName("");
    setRating(5);
    setComment("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="
      border
      rounded-lg
      p-5
      mt-8
      "
    >
      <h2 className="text-xl font-bold mb-4">Write a Review</h2>

      <input
        type="text"
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="
        w-full
        border
        rounded
        px-4
        py-2
        mb-3
        "
      />

      <select
        value={rating}
        onChange={(e) => setRating(Number(e.target.value))}
        className="
        w-full
        border
        rounded
        px-4
        py-2
        mb-3
        "
      >
        <option value={5}>⭐⭐⭐⭐⭐</option>

        <option value={4}>⭐⭐⭐⭐</option>

        <option value={3}>⭐⭐⭐</option>

        <option value={2}>⭐⭐</option>

        <option value={1}>⭐</option>
      </select>

      <textarea
        placeholder="Write your comment"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        className="
        w-full
        border
        rounded
        px-4
        py-2
        mb-3
        "
      />

      <button
        className="
        bg-blue-600
        text-white
        px-6
        py-2
        rounded
        "
      >
        Submit Review
      </button>
    </form>
  );
}
