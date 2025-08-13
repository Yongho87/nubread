import { writable } from 'svelte/store';
import { get } from 'svelte/store';

export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
}

// 장바구니 아이템 스토어
export const cart = writable<CartItem[]>([]);

// 토스트 메시지 스토어
export const toastMessage = writable<string>('');
export const showToast = writable<boolean>(false);
export const toastType = writable<'success' | 'error'>('success');

// 로컬 스토리지 키
const CART_STORAGE_KEY = 'numaeng_cart';

// 장바구니 아이템 추가 함수
export function addToCart(product: Product, quantity: number = 1) {
  try {
    // 입력 검증
    if (!product) {
      throw new Error('상품 정보가 없습니다.');
    }
    
    if (!product.id || !product.name || !product.price) {
      throw new Error('유효하지 않은 상품 데이터입니다.');
    }

    if (quantity <= 0) {
      throw new Error('수량은 1개 이상이어야 합니다.');
    }

    cart.update(currentCart => {
      const existingItemIndex = currentCart.findIndex(item => item.id === product.id);
      
      let newCart: CartItem[];
      let message: string;

      if (existingItemIndex >= 0) {
        // 기존 아이템 수량 증가
        const newQuantity = currentCart[existingItemIndex].quantity + quantity;
        newCart = currentCart.map((item, index) => 
          index === existingItemIndex 
            ? { ...item, quantity: newQuantity }
            : item
        );
        message = `${product.name} 수량이 증가했습니다! (${newQuantity}개)`;
      } else {
        // 새 아이템 추가
        const newItem: CartItem = {
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: quantity,
          image: product.image
        };
        newCart = [...currentCart, newItem];
        message = `${product.name} ${quantity}개를 장바구니에 담았습니다! 🛒`;
      }

      // 로컬 스토리지에 저장
      saveCartToStorage(newCart);
      
      // 토스트 메시지 표시
      showSuccessToast(message);
      
      return newCart;
    });

  } catch (error) {
    console.error('장바구니 추가 중 오류:', error);
    const errorMessage = error instanceof Error ? error.message : '알 수 없는 오류가 발생했습니다.';
    showErrorToast(errorMessage);
  }
}

// 장바구니에서 아이템 제거
export function removeFromCart(productId: number) {
  cart.update(currentCart => {
    const newCart = currentCart.filter(item => item.id !== productId);
    saveCartToStorage(newCart);
    return newCart;
  });
}

// 수량 업데이트
export function updateCartQuantity(productId: number, newQuantity: number) {
  if (newQuantity <= 0) {
    removeFromCart(productId);
    return;
  }
  
  cart.update(currentCart => {
    const newCart = currentCart.map(item => 
      item.id === productId 
        ? { ...item, quantity: newQuantity }
        : item
    );
    saveCartToStorage(newCart);
    return newCart;
  });
}

// 장바구니 비우기
export function clearCart() {
  cart.set([]);
  saveCartToStorage([]);
}

// 장바구니에서 즉시 주문하기
export function orderFromCart(selectedItems?: CartItem[]) {
  const currentCart = get(cart);
  const itemsToOrder = selectedItems || currentCart;
  
  if (itemsToOrder.length === 0) {
    showErrorToast('장바구니에 상품을 담아주세요!');
    return false;
  }
  
  const orderSummary = itemsToOrder.map(item => `${item.name} x${item.quantity}`).join(', ');
  const orderTotal = itemsToOrder.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  if (confirm(`주문을 진행하시겠습니까?\n\n주문 내역: ${orderSummary}\n총 금액: ${orderTotal.toLocaleString()}원`)) {
    // 주문 완료 처리
    showSuccessToast('주문이 완료되었습니다! 마이페이지에서 주문 내역을 확인하세요.');
    
    // 주문한 아이템들을 장바구니에서 제거
    if (selectedItems) {
      // 특정 아이템만 제거
      cart.update(currentCart => {
        const remainingItems = currentCart.filter(cartItem => 
          !selectedItems.some(orderItem => orderItem.id === cartItem.id)
        );
        saveCartToStorage(remainingItems);
        return remainingItems;
      });
    } else {
      // 전체 장바구니 비우기
      clearCart();
    }
    
    return true;
  }
  
  return false;
}

// 성공 토스트 메시지 표시
export function showSuccessToast(message: string) {
  toastMessage.set(message);
  toastType.set('success');
  showToast.set(true);
  setTimeout(() => {
    showToast.set(false);
  }, 3000);
}

// 에러 토스트 메시지 표시
export function showErrorToast(message: string) {
  toastMessage.set(message);
  toastType.set('error');
  showToast.set(true);
  setTimeout(() => {
    showToast.set(false);
  }, 3000);
}

// 로컬 스토리지에 장바구니 저장
function saveCartToStorage(cartItems: CartItem[]) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  } catch (error) {
    console.error('장바구니 저장 오류:', error);
  }
}

// 로컬 스토리지에서 장바구니 복원
export function loadCartFromStorage() {
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    if (stored) {
      const cartItems: CartItem[] = JSON.parse(stored);
      cart.set(cartItems);
    }
  } catch (error) {
    console.error('장바구니 로딩 오류:', error);
    // 손상된 데이터 정리
    localStorage.removeItem(CART_STORAGE_KEY);
  }
}

// 앱 초기화 시 장바구니 복원
export function initializeCart() {
  loadCartFromStorage();
}

// 장바구니 아이템 개수 계산
export function getCartItemCount() {
  const currentCart = get(cart);
  return currentCart.reduce((sum, item) => sum + item.quantity, 0);
}

// 장바구니 총 가격 계산
export function getCartTotalPrice() {
  const currentCart = get(cart);
  return currentCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}