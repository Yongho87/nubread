import { writable } from 'svelte/store';

export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
  phone?: string;
  address?: string;
  birthDate?: string;
}

// 사용자 인증 상태 스토어
export const user = writable<User | null>(null);
export const isAuthenticated = writable<boolean>(false);

// 로컬 스토리지 키
const USERS_STORAGE_KEY = 'numaeng_users';
const CURRENT_USER_KEY = 'numaeng_current_user';

// 회원가입 함수
export function register(email: string, password: string, name: string): Promise<{ success: boolean; message: string }> {
  return new Promise((resolve) => {
    try {
      // 이메일 유효성 검사
      if (!email || !email.includes('@')) {
        resolve({ success: false, message: '올바른 이메일 주소를 입력해주세요.' });
        return;
      }

      // 비밀번호 유효성 검사
      if (!password || password.length < 6) {
        resolve({ success: false, message: '비밀번호는 6자 이상이어야 합니다.' });
        return;
      }

      // 이름 유효성 검사
      if (!name || name.trim().length < 2) {
        resolve({ success: false, message: '이름은 2자 이상이어야 합니다.' });
        return;
      }

      // 기존 사용자 목록 가져오기
      const existingUsers = getStoredUsers();
      
      // 이메일 중복 확인
      if (existingUsers.some(u => u.email === email)) {
        resolve({ success: false, message: '이미 가입된 이메일입니다.' });
        return;
      }

      // 새 사용자 생성
      const newUser: User = {
        id: generateId(),
        email: email.trim().toLowerCase(),
        name: name.trim(),
        createdAt: new Date()
      };

      // 사용자 목록에 추가
      const updatedUsers = [...existingUsers, newUser];
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(updatedUsers));
      
      // 비밀번호를 별도로 저장 (실제 운영에서는 해시화해야 함)
      localStorage.setItem(`password_${newUser.id}`, password);

      resolve({ success: true, message: '회원가입이 완료되었습니다!' });
    } catch (error) {
      console.error('회원가입 오류:', error);
      resolve({ success: false, message: '회원가입 중 오류가 발생했습니다.' });
    }
  });
}

// 로그인 함수
export function login(email: string, password: string): Promise<{ success: boolean; message: string }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      try {
        const existingUsers = getStoredUsers();
        const foundUser = existingUsers.find(u => u.email === email.trim().toLowerCase());

        if (!foundUser) {
          resolve({ success: false, message: '등록되지 않은 이메일입니다.' });
          return;
        }

        // 비밀번호 확인
        const storedPassword = localStorage.getItem(`password_${foundUser.id}`);
        if (storedPassword !== password) {
          resolve({ success: false, message: '비밀번호가 일치하지 않습니다.' });
          return;
        }

        // 로그인 성공
        setCurrentUser(foundUser);
        resolve({ success: true, message: '로그인이 완료되었습니다!' });
      } catch (error) {
        console.error('로그인 오류:', error);
        resolve({ success: false, message: '로그인 중 오류가 발생했습니다.' });
      }
    }, 1000); // 로딩 시뮬레이션
  });
}

// 로그아웃 함수
export function logout(): void {
  try {
    localStorage.removeItem(CURRENT_USER_KEY);
    user.set(null);
    isAuthenticated.set(false);
  } catch (error) {
    console.error('로그아웃 오류:', error);
  }
}

// 현재 사용자 설정
function setCurrentUser(userData: User): void {
  try {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userData));
    user.set(userData);
    isAuthenticated.set(true);
  } catch (error) {
    console.error('사용자 설정 오류:', error);
  }
}

// 저장된 사용자 목록 가져오기
function getStoredUsers(): User[] {
  try {
    const stored = localStorage.getItem(USERS_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('사용자 목록 가져오기 오류:', error);
    return [];
  }
}

// 앱 초기화 시 현재 사용자 복원
export function initializeAuth(): void {
  try {
    const storedUser = localStorage.getItem(CURRENT_USER_KEY);
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      user.set(userData);
      isAuthenticated.set(true);
    }
  } catch (error) {
    console.error('인증 초기화 오류:', error);
    // 손상된 데이터 정리
    localStorage.removeItem(CURRENT_USER_KEY);
  }
}

// ID 생성 유틸리티
function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}