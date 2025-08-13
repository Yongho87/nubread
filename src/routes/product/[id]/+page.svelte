<script lang="ts">
  import { page } from '$app/stores';
  import { goto } from '$app/navigation';
  import { onMount } from 'svelte';
  import { 
    addToCart as addToCartStore, 
    orderFromCart,
    toastMessage,
    showToast,
    toastType,
    initializeCart,
    type Product
  } from '$lib/stores/cart';
  import { user, isAuthenticated } from '$lib/stores/auth';
  import ReviewSection from '$lib/components/ReviewSection.svelte';
  
  // 제품 데이터 - 실제로는 API에서 가져와야 하지만 여기서는 하드코딩
  const products = [
    {
      id: 1,
      name: "크루아상",
      price: 3500,
      image: "🥐",
      description: "버터향이 풍부한 프랑스식 크루아상",
      detailDescription: "진짜 프랑스 버터를 사용하여 층층이 쌓아 올린 정통 크루아상입니다. 바삭한 겉면과 부드러운 속살의 대비가 일품입니다.",
      ingredients: ["고급 밀가루", "프랑스산 버터", "신선한 계란", "천연 효모", "바닷소금"],
      nutritionInfo: {
        calories: "320kcal",
        protein: "8g",
        fat: "18g",
        carbohydrate: "32g"
      }
    },
    {
      id: 2,
      name: "바게트",
      price: 4000,
      image: "🥖",
      description: "겉은 바삭하고 속은 부드러운 전통 바게트",
      detailDescription: "전통적인 프랑스 제빵법으로 만든 정통 바게트입니다. 오랜 발효시간을 거쳐 깊은 맛과 향을 자랑합니다.",
      ingredients: ["1등급 밀가루", "천연 효모", "바닷소금", "정제수"],
      nutritionInfo: {
        calories: "280kcal",
        protein: "9g",
        fat: "2g",
        carbohydrate: "58g"
      }
    },
    {
      id: 3,
      name: "식빵",
      price: 5000,
      image: "🍞",
      description: "매일 아침을 달콤하게 만들어주는 부드러운 식빵",
      detailDescription: "부드럽고 촉촉한 식감으로 아이들도 좋아하는 우유 식빵입니다. 토스트로 구워도 맛있습니다.",
      ingredients: ["고급 밀가루", "신선한 우유", "버터", "설탕", "계란", "천연 효모"],
      nutritionInfo: {
        calories: "260kcal",
        protein: "8g",
        fat: "4g",
        carbohydrate: "48g"
      }
    },
    {
      id: 4,
      name: "도넛",
      price: 2500,
      image: "🍩",
      description: "달콤한 글레이즈가 올라간 수제 도넛",
      detailDescription: "바삭하면서도 촉촉한 도넛에 달콤한 글레이즈를 코팅했습니다. 커피와 완벽한 조화를 이룹니다.",
      ingredients: ["밀가루", "설탕", "계란", "버터", "베이킹파우더", "바닐라 에센스"],
      nutritionInfo: {
        calories: "350kcal",
        protein: "5g",
        fat: "15g",
        carbohydrate: "50g"
      }
    },
    {
      id: 5,
      name: "머핀",
      price: 3000,
      image: "🧁",
      description: "블루베리가 가득한 촉촉한 머핀",
      detailDescription: "신선한 블루베리가 듬뿍 들어간 촉촉한 머핀입니다. 건강한 재료만을 사용하여 만들었습니다.",
      ingredients: ["밀가루", "신선한 블루베리", "설탕", "계란", "버터", "베이킹소다"],
      nutritionInfo: {
        calories: "290kcal",
        protein: "6g",
        fat: "12g",
        carbohydrate: "42g"
      }
    },
    {
      id: 6,
      name: "프레첼",
      price: 2800,
      image: "🥨",
      description: "짭짤한 소금이 올라간 독일식 프레첼",
      detailDescription: "전통 독일식 제빵법으로 만든 쫄깃한 프레첼입니다. 겉에 뿌린 거친 소금이 포인트입니다.",
      ingredients: ["고급 밀가루", "천연 효모", "베이킹소다", "거친 바닷소금", "버터"],
      nutritionInfo: {
        calories: "240kcal",
        protein: "7g",
        fat: "3g",
        carbohydrate: "47g"
      }
    }
  ];
  
  // 현재 제품 ID 가져오기
  const productId = parseInt($page.params.id || '0');
  const product = products.find(p => p.id === productId);
  
  // 주문 수량 상태
  let quantity = $state(1);
  
  // 제품이 없으면 404 처리
  if (!product) {
    goto('/');
  }
  
  // 컴포넌트 마운트 시 장바구니 초기화
  onMount(() => {
    initializeCart();
  });
  
  function increaseQuantity() {
    if (quantity < 99) {
      quantity++;
    }
  }
  
  function decreaseQuantity() {
    if (quantity > 1) {
      quantity--;
    }
  }
  
  function addToCart() {
    if (product) {
      // 전역 장바구니 스토어에 추가
      addToCartStore(product as Product, quantity);
      
      // 1초 후 장바구니로 스크롤 (메인 페이지로 이동)
      setTimeout(() => {
        goto('/#cart');
      }, 1000);
    }
  }
  
  function orderNow() {
    if (!product) return;
    
    // 로그인 확인
    if (!$isAuthenticated) {
      toastMessage.set('주문하려면 로그인이 필요합니다.');
      toastType.set('error');
      showToast.set(true);
      setTimeout(() => showToast.set(false), 3000);
      return;
    }
    
    // 즉시 주문 기능 - 임시 카트 아이템 생성
    const tempCartItem = {
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: quantity,
      image: product.image
    };
    
    const orderSummary = `${tempCartItem.name} x${tempCartItem.quantity}`;
    const orderTotal = tempCartItem.price * tempCartItem.quantity;
    
    if (confirm(`주문을 진행하시겠습니까?\n\n주문 내역: ${orderSummary}\n총 금액: ${orderTotal.toLocaleString()}원`)) {
      // 주문 데이터 생성 (실제 프로젝트에서는 서버 API 호출)
      const newOrder = {
        id: `ORD-${Date.now()}`,
        orderDate: new Date(),
        items: [tempCartItem],
        totalPrice: orderTotal,
        status: '주문완료' as const,
        deliveryAddress: '서울시 강남구 테헤란로 123', // 실제로는 사용자 주소를 사용
        trackingNumber: `TK${Date.now()}`
      };
      
      // 사용자별 주문 내역에 추가
      if ($user) {
        const existingOrders = localStorage.getItem(`orders_${$user.id}`);
        const orders = existingOrders ? JSON.parse(existingOrders) : [];
        orders.unshift(newOrder); // 최신 주문을 맨 앞에 추가
        localStorage.setItem(`orders_${$user.id}`, JSON.stringify(orders));
      }
      
      // 성공 메시지 표시
      toastMessage.set('주문이 완료되었습니다! 마이페이지에서 주문 내역을 확인하세요.');
      toastType.set('success');
      showToast.set(true);
      
      setTimeout(() => {
        showToast.set(false);
        // 마이페이지로 이동
        goto('/mypage');
      }, 2000);
    }
  }
  
  function goBack() {
    goto('/');
  }
