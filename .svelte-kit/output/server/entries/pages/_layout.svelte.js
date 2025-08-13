import { z as push, D as attr, E as bind_props, B as pop, F as copy_payload, G as assign_payload, I as head, J as store_get, K as escape_html, M as unsubscribe_stores } from "../../chunks/index2.js";
import { L as Logo } from "../../chunks/Logo.js";
import { i as isAuthenticated, u as user } from "../../chunks/auth.js";
import "clsx";
function SignupModal($$payload, $$props) {
  push();
  let { showModal = false, onSignupSuccess = () => {
  } } = $$props;
  let signupData = { name: "", email: "", password: "", confirmPassword: "" };
  let isLoading = false;
  if (showModal) {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`<div class="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50 p-4" role="dialog" aria-modal="true" aria-labelledby="signup-modal-title" tabindex="-1"><div class="bg-white rounded-lg p-8 w-full max-w-md transform transition-all duration-300 scale-100 max-h-[90vh] overflow-y-auto" role="document"><div class="flex justify-between items-center mb-6"><h2 id="signup-modal-title" class="text-2xl font-bold text-amber-900">회원가입</h2> <button class="text-gray-400 hover:text-gray-600 text-2xl" aria-label="닫기">✕</button></div> `);
    {
      $$payload.out.push("<!--[!-->");
    }
    $$payload.out.push(`<!--]--> <form><div class="space-y-4 mb-6"><div><label for="name" class="block text-sm font-medium text-gray-700 mb-1">이름 <span class="text-red-500">*</span></label> <input id="name" type="text"${attr("value", signupData.name)} placeholder="이름을 입력하세요" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent" required/></div> <div><label for="signup-email" class="block text-sm font-medium text-gray-700 mb-1">이메일 <span class="text-red-500">*</span></label> <input id="signup-email" type="email"${attr("value", signupData.email)} placeholder="이메일을 입력하세요" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent" required/></div> <div><label for="signup-password" class="block text-sm font-medium text-gray-700 mb-1">비밀번호 <span class="text-red-500">*</span></label> <input id="signup-password" type="password"${attr("value", signupData.password)} placeholder="비밀번호를 입력하세요 (6자 이상)" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent" required minlength="6"/></div> <div><label for="confirm-password" class="block text-sm font-medium text-gray-700 mb-1">비밀번호 확인 <span class="text-red-500">*</span></label> <input id="confirm-password" type="password"${attr("value", signupData.confirmPassword)} placeholder="비밀번호를 다시 입력하세요" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent" required/></div></div> <button type="submit"${attr("disabled", isLoading, true)} class="w-full btn-primary mb-4 disabled:opacity-50 disabled:cursor-not-allowed">`);
    {
      $$payload.out.push("<!--[!-->");
      $$payload.out.push(`회원가입`);
    }
    $$payload.out.push(`<!--]--></button> <div class="text-center"><p class="text-sm text-gray-600">이미 계정이 있으신가요? <button type="button" class="text-amber-600 hover:text-amber-700 font-medium">로그인하기</button></p></div></form></div></div>`);
  } else {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]-->`);
  bind_props($$props, { showModal });
  pop();
}
function LoginModal($$payload, $$props) {
  push();
  let { showModal = false, onLoginSuccess = () => {
  } } = $$props;
  let loginData = { email: "", password: "" };
  let isLoading = false;
  let showSignupModal = false;
  function handleSignupSuccess() {
    showSignupModal = false;
    showModal = true;
  }
  let $$settled = true;
  let $$inner_payload;
  function $$render_inner($$payload2) {
    if (showModal) {
      $$payload2.out.push("<!--[-->");
      $$payload2.out.push(`<div class="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50 p-4" role="dialog" aria-modal="true" aria-labelledby="login-modal-title" tabindex="-1"><div class="bg-white rounded-lg p-8 w-full max-w-md transform transition-all duration-300 scale-100" role="document"><div class="flex justify-between items-center mb-6"><h2 id="login-modal-title" class="text-2xl font-bold text-amber-900">로그인</h2> <button class="text-gray-400 hover:text-gray-600 text-2xl" aria-label="닫기">✕</button></div> `);
      {
        $$payload2.out.push("<!--[!-->");
      }
      $$payload2.out.push(`<!--]--> <form><div class="space-y-4 mb-6"><div><label for="email" class="block text-sm font-medium text-gray-700 mb-1">이메일</label> <input id="email" type="email"${attr("value", loginData.email)} placeholder="이메일을 입력하세요" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent" required/></div> <div><label for="password" class="block text-sm font-medium text-gray-700 mb-1">비밀번호</label> <input id="password" type="password"${attr("value", loginData.password)} placeholder="비밀번호를 입력하세요" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent" required/></div></div> <button type="submit"${attr("disabled", isLoading, true)} class="w-full btn-primary mb-4 disabled:opacity-50 disabled:cursor-not-allowed">`);
      {
        $$payload2.out.push("<!--[!-->");
        $$payload2.out.push(`로그인`);
      }
      $$payload2.out.push(`<!--]--></button> <div class="relative my-6"><div class="absolute inset-0 flex items-center"><div class="w-full border-t border-gray-300"></div></div> <div class="relative flex justify-center text-sm"><span class="px-2 bg-white text-gray-500">또는</span></div></div> <button type="button" class="w-full bg-yellow-300 hover:bg-yellow-400 text-amber-800 font-medium py-2 px-4 rounded-md transition-colors duration-200 flex items-center justify-center space-x-2 mb-4 border border-yellow-400"><span class="text-lg">💬</span> <span>카카오로 로그인</span></button> <div class="text-center space-y-2"><p class="text-sm text-gray-600">계정이 없으신가요? <button type="button" class="text-amber-600 hover:text-amber-700 font-medium">회원가입</button></p> <p class="text-sm"><button type="button" class="text-gray-500 hover:text-gray-700">비밀번호를 잊으셨나요?</button></p></div></form></div></div>`);
    } else {
      $$payload2.out.push("<!--[!-->");
    }
    $$payload2.out.push(`<!--]--> `);
    SignupModal($$payload2, {
      onSignupSuccess: handleSignupSuccess,
      get showModal() {
        return showSignupModal;
      },
      set showModal($$value) {
        showSignupModal = $$value;
        $$settled = false;
      }
    });
    $$payload2.out.push(`<!---->`);
  }
  do {
    $$settled = true;
    $$inner_payload = copy_payload($$payload);
    $$render_inner($$inner_payload);
  } while (!$$settled);
  assign_payload($$payload, $$inner_payload);
  bind_props($$props, { showModal });
  pop();
}
function _layout($$payload, $$props) {
  push();
  var $$store_subs;
  let { children } = $$props;
  let showLoginModal = false;
  function handleLoginSuccess() {
  }
  let $$settled = true;
  let $$inner_payload;
  function $$render_inner($$payload2) {
    head($$payload2, ($$payload3) => {
      $$payload3.title = `<title>누맹빵 - 수제 빵집</title>`;
      $$payload3.out.push(`<meta name="description" content="다양한 종류의 수제 빵을 온라인으로 판매하는 포근한 분위기의 빵집"/>`);
    });
    $$payload2.out.push(`<nav class="bg-traditional-cream shadow-lg sticky top-0 z-50 border-b-2 border-traditional-brown"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="flex justify-between items-center h-16"><div class="flex items-center"><a href="/" class="hover:scale-105 transition-transform duration-200">`);
    Logo($$payload2, { size: "md" });
    $$payload2.out.push(`<!----></a></div> <div class="hidden md:block"><div class="ml-10 flex items-baseline space-x-8"><a href="/" class="text-traditional-darkbrown hover:text-traditional-brown px-4 py-2 text-sm font-medium border-b-2 border-transparent hover:border-traditional-brown transition-all duration-200">홈</a> <a href="/#about" class="text-traditional-darkbrown hover:text-traditional-brown px-4 py-2 text-sm font-medium border-b-2 border-transparent hover:border-traditional-brown transition-all duration-200">소개</a> <a href="/#products" class="text-traditional-darkbrown hover:text-traditional-brown px-4 py-2 text-sm font-medium border-b-2 border-transparent hover:border-traditional-brown transition-all duration-200">제품</a> <a href="/#cart" class="text-traditional-darkbrown hover:text-traditional-brown px-4 py-2 text-sm font-medium border-b-2 border-transparent hover:border-traditional-brown transition-all duration-200">장바구니</a> `);
    if (store_get($$store_subs ??= {}, "$isAuthenticated", isAuthenticated)) {
      $$payload2.out.push("<!--[-->");
      $$payload2.out.push(`<a href="/mypage" class="text-traditional-darkbrown hover:text-traditional-brown px-4 py-2 text-sm font-medium border-b-2 border-transparent hover:border-traditional-brown transition-all duration-200">마이페이지</a>`);
    } else {
      $$payload2.out.push("<!--[!-->");
    }
    $$payload2.out.push(`<!--]--> `);
    if (store_get($$store_subs ??= {}, "$isAuthenticated", isAuthenticated) && store_get($$store_subs ??= {}, "$user", user)) {
      $$payload2.out.push("<!--[-->");
      $$payload2.out.push(`<div class="flex items-center space-x-4"><span class="text-traditional-darkbrown text-sm">안녕하세요, ${escape_html(store_get($$store_subs ??= {}, "$user", user).name)}님!</span> <button class="text-traditional-darkbrown hover:text-traditional-brown px-4 py-2 text-sm font-medium border border-traditional-brown rounded-md hover:bg-traditional-brown hover:text-white transition-all duration-200">로그아웃</button></div>`);
    } else {
      $$payload2.out.push("<!--[!-->");
      $$payload2.out.push(`<button class="text-traditional-darkbrown hover:text-traditional-brown px-4 py-2 text-sm font-medium border border-traditional-brown rounded-md hover:bg-traditional-brown hover:text-white transition-all duration-200">로그인</button>`);
    }
    $$payload2.out.push(`<!--]--></div></div> <div class="md:hidden flex items-center space-x-3">`);
    if (store_get($$store_subs ??= {}, "$isAuthenticated", isAuthenticated) && store_get($$store_subs ??= {}, "$user", user)) {
      $$payload2.out.push("<!--[-->");
      $$payload2.out.push(`<a href="/mypage" class="text-traditional-darkbrown hover:text-traditional-brown text-xs px-2 py-1 border border-traditional-brown rounded">마이페이지</a> <span class="text-traditional-darkbrown text-xs">${escape_html(store_get($$store_subs ??= {}, "$user", user).name)}님</span> <button class="text-traditional-darkbrown hover:text-traditional-brown text-xs px-2 py-1 border border-traditional-brown rounded">로그아웃</button>`);
    } else {
      $$payload2.out.push("<!--[!-->");
      $$payload2.out.push(`<button class="text-traditional-darkbrown hover:text-traditional-brown text-xs px-2 py-1 border border-traditional-brown rounded">로그인</button>`);
    }
    $$payload2.out.push(`<!--]--> <button class="text-traditional-darkbrown hover:text-traditional-brown focus:outline-none focus:ring-2 focus:ring-traditional-brown" aria-label="모바일 메뉴 열기"><svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg></button></div></div></div></nav> <main class="min-h-screen bg-traditional-cream">`);
    children($$payload2);
    $$payload2.out.push(`<!----></main> <footer class="bg-traditional-darkbrown text-traditional-cream border-t-2 border-traditional-brown"><div class="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8"><div class="grid grid-cols-1 md:grid-cols-3 gap-8"><div><div class="mb-4">`);
    Logo($$payload2, { size: "sm", class: "mb-2" });
    $$payload2.out.push(`<!----></div> <p class="text-traditional-beige">정성스럽게 만든 수제 빵으로 여러분의 일상을 달콤하게 만들어드립니다.</p></div> <div><h3 class="text-lg font-semibold mb-4 text-traditional-cream">연락처</h3> <p class="text-traditional-beige">전화: 02-1234-5678</p> <p class="text-traditional-beige">이메일: info@numaengbread.co.kr</p> <p class="text-traditional-beige">주소: 서울시 강남구 테헤란로 123</p></div> <div><h3 class="text-lg font-semibold mb-4 text-traditional-cream">영업시간</h3> <p class="text-traditional-beige">월-금: 오전 7시 - 오후 8시</p> <p class="text-traditional-beige">토-일: 오전 8시 - 오후 7시</p> <p class="text-traditional-beige">공휴일: 오전 9시 - 오후 6시</p></div></div> <div class="mt-8 pt-8 border-t border-traditional-brown text-center"><p class="text-traditional-beige">© 2024 누맹빵. All rights reserved.</p></div></div></footer> `);
    LoginModal($$payload2, {
      onLoginSuccess: handleLoginSuccess,
      get showModal() {
        return showLoginModal;
      },
      set showModal($$value) {
        showLoginModal = $$value;
        $$settled = false;
      }
    });
    $$payload2.out.push(`<!---->`);
  }
  do {
    $$settled = true;
    $$inner_payload = copy_payload($$payload);
    $$render_inner($$inner_payload);
  } while (!$$settled);
  assign_payload($$payload, $$inner_payload);
  if ($$store_subs) unsubscribe_stores($$store_subs);
  pop();
}
export {
  _layout as default
};
