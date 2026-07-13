import { createContext, useEffect, useState } from "react";

export const ReviewContext = createContext();

export default function ReviewProvider({ children }) {
  const [reviews, setReviews] = useState(() => {
    const savedReviews = localStorage.getItem("reviews");

    return savedReviews ? JSON.parse(savedReviews) : [];
  });

  useEffect(() => {
    localStorage.setItem("reviews", JSON.stringify(reviews));
  }, [reviews]);

  function addReview(review) {
    setReviews([...reviews, review]);
  }

  function getProductReviews(productId) {
    return reviews.filter((review) => review.productId === productId);
  }

  return (
    <ReviewContext.Provider
      value={{
        reviews,
        addReview,
        getProductReviews,
      }}
    >
      {children}
    </ReviewContext.Provider>
  );
}
