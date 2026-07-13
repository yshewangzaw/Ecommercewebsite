import { useContext } from "react";
import { ReviewContext } from "../context/ReviewContext";

export default function ReviewList({ productId }) {
  const { getProductReviews } = useContext(ReviewContext);

  const productReviews = getProductReviews(productId);

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold mb-5">Customer Reviews</h2>

      {productReviews.length === 0 ? (
        <p className="text-gray-500">No reviews yet</p>
      ) : (
        productReviews.map((review) => (
          <div
            key={review.id}
            className="
              border
              rounded-lg
              p-4
              mb-4
              "
          >
            <div className="flex justify-between">
              <h3 className="font-bold">{review.user}</h3>

              <span>{"⭐".repeat(review.rating)}</span>
            </div>

            <p className="text-gray-600 mt-2">{review.comment}</p>

            <p className="text-sm text-gray-400 mt-2">{review.date}</p>
          </div>
        ))
      )}
    </div>
  );
}
