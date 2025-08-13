<script lang="ts">
  import '../app.css';
  import Logo from '$lib/components/Logo.svelte';
  import LoginModal from '$lib/components/LoginModal.svelte';
  import { user, isAuthenticated, logout, initializeAuth } from '$lib/stores/auth';
  import { initializeCart } from '$lib/stores/cart';
  import { initializeReviews } from '$lib/stores/reviews';
  import { onMount } from 'svelte';
  
  let { children } = $props();
  let showLoginModal = $state(false);

  // Initialize auth, cart, and reviews on mount
  onMount(() => {
    initializeAuth();
    initializeCart();
    initializeReviews();
  });

  function handleLogout() {
    if (confirm('로그아웃 하시겠습니까?')) {
      logout();
      alert('로그아웃 되었습니다.');
    }
  }

  function handleLoginSuccess() {
    // 로그인 성공 후 추가 작업이 필요하면 여기에 구현
  }
</script>

<svelte:head>
  <title>누맹빵 - 수제 빵집</title>
  <meta name="description" content="다양한 종류의 수제 빵을 온라인으로 판매하는 포근한 분위기의 빵집">
</svelte:head>

<nav class="bg-traditional-cream shadow-lg sticky top-0 z-50 border-b-2 border-traditional-brown">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex justify-between items-center h-16">
      <div class="flex items-center">
        <a href="/" class="hover:scale-105 transition-transform duration-200">
          <Logo size="md" />
        </a>
      </div>
      <div class="hidden md:block">
        <div class="ml-10 flex items-baseline space-x-8">
          <a href="/" class="text-traditional-darkbrown hover:text-traditional-brown px-4 py-2 text-sm font-medium border-b-2 border-transparent hover:border-traditional-brown transition-all duration-200">홈</a>
          <a href="/#about" class="text-traditional-darkbrown hover:text-traditional-brown px-4 py-2 text-sm font-medium border-b-2 border-transparent hover:border-traditional-brown transition-all duration-200">소개</a>
          <a href="/#products" class="text-traditional-darkbrown hover:text-traditional-brown px-4 py-2 text-sm font-medium border-b-2 border-transparent hover:border-traditional-brown transition-all duration-200">제품</a>
          <a href="/#cart" class="text-traditional-darkbrown hover:text-traditional-brown px-4 py-2 text-sm font-medium border-b-2 border-transparent hover:border-traditional-brown transition-all duration-200">장바구니</a>
          {#if $isAuthenticated}
            <a href="/mypage" class="text-traditional-darkbrown hover:text-traditional-brown px-4 py-2 text-sm font-medium border-b-2 border-transparent hover:border-traditional-brown transition-all duration-200">마이페이지</a>
          {/if}
          
          <!-- User authentication buttons -->
          {#if $isAuthenticated && $user}
            <div class="flex items-center space-x-4">
              <span class="text-traditional-darkbrown text-sm">안녕하세요, {$user.name}님!</span>
              <button 
                onclick={handleLogout}
                class="text-traditional-darkbrown hover:text-traditional-brown px-4 py-2 text-sm font-medium border border-traditional-brown rounded-md hover:bg-traditional-brown hover:text-white transition-all duration-200"
              >
                로그아웃
              </button>
            </div>
          {:else}
            <button 
              onclick={() => showLoginModal = true}
              class="text-traditional-darkbrown hover:text-traditional-brown px-4 py-2 text-sm font-medium border border-traditional-brown rounded-md hover:bg-traditional-brown hover:text-white transition-all duration-200"
            >
              로그인
            </button>
          {/if}
        </div>
      </div>
      <!-- Mobile menu button and auth -->
      <div class="md:hidden flex items-center space-x-3">
        {#if $isAuthenticated && $user}
          <a href="/mypage" class="text-traditional-darkbrown hover:text-traditional-brown text-xs px-2 py-1 border border-traditional-brown rounded">
            마이페이지
          </a>
          <span class="text-traditional-darkbrown text-xs">{$user.name}님</span>
          <button 
            onclick={handleLogout}
            class="text-traditional-darkbrown hover:text-traditional-brown text-xs px-2 py-1 border border-traditional-brown rounded"
          >
            로그아웃
          </button>
        {:else}
          <button 
            onclick={() => showLoginModal = true}
            class="text-traditional-darkbrown hover:text-traditional-brown text-xs px-2 py-1 border border-traditional-brown rounded"
          >
            로그인
          </button>
        {/if}
        
        <button 
          class="text-traditional-darkbrown hover:text-traditional-brown focus:outline-none focus:ring-2 focus:ring-traditional-brown"
          aria-label="모바일 메뉴 열기"
        >
          <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </div>
  </div>
</nav>

<main class="min-h-screen bg-traditional-cream">
  {@render children()}
</main>

<footer class="bg-traditional-darkbrown text-traditional-cream border-t-2 border-traditional-brown">
  <div class="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div>
        <div class="mb-4">
          <Logo size="sm" class="mb-2" />
        </div>
        <p class="text-traditional-beige">정성스럽게 만든 수제 빵으로 여러분의 일상을 달콤하게 만들어드립니다.</p>
      </div>
      <div>
        <h3 class="text-lg font-semibold mb-4 text-traditional-cream">연락처</h3>
        <p class="text-traditional-beige">전화: 02-1234-5678</p>
        <p class="text-traditional-beige">이메일: info@numaengbread.co.kr</p>
        <p class="text-traditional-beige">주소: 서울시 강남구 테헤란로 123</p>
      </div>
      <div>
        <h3 class="text-lg font-semibold mb-4 text-traditional-cream">영업시간</h3>
        <p class="text-traditional-beige">월-금: 오전 7시 - 오후 8시</p>
        <p class="text-traditional-beige">토-일: 오전 8시 - 오후 7시</p>
        <p class="text-traditional-beige">공휴일: 오전 9시 - 오후 6시</p>
      </div>
    </div>
    <div class="mt-8 pt-8 border-t border-traditional-brown text-center">
      <p class="text-traditional-beige">&copy; 2024 누맹빵. All rights reserved.</p>
    </div>
  </div>
</footer>

<!-- Login Modal -->
<LoginModal bind:showModal={showLoginModal} onLoginSuccess={handleLoginSuccess} />