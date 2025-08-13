<script lang="ts">
  import { goto } from '$app/navigation';
  import { getProductReviewSummary, getStarDisplay } from '$lib/stores/reviews';
  
  let { product, onAddToCart } = $props();
  
  // 리뷰 요약 정보 가져오기
  let reviewSummary = $derived(getProductReviewSummary(product.id));
  
  // Button state for visual feedback with proper Svelte 5 runes
  let isAdding = $state(false);
  
  // Simplified and more reliable event handler
  function handleAddToCart(event: Event) {
    event.stopPropagation(); // 카드 클릭 이벤트 전파 방지
    if (isAdding) return; // 중복 클릭 방지
    
    isAdding = true;
    
    try {
      // 직접 호출하여 확실한 실행 보장
      onAddToCart(product);
    } catch (error) {
      console.error('ProductCard: Error adding to cart:', error);
    } finally {
      // Reset button state after visual feedback
      setTimeout(() => {
        isAdding = false;
      }, 1000);
    }
  }
  
  // 상품 상세페이지로 이동하는 함수
  function goToDetail() {
    goto(`/product/${product.id}`);
  }
</script>

<div class="card-3d">
  <div class="card-inner bg-white rounded-lg shadow-lg overflow-hidden relative cursor-pointer hover:shadow-xl transition-all duration-300" role="button" tabindex="0" onclick={goToDetail} onkeydown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goToDetail(); } }}>
    <div class="p-8 text-center relative z-10">
      <div class="text-6xl mb-4 transition-transform duration-300 hover:scale-110">{product.image}</div>
      <h3 class="text-xl font-semibold text-traditional-brown mb-2 font-serif">{product.name}</h3>
      <p class="text-traditional-darkbrown mb-2">{product.description}</p>
      
      <!-- 리뷰 정보 -->
      {#if reviewSummary.totalReviews > 0}
        <div class="flex items-center justify-center space-x-2 mb-4">
          <div class="text-yellow-400 text-sm">
            {getStarDisplay(reviewSummary.averageRating)}
          </div>
          <span class="text-sm text-gray-600">
            {reviewSummary.averageRating} ({reviewSummary.totalReviews}개 리뷰)
          </span>
        </div>
      {:else}
        <div class="text-sm text-gray-400 mb-4">
          아직 리뷰가 없어요
        </div>
      {/if}
      <div class="flex justify-between items-center">
        <span class="text-2xl font-bold text-traditional-darkbrown">
          {product.price.toLocaleString()}원
        </span>
        <button 
          class="cart-btn {isAdding ? 'adding' : ''} relative z-20"
          onclick={handleAddToCart}
          disabled={isAdding}
          type="button"
          aria-label={isAdding ? '장바구니에 담는 중' : `${product.name} 장바구니에 담기`}
        >
          {#if isAdding}
            <span class="inline-flex items-center">
              <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              담는 중...
            </span>
          {:else}
            🛒 장바구니 담기
          {/if}
        </button>
      </div>
    </div>
    
    <!-- 상세보기 힌트 -->
    <div class="absolute top-4 right-4 bg-traditional-beige text-traditional-brown px-2 py-1 rounded-full text-xs opacity-70 hover:opacity-100 transition-opacity border border-traditional-brown">
      클릭해서 상세보기
    </div>
  </div>
</div>