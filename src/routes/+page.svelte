<script lang="ts">
  import Hero from '$lib/components/Hero.svelte';
  import Section from '$lib/components/Section.svelte';
  import ProductCard from '$lib/components/ProductCard.svelte';
  import CartItem from '$lib/components/CartItem.svelte';
  import { user, isAuthenticated } from '$lib/stores/auth';
  import { onMount } from 'svelte';
  import {
    cart,
    addToCart as addToCartStore,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    toastMessage,
    showToast,
    toastType,
    initializeCart,
    getCartItemCount,
    getCartTotalPrice,
    type Product
  } from '$lib/stores/cart';

  // Derived state for reactive calculations
  $: cartLength = $cart.length;
  $: totalItems = $cart.reduce((sum, item) => sum + item.quantity, 0);
  $: totalPrice = $cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  // Sample product data
  const products = [
    {
      id: 1,
      name: "크루아상",
      price: 3500,
      image: "🥐",
      description: "버터향이 풍부한 프랑스식 크루아상"
    },
    {
      id: 2,
      name: "바게트",
      price: 4000,
      image: "🥖",
      description: "겉은 바삭하고 속은 부드러운 전통 바게트"
    },
    {
      id: 3,
      name: "식빵",
      price: 5000,
      image: "🍞",
      description: "매일 아침을 달콤하게 만들어주는 부드러운 식빵"
    },
    {
      id: 4,
      name: "도넛",
      price: 2500,
      image: "🍩",
      description: "달콤한 글레이즈가 올라간 수제 도넛"
    },
    {
      id: 5,
      name: "머핀",
      price: 3000,
      image: "🧁",
      description: "블루베리가 가득한 촉촉한 머핀"
    },
    {
      id: 6,
      name: "프레첼",
      price: 2800,
      image: "🥨",
      description: "짭짤한 소금이 올라간 독일식 프레첼"
    }
  ];

  // 전역 스토어 사용하는 장바구니 추가 함수
  function addToCart(product: typeof products[0]) {
    addToCartStore(product as Product);
    
    // 성공시에만 장바구니로 스크롤
    setTimeout(() => {
      document.getElementById('cart')?.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
      });
    }, 1000);
  }
  
  // 컴포넌트 마운트 시 장바구니 초기화
  onMount(() => {
    initializeCart();
  });

  // 전역 스토어 함수들 사용
  function removeFromCartHandler(productId: number) {
    removeFromCart(productId);
  }

  function updateQuantityHandler(productId: number, newQuantity: number) {
    updateCartQuantity(productId, newQuantity);
  }


  // Smooth scroll to products
  function scrollToProducts() {
    document.getElementById('products')?.scrollIntoView({behavior: 'smooth'});
  }
  
  // Handle order button click
  function handleOrder() {
    if ($cart.length === 0) {
      toastMessage.set('장바구니에 상품을 담아주세요!');
      toastType.set('error');
      showToast.set(true);
      setTimeout(() => showToast.set(false), 3000);
      return;
    }
    
    if (!$isAuthenticated) {
      toastMessage.set('주문하려면 로그인이 필요합니다.');
      toastType.set('error');
      showToast.set(true);
      setTimeout(() => showToast.set(false), 3000);
      return;
    }
    
    // 주문 처리 로직
    const orderSummary = $cart.map(item => `${item.name} x${item.quantity}`).join(', ');
    const orderTotal = totalPrice.toLocaleString();
    
    if (confirm(`주문을 진행하시겠습니까?\n\n주문 내역: ${orderSummary}\n총 금액: ${orderTotal}원`)) {
      // 주문 데이터 생성
      const newOrder = {
        id: `ORD-${Date.now()}`,
        orderDate: new Date(),
        items: [...$cart],
        totalPrice: totalPrice,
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
      
      // 주문 완료 처리
      toastMessage.set('주문이 완료되었습니다! 마이페이지에서 주문 내역을 확인하세요.');
      toastType.set('success');
      showToast.set(true);
      
      // 장바구니 비우기
      clearCart();
      
      setTimeout(() => showToast.set(false), 5000);
    }
  }
</script>

<svelte:head>
  <title>누맹빵 - 수제 빵집</title>
  <meta name="description" content="다양한 종류의 수제 빵을 온라인으로 판매하는 포근한 분위기의 빵집">
</svelte:head>

<Hero 
  title="누맹빵"
  subtitle="정성스럽게 만든 수제 빵으로<br>여러분의 하루를 달콤하게 시작하세요"
  ctaAction={scrollToProducts}
/>

<!-- About Section -->
<section id="about" class="py-20 bg-white">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="text-center mb-16">
      <h2 class="text-4xl font-bold text-traditional-darkbrown mb-6 font-serif">누맹빵 이야기</h2>
      <div class="text-6xl mb-8">👨‍🍳</div>
    </div>
    
    <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      <div>
        <h3 class="text-2xl font-semibold text-traditional-brown mb-4 font-serif">정성스런 수제 빵</h3>
        <p class="text-traditional-darkbrown mb-6 leading-relaxed">
          매일 새벽부터 신선한 재료로 직접 반죽하고 구워내는 우리의 빵은 
          단순히 배를 채우는 음식이 아닙니다. 
          하나하나 정성을 담아 만들어 여러분께 전하는 마음입니다.
        </p>
        
        <h3 class="text-2xl font-semibold text-traditional-brown mb-4 font-serif">엄선된 재료</h3>
        <p class="text-traditional-darkbrown mb-6 leading-relaxed">
          최고급 밀가루와 신선한 버터, 그리고 자연 발효 효모를 사용하여 
          깊은 맛과 향을 자랑하는 빵을 만들어냅니다.
        </p>
      </div>
      
      <div class="text-center">
        <div class="bg-traditional-beige p-8 rounded-lg border border-traditional-brown">
          <div class="text-8xl mb-4">🥖</div>
          <h4 class="text-xl font-semibold text-traditional-brown mb-2 font-serif">매일 신선하게</h4>
          <p class="text-traditional-darkbrown">
            오전 6시부터 갓 구워낸<br>
            따뜻하고 신선한 빵들을<br>
            만나보세요
          </p>
        </div>
      </div>
    </div>
  </div>
</section>

<Section 
  id="products" 
  title="인기 제품" 
  subtitle="매일 정성스럽게 만든 우리의 자랑스러운 빵들"
  bgClass="bg-traditional-beige"
>
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
    {#each products as product}
      <ProductCard {product} onAddToCart={addToCart} />
    {/each}
  </div>
</Section>

<Section 
  id="cart" 
  title={`장바구니 ${totalItems > 0 ? `(${totalItems})` : ''}`}
  emoji="🛒"
>
  {#if cartLength === 0}
    <div class="text-center py-12">
      <div class="text-6xl mb-4">🍞</div>
      <p class="text-xl text-traditional-darkbrown mb-4">장바구니가 비어있습니다</p>
      <p class="text-traditional-brown">맛있는 빵을 담아보세요!</p>
    </div>
  {:else}
    <div class="max-w-4xl mx-auto">
      <div class="bg-traditional-beige rounded-lg p-6 border border-traditional-brown">
        <div class="space-y-4 mb-6">
          {#each $cart as item (item.id)}
            <CartItem 
              {item} 
              onUpdateQuantity={updateQuantityHandler}
              onRemove={removeFromCartHandler}
            />
          {/each}
        </div>
        
        <div class="border-t border-traditional-brown pt-6">
          <div class="flex justify-between items-center mb-6">
            <span class="text-xl font-semibold text-traditional-brown">
              총 {totalItems}개 상품
            </span>
            <span class="text-2xl font-bold text-traditional-darkbrown">
              총 {totalPrice.toLocaleString()}원
            </span>
          </div>
          
          <div class="flex space-x-4">
            <button 
              class="flex-1 btn-secondary"
              onclick={() => clearCart()}
            >
              장바구니 비우기
            </button>
            <button 
              class="flex-1 btn-primary"
              onclick={handleOrder}
            >
              주문하기
            </button>
          </div>
        </div>
      </div>
    </div>
  {/if}
</Section>

<section class="py-20 bg-gradient-to-r from-traditional-beige to-traditional-cream">
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
    <h2 class="text-4xl font-bold text-traditional-darkbrown mb-6 font-serif">방문해주세요</h2>
    <div class="text-4xl mb-6">🏪</div>
    
    <div class="bg-white rounded-lg p-8 shadow-lg border border-traditional-brown">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h3 class="text-xl font-semibold text-traditional-brown mb-4 font-serif">매장 정보</h3>
          <p class="text-traditional-darkbrown mb-2">📍 서울시 강남구 테헤란로 123</p>
          <p class="text-traditional-darkbrown mb-2">📞 02-1234-5678</p>
          <p class="text-traditional-darkbrown">📧 info@numaengbread.co.kr</p>
        </div>
        
        <div>
          <h3 class="text-xl font-semibold text-traditional-brown mb-4 font-serif">영업시간</h3>
          <p class="text-traditional-darkbrown mb-2">월-금: 오전 7시 - 오후 8시</p>
          <p class="text-traditional-darkbrown mb-2">토-일: 오전 8시 - 오후 7시</p>
          <p class="text-traditional-darkbrown">공휴일: 오전 9시 - 오후 6시</p>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Toast Message -->
{#if $showToast}
  <div class="fixed bottom-4 right-4 z-50 transform transition-all duration-300 ease-in-out">
    <div class="{$toastType === 'success' ? 'bg-green-500' : 'bg-red-500'} text-white px-6 py-3 rounded-lg shadow-lg flex items-center space-x-2">
      <span class="text-xl">{$toastType === 'success' ? '✅' : '❌'}</span>
      <span class="font-medium">{$toastMessage}</span>
    </div>
  </div>
{/if}
