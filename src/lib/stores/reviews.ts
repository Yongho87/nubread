import { writable, get } from 'svelte/store';
import { user, isAuthenticated } from './auth';

export interface Review {
  id: string;
  productId: number;
  userId: string;
  userName: string;
  rating: number; // 1-5 점
  comment: string;
  createdAt: Date;
  updatedAt?: Date;
}

export interface ReviewSummary {
  averageRating: number;
  totalReviews: number;
  ratingDistribution: { [key: number]: number }; // 1~5점별 개수
}

// 리뷰 스토어
export const reviews = writable<Review[]>([]);

// 로컬 스토리지 키
const REVIEWS_STORAGE_KEY = 'numaeng_reviews';

// 리뷰 추가 함수
export function addReview(productId: number, rating: number, comment: string): Promise<{ success: boolean; message: string }> {
  return new Promise((resolve) => {
    try {
      const currentUser = get(user);
      const authenticated = get(isAuthenticated);

      if (!authenticated || !currentUser) {
        resolve({ success: false, message: '리뷰를 작성하려면 로그인이 필요합니다.' });
        return;
      }

      // 입력 유효성 검사
      if (rating < 1 || rating > 5) {
        resolve({ success: false, message: '평점은 1~5점 사이여야 합니다.' });
        return;
      }

      if (!comment.trim()) {
        resolve({ success: false, message: '리뷰 내용을 입력해주세요.' });
        return;
      }

      if (comment.trim().length < 10) {
        resolve({ success: false, message: '리뷰는 10자 이상 작성해주세요.' });
        return;
      }

      // 기존 리뷰 확인 (한 사용자당 상품별 1개 리뷰)
      const existingReviews = getStoredReviews();
      const userExistingReview = existingReviews.find(
        r => r.productId === productId && r.userId === currentUser.id
      );

      if (userExistingReview) {
        resolve({ success: false, message: '이미 이 상품에 리뷰를 작성하셨습니다. 수정하시려면 기존 리뷰를 삭제 후 다시 작성해주세요.' });
        return;
      }

      // 새 리뷰 생성
      const newReview: Review = {
        id: generateReviewId(),
        productId,
        userId: currentUser.id,
        userName: currentUser.name,
        rating,
        comment: comment.trim(),
        createdAt: new Date()
      };

      // 리뷰 목록에 추가
      const updatedReviews = [...existingReviews, newReview];
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(updatedReviews));
      
      // 스토어 업데이트
      reviews.set(updatedReviews);

      resolve({ success: true, message: '리뷰가 성공적으로 등록되었습니다!' });
    } catch (error) {
      console.error('리뷰 추가 오류:', error);
      resolve({ success: false, message: '리뷰 등록 중 오류가 발생했습니다.' });
    }
  });
}

// 리뷰 수정 함수
export function updateReview(reviewId: string, rating: number, comment: string): Promise<{ success: boolean; message: string }> {
  return new Promise((resolve) => {
    try {
      const currentUser = get(user);
      const authenticated = get(isAuthenticated);

      if (!authenticated || !currentUser) {
        resolve({ success: false, message: '리뷰를 수정하려면 로그인이 필요합니다.' });
        return;
      }

      // 입력 유효성 검사
      if (rating < 1 || rating > 5) {
        resolve({ success: false, message: '평점은 1~5점 사이여야 합니다.' });
        return;
      }

      if (!comment.trim()) {
        resolve({ success: false, message: '리뷰 내용을 입력해주세요.' });
        return;
      }

      if (comment.trim().length < 10) {
        resolve({ success: false, message: '리뷰는 10자 이상 작성해주세요.' });
        return;
      }

      const existingReviews = getStoredReviews();
      const reviewIndex = existingReviews.findIndex(r => r.id === reviewId);

      if (reviewIndex === -1) {
        resolve({ success: false, message: '리뷰를 찾을 수 없습니다.' });
        return;
      }

      // 작성자 확인
      if (existingReviews[reviewIndex].userId !== currentUser.id) {
        resolve({ success: false, message: '자신의 리뷰만 수정할 수 있습니다.' });
        return;
      }

      // 리뷰 수정
      const updatedReviews = existingReviews.map((review, index) => 
        index === reviewIndex 
          ? { ...review, rating, comment: comment.trim(), updatedAt: new Date() }
          : review
      );

      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(updatedReviews));
      reviews.set(updatedReviews);

      resolve({ success: true, message: '리뷰가 성공적으로 수정되었습니다!' });
    } catch (error) {
      console.error('리뷰 수정 오류:', error);
      resolve({ success: false, message: '리뷰 수정 중 오류가 발생했습니다.' });
    }
  });
}

