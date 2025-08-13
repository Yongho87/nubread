<script lang="ts">
  import Logo from './Logo.svelte';
  import { onMount } from 'svelte';
  
  let { title, subtitle, ctaText = "제품 보러가기", ctaAction } = $props();
  
  // 배경 이미지 배열 (이모지 대신 실제 배경으로 사용)
  const backgrounds = [
    {
      emoji: '👨‍🍳',
      name: '빵굽는 모습',
      gradient: 'from-amber-100 via-yellow-50 to-orange-100',
      description: '정성스럽게 빵을 굽고 있는 모습'
    },
    {
      emoji: '🍞',
      name: '갓 구운 빵',
      gradient: 'from-yellow-100 via-amber-50 to-yellow-100',
      description: '따뜻하고 맛있는 갓 구운 빵들'
    },
    {
      emoji: '🐄',
      name: '신선한 우유',
      gradient: 'from-blue-50 via-white to-blue-100',
      description: '신선한 우유와 자연의 정취'
    }
  ];
  
  let currentBackgroundIndex = $state(0);
  let fadeClass = $state('opacity-100');
  
  onMount(() => {
    const interval = setInterval(() => {
      // 페이드 아웃
      fadeClass = 'opacity-0';
      
      setTimeout(() => {
        // 배경 변경
        currentBackgroundIndex = (currentBackgroundIndex + 1) % backgrounds.length;
        // 페이드 인
        fadeClass = 'opacity-100';
      }, 500); // 0.5초 페이드 아웃 후 변경
      
    }, 5000); // 5초마다 변경
    
    return () => clearInterval(interval);
  });
  
  const currentBackground = $derived(backgrounds[currentBackgroundIndex]);
</script>

<section id="home" class="py-20 relative min-h-screen flex items-center overflow-hidden">
  <!-- Dynamic Background -->
  <div class="absolute inset-0 z-0 bg-gradient-to-br {currentBackground.gradient} hero-background-transition {fadeClass}">
    <!-- Background Emoji -->
    <div class="absolute inset-0 flex items-center justify-center opacity-5">
      <div class="text-[40rem] leading-none select-none pointer-events-none transform rotate-12 transition-all duration-1000">
        {currentBackground.emoji}
      </div>
    </div>
    
    <!-- Multiple floating emojis for atmosphere -->
    <div class="absolute inset-0 overflow-hidden">
      {#each Array(6) as _, i}
        <div 
          class="absolute text-6xl opacity-10 floating-emoji pointer-events-none"
          style="
            top: {Math.random() * 80 + 10}%; 
            left: {Math.random() * 80 + 10}%;
            animation-delay: {i * 0.8}s;
          "
        >
          {currentBackground.emoji}
        </div>
      {/each}
    </div>
    
    <!-- Subtle pattern overlay -->
    <div class="absolute inset-0 opacity-5" style="background-image: url(&quot;data:image/svg+xml,<svg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'><g fill='%23654321' fill-rule='evenodd'><path d='M30 30c11.046 0 20-8.954 20-20S41.046-10 30-10s-20 8.954-20 20 8.954 20 20 20zm0-38c9.941 0 18 8.059 18 18s-8.059 18-18 18-18-8.059-18-18 8.059-18 18-18z'/></g></svg>&quot;); background-size: 60px 60px;"></div>
  </div>
  
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
    <div class="text-center">
      <div class="mb-8 flex justify-center">
        <div class="transform hover:scale-110 transition-transform duration-300">
          <Logo size="lg" class="filter drop-shadow-2xl" />
        </div>
      </div>
      
      
      <h1 class="text-5xl md:text-6xl font-bold text-traditional-darkbrown mb-6 font-serif drop-shadow-sm">
        {title}
      </h1>
      <p class="text-xl md:text-2xl text-traditional-brown mb-8 font-medium leading-relaxed drop-shadow-sm">
        {@html subtitle}
      </p>
      {#if ctaAction}
        <button 
          class="bg-traditional-brown hover:bg-traditional-darkbrown text-traditional-cream font-bold py-4 px-10 rounded-lg text-lg transition duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 border-2 border-traditional-darkbrown backdrop-blur-smooth"
          onclick={ctaAction}
        >
          {ctaText}
        </button>
      {/if}
      
      <!-- Background change indicators -->
      <div class="mt-8 flex justify-center space-x-2">
        {#each backgrounds as bg, index}
          <button 
            class="w-3 h-3 rounded-full transition-all duration-300 {index === currentBackgroundIndex ? 'bg-traditional-darkbrown scale-125' : 'bg-white bg-opacity-50 hover:bg-opacity-80'}"
            onclick={() => {
              fadeClass = 'opacity-0';
              setTimeout(() => {
                currentBackgroundIndex = index;
                fadeClass = 'opacity-100';
              }, 250);
            }}
            aria-label="배경 {index + 1}번으로 변경"
          ></button>
        {/each}
      </div>
    </div>
  </div>
</section>