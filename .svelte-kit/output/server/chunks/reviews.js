import { w as writable } from "./index.js";
import "clsx";
const cart = writable([]);
const toastMessage = writable("");
const showToast = writable(false);
const toastType = writable("success");
const REVIEWS_STORAGE_KEY = "numaeng_reviews";
function getProductReviews(productId) {
  const allReviews = getStoredReviews();
  return allReviews.filter((review) => review.productId === productId).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}
function getProductReviewSummary(productId) {
  const productReviews = getProductReviews(productId);
  if (productReviews.length === 0) {
    return {
      averageRating: 0,
      totalReviews: 0,
      ratingDistribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
    };
  }
  const totalRating = productReviews.reduce((sum, review) => sum + review.rating, 0);
  const averageRating = totalRating / productReviews.length;
  const ratingDistribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  productReviews.forEach((review) => {
    ratingDistribution[review.rating] = (ratingDistribution[review.rating] || 0) + 1;
  });
  return {
    averageRating: Math.round(averageRating * 10) / 10,
    // 소수점 1자리
    totalReviews: productReviews.length,
    ratingDistribution
  };
}
function getStoredReviews() {
  try {
    const stored = localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (stored) {
      const parsedReviews = JSON.parse(stored);
      return parsedReviews.map((review) => ({
        ...review,
        createdAt: new Date(review.createdAt),
        updatedAt: review.updatedAt ? new Date(review.updatedAt) : void 0
      }));
    }
    return [];
  } catch (error) {
    console.error("리뷰 목록 가져오기 오류:", error);
    return [];
  }
}
function getStarDisplay(rating, maxStars = 5) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = maxStars - fullStars - (hasHalfStar ? 1 : 0);
  return "★".repeat(fullStars) + (hasHalfStar ? "☆" : "") + "☆".repeat(emptyStars);
}
export {
  getStarDisplay as a,
  toastMessage as b,
  cart as c,
  getProductReviewSummary as g,
  showToast as s,
  toastType as t
};
