<script lang="ts">
  import { register } from '$lib/stores/auth';

  let { showModal = $bindable(false), onSignupSuccess = () => {} } = $props();
  
  // Form state
  let signupData = $state({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  
  let isLoading = $state(false);
  let errorMessage = $state('');

  // Close modal function
  function closeModal() {
    showModal = false;
    resetForm();
  }

  // Reset form
  function resetForm() {
    signupData = {
      name: '',
      email: '',
      password: '',
      confirmPassword: ''
    };
    errorMessage = '';
  }

  // Handle signup
  async function handleSignup() {
    errorMessage = '';

    // 클라이언트 측 유효성 검사
    if (!signupData.name.trim() || signupData.name.trim().length < 2) {
      errorMessage = '이름은 2자 이상 입력해주세요.';
      return;
    }

    if (!signupData.email.trim() || !signupData.email.includes('@')) {
      errorMessage = '올바른 이메일 주소를 입력해주세요.';
      return;
    }

    if (!signupData.password || signupData.password.length < 6) {
      errorMessage = '비밀번호는 6자 이상이어야 합니다.';
      return;
    }

    if (signupData.password !== signupData.confirmPassword) {
      errorMessage = '비밀번호가 일치하지 않습니다.';
      return;
    }

    isLoading = true;

    try {
      const result = await register(signupData.email, signupData.password, signupData.name);
      
      if (result.success) {
        alert(result.message + ' 이제 로그인해주세요.');
        onSignupSuccess();
        closeModal();
      } else {
        errorMessage = result.message;
      }
    } catch (error) {
      console.error('회원가입 오류:', error);
      errorMessage = '회원가입 중 오류가 발생했습니다.';
    } finally {
      isLoading = false;
    }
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
    aria-labelledby="signup-modal-title"
    tabindex="-1"
  >
    <!-- Modal content -->
    <div 
      class="bg-white rounded-lg p-8 w-full max-w-md transform transition-all duration-300 scale-100 max-h-[90vh] overflow-y-auto"
      role="document"
    >
      <!-- Modal header -->
      <div class="flex justify-between items-center mb-6">
        <h2 id="signup-modal-title" class="text-2xl font-bold text-amber-900">회원가입</h2>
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
      
      <!-- Signup form -->
      <form onsubmit={(e) => { e.preventDefault(); handleSignup(); }}>
        <div class="space-y-4 mb-6">
          <!-- Name input -->
          <div>
            <label for="name" class="block text-sm font-medium text-gray-700 mb-1">
              이름 <span class="text-red-500">*</span>
            </label>
            <input
              id="name"
              type="text"
              bind:value={signupData.name}
              placeholder="이름을 입력하세요"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              required
            />
          </div>
          
          <!-- Email input -->
          <div>
            <label for="signup-email" class="block text-sm font-medium text-gray-700 mb-1">
              이메일 <span class="text-red-500">*</span>
            </label>
            <input
              id="signup-email"
              type="email"
              bind:value={signupData.email}
              placeholder="이메일을 입력하세요"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              required
            />
          </div>
          
          <!-- Password input -->
          <div>
            <label for="signup-password" class="block text-sm font-medium text-gray-700 mb-1">
              비밀번호 <span class="text-red-500">*</span>
            </label>
            <input
              id="signup-password"
              type="password"
              bind:value={signupData.password}
              placeholder="비밀번호를 입력하세요 (6자 이상)"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              required
              minlength="6"
            />
          </div>
          
          <!-- Confirm Password input -->
          <div>
            <label for="confirm-password" class="block text-sm font-medium text-gray-700 mb-1">
              비밀번호 확인 <span class="text-red-500">*</span>
            </label>
            <input
              id="confirm-password"
              type="password"
              bind:value={signupData.confirmPassword}
              placeholder="비밀번호를 다시 입력하세요"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              required
            />
          </div>
        </div>
        
        <!-- Signup button -->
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
              회원가입 중...
            </span>
          {:else}
            회원가입
          {/if}
        </button>
        
        <!-- Login link -->
        <div class="text-center">
          <p class="text-sm text-gray-600">
            이미 계정이 있으신가요? 
            <button 
              type="button" 
              class="text-amber-600 hover:text-amber-700 font-medium"
              onclick={closeModal}
            >
              로그인하기
            </button>
          </p>
        </div>
      </form>
    </div>
  </div>
{/if}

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