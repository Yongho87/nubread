<script lang="ts">
  interface Props {
    size?: 'sm' | 'md' | 'lg';
    showText?: boolean;
    class?: string;
  }
  
  let { size = 'md', showText = true, class: className = '' } = $props();
  
  // Size configurations
  const sizes = {
    sm: { logo: 32, text: 'text-lg' },
    md: { logo: 40, text: 'text-2xl' },
    lg: { logo: 56, text: 'text-4xl' }
  };
  
  const config = sizes[size as keyof typeof sizes];
</script>

<div class="flex items-center space-x-2 {className}">
  <!-- 누맹빵 로고 SVG -->
  <svg 
    width="{config.logo}" 
    height="{config.logo}" 
    viewBox="0 0 100 100" 
    class="flex-shrink-0"
    aria-label="누맹빵 로고"
  >
    <!-- 배경 원형 -->
    <circle 
      cx="50" 
      cy="50" 
      r="48" 
      fill="url(#warmGradient)" 
      stroke="#654321" 
      stroke-width="2"
    />
    
    <!-- 빵 모양 -->
    <ellipse 
      cx="50" 
      cy="55" 
      rx="30" 
      ry="20" 
      fill="#D2691E"
      opacity="0.9"
    />
    
    <!-- 빵 윗부분 (더 밝은 색) -->
    <ellipse 
      cx="50" 
      cy="50" 
      rx="28" 
      ry="18" 
      fill="#DAA520"
    />
    
    <!-- 빵 하이라이트 -->
    <ellipse 
      cx="48" 
      cy="47" 
      rx="20" 
      ry="12" 
      fill="#F7E7CE" 
      opacity="0.8"
    />
    
    <!-- 빵 위 작은 하이라이트들 -->
    <circle cx="45" cy="45" r="3" fill="#F5F5DC" opacity="0.9"/>
    <circle cx="55" cy="48" r="2" fill="#F5F5DC" opacity="0.7"/>
    <circle cx="50" cy="42" r="2.5" fill="#F5F5DC" opacity="0.8"/>
    
    <!-- 따뜻한 김 (증기) -->
    <g opacity="0.6">
      <path 
        d="M42 35 Q44 30 42 25 Q40 30 42 35" 
        fill="none" 
        stroke="#DAA520" 
        stroke-width="2" 
        stroke-linecap="round"
      >
        <animate 
          attributeName="opacity" 
          values="0.3;0.8;0.3" 
          dur="2s" 
          repeatCount="indefinite"
        />
      </path>
      <path 
        d="M50 33 Q52 28 50 23 Q48 28 50 33" 
        fill="none" 
        stroke="#DAA520" 
        stroke-width="2" 
        stroke-linecap="round"
      >
        <animate 
          attributeName="opacity" 
          values="0.8;0.3;0.8" 
          dur="2.5s" 
          repeatCount="indefinite"
        />
      </path>
      <path 
        d="M58 35 Q60 30 58 25 Q56 30 58 35" 
        fill="none" 
        stroke="#DAA520" 
        stroke-width="2" 
        stroke-linecap="round"
      >
        <animate 
          attributeName="opacity" 
          values="0.4;0.9;0.4" 
          dur="3s" 
          repeatCount="indefinite"
        />
      </path>
    </g>
    
    <!-- 하트 모양 (사랑과 정성 표현) -->
    <g transform="translate(72, 25)">
      <path 
        d="M8 6C8 3.79 6.21 2 4 2S0 3.79 0 6c0 1.5 1.5 4 4 6 2.5-2 4-4.5 4-6z" 
        fill="#dc2626" 
        opacity="0.8"
      >
        <animateTransform
          attributeName="transform"
          attributeType="XML"
          type="scale"
          values="1;1.2;1"
          dur="3s"
          repeatCount="indefinite"
        />
      </path>
    </g>
    
    <!-- 그라데이션 정의 -->
    <defs>
      <radialGradient id="warmGradient" cx="0.3" cy="0.3">
        <stop offset="0%" stop-color="#F5F5DC"/>
        <stop offset="100%" stop-color="#D2691E"/>
      </radialGradient>
    </defs>
  </svg>
  
  {#if showText}
    <span class="font-bold text-traditional-darkbrown {config.text} tracking-tight font-serif">
      누맹빵
    </span>
  {/if}
</div>