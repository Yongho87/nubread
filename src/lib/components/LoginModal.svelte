<script lang="ts">
  import { login } from '$lib/stores/auth';
  import SignupModal from './SignupModal.svelte';

  let { showModal = $bindable(false), onLoginSuccess = () => {} } = $props();
  
  // Login form state
  let loginData = $state({
    email: '',
    password: ''
  });
  
  let isLoading = $state(false);
  let errorMessage = $state('');
  let showSignupModal = $state(false);
  
  // Close modal function
  function closeModal() {
    showModal = false;
    resetForm();
  }

  // Reset form
  function resetForm() {
    loginData.email = '';
    loginData.password = '';
    errorMessage = '';
  }
  
  // Handle login
  async function handleLogin() {
    errorMessage = '';

    if (!loginData.email.trim() || !loginData.password) {
      errorMessage = '이메일과 비밀번호를 입력해주세요.';
      return;
    }
    
    isLoading = true;
    
    try {
      const result = await login(loginData.email, loginData.password);
      
      if (result.success) {
        onLoginSuccess();
        closeModal();
        alert(result.message);
      } else {
        errorMessage = result.message;
      }
    } catch (error) {
      console.error('로그인 오류:', error);
      errorMessage = '로그인 중 오류가 발생했습니다.';
    } finally {
      isLoading = false;
    }
  }
  
  // Handle social login
  function handleKakaoLogin() {
    alert('카카오 로그인 기능은 준비중입니다.');
  }

  // Show signup modal
  function showSignup() {
    showModal = false;
    showSignupModal = true;
  }

  // Handle signup success - show login again
  function handleSignupSuccess() {
    showSignupModal = false;
    showModal = true;
  }
  
  // Close modal when clicking outside
  function handleBackdropClick(event: MouseEvent) {
    if (event.target === event.currentTarget) {
      closeModal();
    }
  }
</script>

{#if showModal}
  <!-- Modal backdrop -->
  <div 
    class="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50 p-4"
    onclick={handleBackdropClick}
    onkeydown={(e) => e.key === 'Escape' && closeModal()}
    role="dialog"
    aria-modal="true"
    aria-labelledby="login-modal-title"
    tabindex="-1"
  >
    <!-- Modal content -->
    <div 
      class="bg-white rounded-lg p-8 w-full max-w-md transform transition-all duration-300 scale-100"
      role="document"
    >
      <!-- Modal header -->
      <div class="flex justify-between items-center mb-6">
        <h2 id="login-modal-title" class="text-2xl font-bold text-amber-900">로그인</h2>
        <button 
          onclick={closeModal}
          class="text-gray-400 hover:text-gray-600 text-2xl"
          aria-label="닫기"
        >
          ✕
        </button>
      </div>
      
      <!-- Error message -->
      {#if errorMessage}
        <div class="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
          <p class="text-red-600 text-sm">{errorMessage}</p>
        </div>
      {/if}
      
      <!-- Login form -->
      <form onsubmit={(e) => { e.preventDefault(); handleLogin(); }}>
        <div class="space-y-4 mb-6">
          <!-- Email input -->
          <div>
            <label for="email" class="block text-sm font-medium text-gray-700 mb-1">
              이메일
            </label>
            <input
              id="email"
              type="email"
              bind:value={loginData.email}
              placeholder="이메일을 입력하세요"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              required
            />
          </div>
          
          <!-- Password input -->
          <div>
            <label for="password" class="block text-sm font-medium text-gray-700 mb-1">
              비밀번호
            </label>
            <input
              id="password"
              type="password"
              bind:value={loginData.password}
              placeholder="비밀번호를 입력하세요"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              required
            />
          </div>
        </div>
        
        <!-- Login button -->
        <button 
          type="submit"
          disabled={isLoading}
          class="w-full btn-primary mb-4 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {#if isLoading}
            <span class="flex items-center justify-center">
              <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              로그인 중...
            </span>
          {:else}
            로그인
          {/if}
        </button>
        
        <!-- Divider -->
        <div class="relative my-6">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t border-gray-300"></div>
          </div>
          <div class="relative flex justify-center text-sm">
            <span class="px-2 bg-white text-gray-500">또는</span>
          </div>
        </div>
        
        <!-- Kakao login button -->
        <button 
          type="button"
          onclick={handleKakaoLogin}
          class="w-full bg-yellow-300 hover:bg-yellow-400 text-amber-800 font-medium py-2 px-4 rounded-md transition-colors duration-200 flex items-center justify-center space-x-2 mb-4 border border-yellow-400"
        >
          <span class="text-lg">💬</span>
          <span>카카오로 로그인</span>
        </button>
        
        <!-- Additional links -->
        <div class="text-center space-y-2">
          <p class="text-sm text-gray-600">
            계정이 없으신가요? 
            <button 
              type="button" 
              class="text-amber-600 hover:text-amber-700 font-medium"
              onclick={showSignup}
            >
              회원가입
            </button>
          </p>
          <p class="text-sm">
            <button 
              type="button" 
              class="text-gray-500 hover:text-gray-700"
              onclick={() => alert('비밀번호 재설정 페이지는 준비중입니다.')}
            >
              비밀번호를 잊으셨나요?
            </button>
          </p>
        </div>
      </form>
    </div>
  </div>
{/if}

<!-- Signup Modal -->
<SignupModal bind:showModal={showSignupModal} onSignupSuccess={handleSignupSuccess} />

<style>
  /* Custom animations */
  .animate-spin {
    animation: spin 1s linear infinite;
  }
  
  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
</style>