// 리뷰 삭제 함수
export function deleteReview(reviewId: string): Promise<{ success: boolean; message: string }> {
  return new Promise((resolve) => {
    try {
      const currentUser = get(user);
      const authenticated = get(isAuthenticated);

      if (!authenticated || !currentUser) {
        resolve({ success: false, message: '리뷰를 삭제하려면 로그인이 필요합니다.' });
        return;
      }

      const existingReviews = getStoredReviews();
      const reviewToDelete = existingReviews.find(r => r.id === reviewId);

      if (!reviewToDelete) {
        resolve({ success: false, message: '리뷰를 찾을 수 없습니다.' });
        return;
      }

      // 작성자 확인
      if (reviewToDelete.userId !== currentUser.id) {
        resolve({ success: false, message: '자신의 리뷰만 삭제할 수 있습니다.' });
        return;
      }

      // 리뷰 삭제
      const updatedReviews = existingReviews.filter(r => r.id !== reviewId);
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(updatedReviews));
      reviews.set(updatedReviews);

      resolve({ success: true, message: '리뷰가 성공적으로 삭제되었습니다!' });
    } catch (error) {
      console.error('리뷰 삭제 오류:', error);
      resolve({ success: false, message: '리뷰 삭제 중 오류가 발생했습니다.' });
    }
  });
}

// 특정 상품의 리뷰 가져오기
export function getProductReviews(productId: number): Review[] {
  const allReviews = getStoredReviews();
  return allReviews
    .filter(review => review.productId === productId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

// 상품의 리뷰 요약 정보 가져오기
export function getProductReviewSummary(productId: number): ReviewSummary {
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

  const ratingDistribution: { [key: number]: number } = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  productReviews.forEach(review => {
    ratingDistribution[review.rating] = (ratingDistribution[review.rating] || 0) + 1;
  });

  return {
    averageRating: Math.round(averageRating * 10) / 10, // 소수점 1자리
    totalReviews: productReviews.length,
    ratingDistribution
  };
}

// 사용자가 특정 상품에 작성한 리뷰 가져오기
export function getUserReviewForProduct(productId: number): Review | null {
  const currentUser = get(user);
  if (!currentUser) return null;

  const allReviews = getStoredReviews();
  return allReviews.find(
    review => review.productId === productId && review.userId === currentUser.id
  ) || null;
}

// 저장된 리뷰 목록 가져오기
function getStoredReviews(): Review[] {
  try {
    const stored = localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (stored) {
      const parsedReviews = JSON.parse(stored);
      // Date 객체 복원
      return parsedReviews.map((review: any) => ({
        ...review,
        createdAt: new Date(review.createdAt),
        updatedAt: review.updatedAt ? new Date(review.updatedAt) : undefined
      }));
    }
    return [];
  } catch (error) {
    console.error('리뷰 목록 가져오기 오류:', error);
    return [];
  }
}

// 앱 초기화 시 리뷰 복원
export function initializeReviews(): void {
  try {
    const storedReviews = getStoredReviews();
    reviews.set(storedReviews);
  } catch (error) {
    console.error('리뷰 초기화 오류:', error);
    localStorage.removeItem(REVIEWS_STORAGE_KEY);
  }
}

// 리뷰 ID 생성 유틸리티
function generateReviewId(): string {
  return 'review_' + Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// 별점을 시각적으로 표현하는 유틸리티
export function getStarDisplay(rating: number, maxStars: number = 5): string {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = maxStars - fullStars - (hasHalfStar ? 1 : 0);
  
  return '★'.repeat(fullStars) + 
         (hasHalfStar ? '☆' : '') + 
         '☆'.repeat(emptyStars);
}