</script>

<svelte:head>
  <title>{product?.name} - 누맹빵</title>
  <meta name="description" content="{product?.detailDescription}">
</svelte:head>

{#if product}
<div class="min-h-screen bg-amber-50">
  <!-- 헤더 -->
  <header class="bg-white shadow-sm">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      <div class="flex items-center justify-between">
        <button 
          onclick={goBack}
          class="flex items-center text-amber-800 hover:text-amber-900 transition-colors"
        >
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
          </svg>
          돌아가기
        </button>
        <h1 class="text-2xl font-bold text-amber-900">누맹빵</h1>
        <div class="w-20"></div> <!-- 공간 확보용 -->
      </div>
    </div>
  </header>
  
  <!-- 상품 상세 내용 -->
  <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
      <!-- 상품 이미지 -->
      <div class="flex justify-center lg:justify-end">
        <div class="bg-white rounded-2xl shadow-xl p-12 w-full max-w-md">
          <div class="text-center">
            <div class="text-9xl mb-6 transition-transform duration-300 hover:scale-110">
              {product.image}
            </div>
            <h2 class="text-3xl font-bold text-amber-900 mb-2">{product.name}</h2>
            <p class="text-xl text-amber-700">{product.description}</p>
          </div>
        </div>
      </div>
      
      <!-- 상품 정보 -->
      <div class="space-y-8">
        <!-- 가격 -->
        <div class="bg-white rounded-lg shadow-md p-6">
          <div class="text-4xl font-bold text-amber-900 mb-2">
            {product.price.toLocaleString()}원
          </div>
          <p class="text-gray-600">개당 가격</p>
        </div>
        
        <!-- 상세 설명 -->
        <div class="bg-white rounded-lg shadow-md p-6">
          <h3 class="text-xl font-semibold text-amber-800 mb-4">상품 설명</h3>
          <p class="text-gray-700 leading-relaxed mb-6">{product.detailDescription}</p>
          
          <h4 class="text-lg font-medium text-amber-800 mb-3">주요 재료</h4>
          <div class="flex flex-wrap gap-2 mb-6">
            {#each product.ingredients as ingredient}
              <span class="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm">
                {ingredient}
              </span>
            {/each}
          </div>
          
          <h4 class="text-lg font-medium text-amber-800 mb-3">영양 정보 (100g 당)</h4>
          <div class="grid grid-cols-2 gap-4">
            <div class="bg-amber-50 p-3 rounded">
              <div class="text-sm text-gray-600">칼로리</div>
              <div class="font-semibold text-amber-900">{product.nutritionInfo.calories}</div>
            </div>
            <div class="bg-amber-50 p-3 rounded">
              <div class="text-sm text-gray-600">단백질</div>
              <div class="font-semibold text-amber-900">{product.nutritionInfo.protein}</div>
            </div>
            <div class="bg-amber-50 p-3 rounded">
              <div class="text-sm text-gray-600">지방</div>
              <div class="font-semibold text-amber-900">{product.nutritionInfo.fat}</div>
            </div>
            <div class="bg-amber-50 p-3 rounded">
              <div class="text-sm text-gray-600">탄수화물</div>
              <div class="font-semibold text-amber-900">{product.nutritionInfo.carbohydrate}</div>
            </div>
          </div>
        </div>
        
        <!-- 주문 옵션 -->
        <div class="bg-white rounded-lg shadow-md p-6">
          <h3 class="text-xl font-semibold text-amber-800 mb-6">주문하기</h3>
          
          <!-- 수량 선택 -->
          <div class="mb-6">
            <label for="quantity" class="block text-sm font-medium text-gray-700 mb-3">수량</label>
            <div class="flex items-center space-x-4">
              <button 
                onclick={decreaseQuantity}
                class="w-10 h-10 rounded-full bg-amber-200 hover:bg-amber-300 flex items-center justify-center transition-colors"
                disabled={quantity <= 1}
                aria-label="수량 감소"
              >
                <svg class="w-5 h-5 text-amber-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"></path>
                </svg>
              </button>
              
              <div class="w-20 text-center">
                <input 
                  id="quantity"
                  type="number" 
                  bind:value={quantity}
                  min="1" 
                  max="99"
                  class="w-full text-center text-xl font-semibold border-2 border-amber-200 rounded-md py-2 focus:border-amber-400 focus:outline-none"
                >
              </div>
              
              <button 
                onclick={increaseQuantity}
                class="w-10 h-10 rounded-full bg-amber-200 hover:bg-amber-300 flex items-center justify-center transition-colors"
                disabled={quantity >= 99}
                aria-label="수량 증가"
              >
                <svg class="w-5 h-5 text-amber-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
                </svg>
              </button>
            </div>
          </div>
          
          <!-- 총 가격 -->
          <div class="mb-6 p-4 bg-amber-50 rounded-lg">
            <div class="flex justify-between items-center">
              <span class="text-lg text-gray-700">총 가격</span>
              <span class="text-2xl font-bold text-amber-900">
                {(product.price * quantity).toLocaleString()}원
              </span>
            </div>
          </div>
          
          <!-- 주문 버튼들 -->
          <div class="space-y-4">
            <button 
              onclick={addToCart}
              class="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-4 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 2.5M7 13l2.5 2.5"></path>
              </svg>
              <span>장바구니에 담기</span>
            </button>
            
            <button 
              onclick={orderNow}
              class="w-full bg-amber-800 hover:bg-amber-900 text-white font-semibold py-4 px-6 rounded-lg transition-colors"
            >
              바로 주문하기
            </button>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 리뷰 섹션 -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <ReviewSection productId={product.id} productName={product.name} />
    </div>
  </main>
</div>

<!-- 토스트 메시지 -->
{#if $showToast}
  <div class="fixed bottom-4 right-4 z-50 transform transition-all duration-300 ease-in-out">
    <div class="{$toastType === 'success' ? 'bg-green-500' : 'bg-red-500'} text-white px-6 py-3 rounded-lg shadow-lg flex items-center space-x-2">
      <span class="text-xl">{$toastType === 'success' ? '✅' : '❌'}</span>
      <span class="font-medium">{$toastMessage}</span>
    </div>
  </div>
{/if}
{:else}
  <div class="min-h-screen flex items-center justify-center bg-amber-50">
    <div class="text-center">
      <div class="text-6xl mb-4">😞</div>
      <h2 class="text-2xl font-bold text-gray-800 mb-4">상품을 찾을 수 없습니다</h2>
      <button onclick={goBack} class="btn-primary">홈으로 돌아가기</button>
    </div>
  </div>
{/if}