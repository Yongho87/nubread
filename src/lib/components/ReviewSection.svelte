<script lang="ts">
  import { onMount } from 'svelte';
  import { 
    addReview, 
    updateReview, 
    deleteReview, 
    getProductReviews, 
    getProductReviewSummary, 
    getUserReviewForProduct,
    initializeReviews,
    getStarDisplay,
    type Review,
    type ReviewSummary
  } from '$lib/stores/reviews';
  import { isAuthenticated, user } from '$lib/stores/auth';
  import { showSuccessToast, showErrorToast } from '$lib/stores/cart';

  // Props
  let { productId, productName }: { productId: number; productName: string } = $props();

  // 상태
  let productReviews = $state<Review[]>([]);
  let reviewSummary = $state<ReviewSummary>({ averageRating: 0, totalReviews: 0, ratingDistribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 } });
  let userReview = $state<Review | null>(null);

  // 리뷰 작성 폼 상태
  let showReviewForm = $state(false);
  let isEditing = $state(false);
  let editingReviewId = $state<string>('');
  let newRating = $state(5);
  let newComment = $state('');
  let isSubmitting = $state(false);

  // 컴포넌트 마운트 시 초기화
  onMount(() => {
    initializeReviews();
    loadReviews();
  });

  // 리뷰 데이터 로드
  function loadReviews() {
    productReviews = getProductReviews(productId);
    reviewSummary = getProductReviewSummary(productId);
    userReview = getUserReviewForProduct(productId);
  }

  // 리뷰 작성 폼 열기
  function openReviewForm() {
    if (!$isAuthenticated) {
      showErrorToast('리뷰를 작성하려면 로그인이 필요합니다.');
      return;
    }

    if (userReview) {
      showErrorToast('이미 이 상품에 리뷰를 작성하셨습니다.');
      return;
    }

    showReviewForm = true;
    newRating = 5;
    newComment = '';
    isEditing = false;
  }

  // 리뷰 수정 폼 열기
  function openEditForm(review: Review) {
    showReviewForm = true;
    isEditing = true;
    editingReviewId = review.id;
    newRating = review.rating;
    newComment = review.comment;
  }

  // 리뷰 작성 폼 닫기
  function closeReviewForm() {
    showReviewForm = false;
    isEditing = false;
    editingReviewId = '';
    newRating = 5;
    newComment = '';
  }

  // 리뷰 제출
  async function submitReview() {
    if (isSubmitting) return;
    
    isSubmitting = true;
    
    try {
      let result;
      
      if (isEditing) {
        result = await updateReview(editingReviewId, newRating, newComment);
      } else {
        result = await addReview(productId, newRating, newComment);
      }

      if (result.success) {
        showSuccessToast(result.message);
        closeReviewForm();
        loadReviews(); // 리뷰 목록 새로고침
      } else {
        showErrorToast(result.message);
      }
    } catch (error) {
      showErrorToast('리뷰 처리 중 오류가 발생했습니다.');
    } finally {
      isSubmitting = false;
    }
  }

  // 리뷰 삭제
  async function handleDeleteReview(reviewId: string) {
    if (!confirm('정말로 리뷰를 삭제하시겠습니까?')) {
      return;
    }

    const result = await deleteReview(reviewId);
    if (result.success) {
      showSuccessToast(result.message);
      loadReviews(); // 리뷰 목록 새로고침
    } else {
      showErrorToast(result.message);
    }
  }

  // 날짜 포맷팅
  function formatDate(date: Date): string {
    return new Intl.DateTimeFormat('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  }

  // 별점 클릭 핸들러
  function setRating(rating: number) {
    newRating = rating;
  }
</script>

<div class="bg-white rounded-lg shadow-md p-6">
  <h3 class="text-xl font-semibold text-amber-800 mb-6">상품 리뷰</h3>
  
  <!-- 리뷰 요약 -->
  {#if reviewSummary.totalReviews > 0}
    <div class="mb-6 p-4 bg-amber-50 rounded-lg">
      <div class="flex items-center justify-between mb-4">
        <div class="flex items-center space-x-3">
          <div class="text-3xl font-bold text-amber-900">
            {reviewSummary.averageRating}
          </div>
          <div>
            <div class="text-amber-600 text-lg">
              {getStarDisplay(reviewSummary.averageRating)}
            </div>
            <div class="text-sm text-gray-600">
              총 {reviewSummary.totalReviews}개의 리뷰
            </div>
          </div>
        </div>
      </div>
      
      <!-- 별점 분포 -->
      <div class="space-y-2">
        {#each [5, 4, 3, 2, 1] as star}
          <div class="flex items-center space-x-2">
            <div class="text-sm w-8">{star}점</div>
            <div class="flex-1 bg-gray-200 rounded-full h-2">
              <div 
                class="bg-amber-500 h-2 rounded-full" 
                style="width: {reviewSummary.totalReviews > 0 ? (reviewSummary.ratingDistribution[star] / reviewSummary.totalReviews * 100) : 0}%"
              ></div>
            </div>
            <div class="text-sm w-8 text-gray-600">
              {reviewSummary.ratingDistribution[star]}
            </div>
          </div>
        {/each}
      </div>
    </div>
  {:else}
    <div class="mb-6 p-4 bg-gray-50 rounded-lg text-center">
      <div class="text-gray-500">아직 리뷰가 없습니다.</div>
      <div class="text-sm text-gray-400 mt-1">첫 번째 리뷰를 작성해보세요!</div>
    </div>
  {/if}

  <!-- 리뷰 작성 버튼 -->
  {#if $isAuthenticated && !userReview}
    <div class="mb-6">
      <button 
        onclick={openReviewForm}
        class="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
      >
        리뷰 작성하기
      </button>
    </div>
  {:else if !$isAuthenticated}
    <div class="mb-6 p-3 bg-blue-50 rounded-lg">
      <p class="text-blue-800 text-sm">리뷰를 작성하려면 로그인해주세요.</p>
    </div>
  {/if}

  <!-- 리뷰 작성/수정 폼 -->
  {#if showReviewForm}
    <div class="mb-6 p-4 border-2 border-amber-200 rounded-lg">
      <h4 class="font-medium text-amber-800 mb-4">
        {isEditing ? '리뷰 수정' : '리뷰 작성'}
      </h4>
      
      <!-- 별점 선택 -->
      <div class="mb-4">
        <label for="star-rating" class="block text-sm font-medium text-gray-700 mb-2">별점</label>
        <div id="star-rating" role="radiogroup" aria-label="별점 선택" class="flex space-x-1">
          {#each [1, 2, 3, 4, 5] as rating}
            <button
              onclick={() => setRating(rating)}
              role="radio"
              aria-checked={newRating === rating}
              aria-label="{rating}점"
              class="text-2xl {newRating >= rating ? 'text-yellow-400' : 'text-gray-300'} hover:text-yellow-400 transition-colors"
            >
              ★
            </button>
          {/each}
        </div>
      </div>
      
      <!-- 리뷰 내용 -->
      <div class="mb-4">
        <label for="review-comment" class="block text-sm font-medium text-gray-700 mb-2">
          리뷰 내용 (최소 10자)
        </label>
        <textarea
          id="review-comment"
          bind:value={newComment}
          placeholder="{productName}에 대한 솔직한 후기를 남겨주세요..."
          class="w-full p-3 border border-gray-300 rounded-md focus:ring-amber-500 focus:border-amber-500 h-32 resize-none"
          maxlength="500"
        ></textarea>
        <div class="text-right text-sm text-gray-500 mt-1">
          {newComment.length}/500자
        </div>
      </div>
      
      <!-- 버튼 -->
      <div class="flex space-x-2">
        <button
          onclick={submitReview}
          disabled={isSubmitting || newComment.trim().length < 10}
          class="bg-amber-600 hover:bg-amber-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-md font-medium transition-colors"
        >
          {isSubmitting ? '처리중...' : (isEditing ? '수정완료' : '리뷰등록')}
        </button>
        <button
          onclick={closeReviewForm}
          class="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-md font-medium transition-colors"
        >
          취소
        </button>
      </div>
    </div>
  {/if}

  <!-- 기존 리뷰 목록 -->
  <div class="space-y-4">
    {#each productReviews as review}
      <div class="border-b border-gray-200 pb-4 last:border-b-0">
        <div class="flex justify-between items-start mb-2">
          <div class="flex items-center space-x-3">
            <div class="font-medium text-gray-900">{review.userName}</div>
            <div class="text-yellow-400">
              {getStarDisplay(review.rating)}
            </div>
            <div class="text-sm text-gray-500">
              {review.rating}점
            </div>
          </div>
          
          <!-- 내가 작성한 리뷰인 경우 수정/삭제 버튼 -->
          {#if $user && review.userId === $user.id}
            <div class="flex space-x-2">
              <button
                onclick={() => openEditForm(review)}
                class="text-sm text-amber-600 hover:text-amber-700"
              >
                수정
              </button>
              <button
                onclick={() => handleDeleteReview(review.id)}
                class="text-sm text-red-600 hover:text-red-700"
              >
                삭제
              </button>
            </div>
          {/if}
        </div>
        
        <p class="text-gray-700 mb-2 leading-relaxed">{review.comment}</p>
        
        <div class="flex items-center space-x-4 text-sm text-gray-500">
          <div>{formatDate(review.createdAt)}</div>
          {#if review.updatedAt && review.updatedAt > review.createdAt}
            <div class="text-amber-600">(수정됨)</div>
          {/if}
        </div>
      </div>
    {/each}
  </div>
</div>