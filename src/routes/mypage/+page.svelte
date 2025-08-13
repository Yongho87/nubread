<script lang="ts">
  import { user, isAuthenticated } from '$lib/stores/auth';
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  
  // 주문 내역 인터페이스
  interface Order {
    id: string;
    orderDate: Date;
    items: {
      id: number;
      name: string;
      price: number;
      quantity: number;
      image: string;
    }[];
    totalPrice: number;
    status: '주문완료' | '배송준비중' | '배송중' | '배송완료' | '주문취소';
    deliveryAddress: string;
    trackingNumber?: string;
  }

  // 상태 관리
  let activeTab: 'info' | 'orders' | 'delivery' = $state('info');
  let orders = $state<Order[]>([]);
  let isLoading = $state(true);
  let editingInfo = $state(false);
  
  // 편집 가능한 사용자 정보
  let editableUser = $state({
    name: '',
    email: '',
    phone: '',
    address: '',
    birthDate: ''
  });

  // 페이지 접근 권한 확인
  onMount(() => {
    if (!$isAuthenticated) {
      alert('로그인이 필요한 페이지입니다.');
      goto('/');
      return;
    }
    
    loadUserData();
    loadOrderHistory();
    
    setTimeout(() => {
      isLoading = false;
      console.log('마이페이지 로딩 완료. 활성 탭:', activeTab);
      console.log('주문 데이터:', orders);
    }, 1000);
  });

  // 사용자 데이터 로드
  function loadUserData() {
    if ($user) {
      // 기본 정보에 추가 정보 로드 (localStorage에서)
      const savedUserInfo = localStorage.getItem(`user_info_${$user.id}`);
      if (savedUserInfo) {
        const userInfo = JSON.parse(savedUserInfo);
        editableUser = {
          name: $user.name,
          email: $user.email,
          phone: userInfo.phone || '',
          address: userInfo.address || '',
          birthDate: userInfo.birthDate || ''
        };
      } else {
        editableUser = {
          name: $user.name,
          email: $user.email,
          phone: '',
          address: '',
          birthDate: ''
        };
      }
    }
  }

  // 주문 내역 로드 (로컬스토리지에서 시뮬레이션)
  function loadOrderHistory() {
    if (!$user) return;
    
    const savedOrders = localStorage.getItem(`orders_${$user.id}`);
    if (savedOrders) {
      const parsedOrders = JSON.parse(savedOrders);
      // Date 객체 복원
      orders = parsedOrders.map((order: any) => ({
        ...order,
        orderDate: new Date(order.orderDate)
      }));
    } else {
      // 샘플 주문 데이터 생성
      orders = [
        {
          id: 'ORD-2024-001',
          orderDate: new Date('2024-01-15'),
          items: [
            { id: 1, name: '크루아상', price: 3500, quantity: 2, image: '🥐' },
            { id: 2, name: '바게트', price: 4000, quantity: 1, image: '🥖' }
          ],
          totalPrice: 11000,
          status: '배송완료',
          deliveryAddress: '서울시 강남구 테헤란로 123',
          trackingNumber: 'TK202401150001'
        },
        {
          id: 'ORD-2024-002',
          orderDate: new Date('2024-01-20'),
          items: [
            { id: 3, name: '식빵', price: 5000, quantity: 1, image: '🍞' },
            { id: 5, name: '머핀', price: 3000, quantity: 3, image: '🧁' }
          ],
          totalPrice: 14000,
          status: '배송중',
          deliveryAddress: '서울시 강남구 테헤란로 123',
          trackingNumber: 'TK202401200002'
        },
        {
          id: 'ORD-2024-003',
          orderDate: new Date('2024-01-22'),
          items: [
            { id: 4, name: '도넛', price: 2500, quantity: 4, image: '🍩' }
          ],
          totalPrice: 10000,
          status: '배송준비중',
          deliveryAddress: '서울시 강남구 테헤란로 123'
        }
      ];
      // Date 객체를 문자열로 변환하여 저장
      const ordersToSave = orders.map(order => ({
        ...order,
        orderDate: order.orderDate.toISOString()
      }));
      localStorage.setItem(`orders_${$user.id}`, JSON.stringify(ordersToSave));
    }
  }

  // 사용자 정보 저장
  function saveUserInfo() {
    if (!$user) return;
    
    const userInfo = {
      phone: editableUser.phone,
      address: editableUser.address,
      birthDate: editableUser.birthDate
    };
    
    localStorage.setItem(`user_info_${$user.id}`, JSON.stringify(userInfo));
    editingInfo = false;
    
    // 토스트 메시지 표시 (간단하게 alert로 대체)
    alert('회원정보가 수정되었습니다.');
  }

  // 주문 취소
  function cancelOrder(orderId: string) {
    const orderIndex = orders.findIndex(order => order.id === orderId);
    if (orderIndex === -1) return;
    
    const order = orders[orderIndex];
    if (order.status === '배송중' || order.status === '배송완료') {
      alert('이미 배송중이거나 배송완료된 주문은 취소할 수 없습니다.');
      return;
    }
    
    if (confirm('정말로 이 주문을 취소하시겠습니까?')) {
      orders = orders.map(order => 
        order.id === orderId 
          ? { ...order, status: '주문취소' }
          : order
      );
      
      // 로컬스토리지에 저장 (Date 객체를 문자열로 변환)
      if ($user) {
        const ordersToSave = orders.map(order => ({
          ...order,
          orderDate: order.orderDate.toISOString()
        }));
        localStorage.setItem(`orders_${$user.id}`, JSON.stringify(ordersToSave));
      }
      
      alert('주문이 취소되었습니다.');
    }
  }

  // 주문 상태 색상 반환
  function getStatusColor(status: Order['status']): string {
    switch (status) {
      case '주문완료': return 'text-blue-600 bg-blue-100';
      case '배송준비중': return 'text-yellow-600 bg-yellow-100';
      case '배송중': return 'text-purple-600 bg-purple-100';
      case '배송완료': return 'text-green-600 bg-green-100';
      case '주문취소': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  }

  // 탭 전환
  function switchTab(tab: 'info' | 'orders' | 'delivery') {
    console.log('Switching to tab:', tab);
    activeTab = tab;
  }
</script>

<svelte:head>
  <title>마이페이지 - 누맹빵</title>
</svelte:head>

<div class="min-h-screen bg-traditional-cream py-8">
  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <!-- 페이지 헤더 -->
    <div class="text-center mb-8">
      <h1 class="text-4xl font-bold text-traditional-darkbrown mb-4 font-serif">마이페이지</h1>
      <div class="text-4xl mb-4">👤</div>
      {#if $user}
        <p class="text-xl text-traditional-brown">안녕하세요, {$user.name}님!</p>
      {/if}
    </div>

    {#if isLoading}
      <div class="text-center py-12">
        <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-traditional-brown"></div>
        <p class="mt-4 text-traditional-darkbrown">정보를 불러오는 중...</p>
      </div>
    {:else}
      <!-- 탭 메뉴 -->
      <div class="bg-white rounded-lg shadow-lg mb-8 overflow-hidden border border-traditional-brown">
        <div class="flex border-b border-traditional-brown">
          <button 
            class="flex-1 px-6 py-4 text-center font-semibold transition-colors duration-200 {activeTab === 'info' ? 'bg-traditional-brown text-white' : 'bg-white text-traditional-darkbrown hover:bg-traditional-beige'}"
            onclick={() => switchTab('info')}
          >
            📋 회원정보
          </button>
          <button 
            class="flex-1 px-6 py-4 text-center font-semibold transition-colors duration-200 {activeTab === 'orders' ? 'bg-traditional-brown text-white' : 'bg-white text-traditional-darkbrown hover:bg-traditional-beige'}"
            onclick={() => {
              console.log('주문내역 버튼 클릭됨');
              switchTab('orders');
            }}
          >
            🛒 주문내역
          </button>
          <button 
            class="flex-1 px-6 py-4 text-center font-semibold transition-colors duration-200 {activeTab === 'delivery' ? 'bg-traditional-brown text-white' : 'bg-white text-traditional-darkbrown hover:bg-traditional-beige'}"
            onclick={() => switchTab('delivery')}
          >
            🚚 배송현황
          </button>
        </div>

        <!-- 회원정보 탭 -->
        {#if activeTab === 'info'}
          <div class="p-8">
            <div class="max-w-2xl mx-auto">
              <div class="flex justify-between items-center mb-6">
                <h2 class="text-2xl font-semibold text-traditional-brown font-serif">회원정보</h2>
                {#if !editingInfo}
                  <button 
                    class="btn-secondary"
                    onclick={() => editingInfo = true}
                  >
                    정보 수정
                  </button>
                {/if}
              </div>

              <div class="space-y-6">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label for="user-name" class="block text-sm font-medium text-traditional-darkbrown mb-2">이름</label>
                    {#if editingInfo}
                      <input 
                        id="user-name"
                        type="text" 
                        bind:value={editableUser.name}
                        class="w-full px-4 py-2 border border-traditional-brown rounded-md focus:ring-2 focus:ring-traditional-brown focus:border-transparent"
                      />
                    {:else}
                      <p class="px-4 py-2 bg-traditional-beige border border-traditional-brown rounded-md">{editableUser.name}</p>
                    {/if}
                  </div>

                  <div>
                    <label for="user-email" class="block text-sm font-medium text-traditional-darkbrown mb-2">이메일</label>
                    <p id="user-email" class="px-4 py-2 bg-gray-100 border border-gray-300 rounded-md text-gray-600">{editableUser.email} (변경불가)</p>
                  </div>

                  <div>
                    <label for="user-phone" class="block text-sm font-medium text-traditional-darkbrown mb-2">전화번호</label>
                    {#if editingInfo}
                      <input 
                        id="user-phone"
                        type="tel" 
                        bind:value={editableUser.phone}
                        placeholder="010-0000-0000"
                        class="w-full px-4 py-2 border border-traditional-brown rounded-md focus:ring-2 focus:ring-traditional-brown focus:border-transparent"
                      />
                    {:else}
                      <p class="px-4 py-2 bg-traditional-beige border border-traditional-brown rounded-md">{editableUser.phone || '등록된 전화번호가 없습니다'}</p>
                    {/if}
                  </div>

                  <div>
                    <label for="user-birthdate" class="block text-sm font-medium text-traditional-darkbrown mb-2">생년월일</label>
                    {#if editingInfo}
                      <input 
                        id="user-birthdate"
                        type="date" 
                        bind:value={editableUser.birthDate}
                        class="w-full px-4 py-2 border border-traditional-brown rounded-md focus:ring-2 focus:ring-traditional-brown focus:border-transparent"
                      />
                    {:else}
                      <p class="px-4 py-2 bg-traditional-beige border border-traditional-brown rounded-md">{editableUser.birthDate || '등록된 생년월일이 없습니다'}</p>
                    {/if}
                  </div>
                </div>

                <div>
                  <label for="user-address" class="block text-sm font-medium text-traditional-darkbrown mb-2">주소</label>
                  {#if editingInfo}
                    <textarea 
                      id="user-address"
                      bind:value={editableUser.address}
                      placeholder="주소를 입력해주세요"
                      rows="3"
                      class="w-full px-4 py-2 border border-traditional-brown rounded-md focus:ring-2 focus:ring-traditional-brown focus:border-transparent resize-none"
                    ></textarea>
                  {:else}
                    <p class="px-4 py-2 bg-traditional-beige border border-traditional-brown rounded-md min-h-[80px]">{editableUser.address || '등록된 주소가 없습니다'}</p>
                  {/if}
                </div>

                {#if editingInfo}
                  <div class="flex space-x-4 pt-4">
                    <button 
                      class="btn-primary flex-1"
                      onclick={saveUserInfo}
                    >
                      저장하기
                    </button>
                    <button 
                      class="btn-secondary flex-1"
                      onclick={() => {editingInfo = false; loadUserData();}}
                    >
                      취소
                    </button>
                  </div>
                {/if}
              </div>
            </div>
          </div>
        {/if}

        <!-- 주문내역 탭 -->
        {#if activeTab === 'orders'}
          <div class="p-8">
            <h2 class="text-2xl font-semibold text-traditional-brown mb-6 font-serif">주문내역 (총 {orders.length}건)</h2>
            
            {#if !orders || orders.length === 0}
              <div class="text-center py-12">
                <div class="text-6xl mb-4">📦</div>
                <p class="text-xl text-traditional-darkbrown mb-2">주문 내역이 없습니다</p>
                <p class="text-traditional-brown">맛있는 빵을 주문해보세요!</p>
                <div class="mt-4 text-sm text-gray-500">
                  디버그 정보: 주문 배열 길이 = {orders ? orders.length : 'undefined'}
                </div>
              </div>
            {:else}
              <div class="space-y-6">
                {#each orders as order (order.id)}
                  <div class="bg-traditional-beige border border-traditional-brown rounded-lg p-6">
                    <div class="flex justify-between items-start mb-4">
                      <div>
                        <h3 class="text-lg font-semibold text-traditional-darkbrown">주문번호: {order.id}</h3>
                        <p class="text-sm text-traditional-brown">주문일자: {order.orderDate.toLocaleDateString('ko-KR')}</p>
                      </div>
                      <div class="flex items-center space-x-3">
                        <span class="px-3 py-1 rounded-full text-sm font-semibold {getStatusColor(order.status)}">
                          {order.status}
                        </span>
                        {#if order.status !== '배송완료' && order.status !== '주문취소' && order.status !== '배송중'}
                          <button 
                            class="text-sm text-red-600 hover:text-red-800 underline"
                            onclick={() => cancelOrder(order.id)}
                          >
                            주문취소
                          </button>
                        {/if}
                      </div>
                    </div>
                    
                    <div class="space-y-2 mb-4">
                      {#each order.items as item}
                        <div class="flex items-center justify-between bg-white p-3 rounded border">
                          <div class="flex items-center space-x-3">
                            <span class="text-2xl">{item.image}</span>
                            <div>
                              <p class="font-medium text-traditional-darkbrown">{item.name}</p>
                              <p class="text-sm text-traditional-brown">{item.price.toLocaleString()}원 x {item.quantity}개</p>
                            </div>
                          </div>
                          <p class="font-semibold text-traditional-darkbrown">
                            {(item.price * item.quantity).toLocaleString()}원
                          </p>
                        </div>
                      {/each}
                    </div>
                    
                    <div class="border-t border-traditional-brown pt-4">
                      <div class="flex justify-between items-center">
                        <p class="text-sm text-traditional-brown">배송지: {order.deliveryAddress}</p>
                        <p class="text-lg font-bold text-traditional-darkbrown">
                          총 {order.totalPrice.toLocaleString()}원
                        </p>
                      </div>
                    </div>
                  </div>
                {/each}
              </div>
            {/if}
          </div>
        {/if}

        <!-- 배송현황 탭 -->
        {#if activeTab === 'delivery'}
          <div class="p-8">
            <h2 class="text-2xl font-semibold text-traditional-brown mb-6 font-serif">배송현황</h2>
            
            {#if orders.filter(order => order.status === '배송준비중' || order.status === '배송중').length === 0}
              <div class="text-center py-12">
                <div class="text-6xl mb-4">🚚</div>
                <p class="text-xl text-traditional-darkbrown mb-2">배송 중인 상품이 없습니다</p>
                <p class="text-traditional-brown">새로운 주문을 해보세요!</p>
              </div>
            {:else}
              <div class="space-y-6">
                {#each orders.filter(order => order.status === '배송준비중' || order.status === '배송중') as order (order.id)}
                  <div class="bg-traditional-beige border border-traditional-brown rounded-lg p-6">
                    <div class="flex justify-between items-start mb-6">
                      <div>
                        <h3 class="text-lg font-semibold text-traditional-darkbrown">주문번호: {order.id}</h3>
                        <p class="text-sm text-traditional-brown">주문일자: {order.orderDate.toLocaleDateString('ko-KR')}</p>
                        {#if order.trackingNumber}
                          <p class="text-sm text-traditional-brown">송장번호: {order.trackingNumber}</p>
                        {/if}
                      </div>
                      <span class="px-3 py-1 rounded-full text-sm font-semibold {getStatusColor(order.status)}">
                        {order.status}
                      </span>
                    </div>

                    <!-- 배송 진행 단계 -->
                    <div class="mb-6">
                      <div class="flex items-center justify-between">
                        {#each ['주문완료', '배송준비중', '배송중', '배송완료'] as step, index}
                          <div class="flex flex-col items-center flex-1">
                            <div class="w-8 h-8 rounded-full flex items-center justify-center mb-2 {
                              index === 0 || 
                              (index === 1 && (order.status === '배송준비중' || order.status === '배송중')) ||
                              (index === 2 && order.status === '배송중')
                                ? 'bg-traditional-brown text-white' 
                                : 'bg-gray-300 text-gray-500'
                            }">
                              <span class="text-xs font-bold">{index + 1}</span>
                            </div>
                            <p class="text-xs text-center text-traditional-darkbrown font-medium">{step}</p>
                          </div>
                          {#if index < 3}
                            <div class="h-0.5 bg-gray-300 flex-1 mx-2 {
                              (index === 0) ||
                              (index === 1 && order.status === '배송중')
                                ? 'bg-traditional-brown' 
                                : 'bg-gray-300'
                            }"></div>
                          {/if}
                        {/each}
                      </div>
                    </div>

                    <div class="bg-white rounded-lg p-4 border">
                      <p class="text-sm text-traditional-brown mb-2">배송지</p>
                      <p class="text-traditional-darkbrown font-medium">{order.deliveryAddress}</p>
                    </div>
                    
                    <div class="mt-4 text-right">
                      <p class="text-lg font-bold text-traditional-darkbrown">
                        총 {order.totalPrice.toLocaleString()}원
                      </p>
                    </div>
                  </div>
                {/each}
              </div>
            {/if}
          </div>
        {/if}
      </div>
    {/if}
  </div>
</div>

<style>
  .btn-primary {
    @apply bg-traditional-brown text-white px-6 py-2 rounded-lg font-semibold hover:bg-traditional-darkbrown transition-colors duration-200;
  }
  
  .btn-secondary {
    @apply bg-white text-traditional-brown px-6 py-2 rounded-lg font-semibold border border-traditional-brown hover:bg-traditional-beige transition-colors duration-200;
  }
</style>