import { N as getContext, O as ensure_array_like, J as store_get, K as escape_html, M as unsubscribe_stores, B as pop, z as push, I as head, D as attr, P as attr_class, Q as stringify } from "../../../../chunks/index2.js";
import "@sveltejs/kit/internal";
import "../../../../chunks/exports.js";
import "../../../../chunks/utils.js";
import "clsx";
import "../../../../chunks/state.svelte.js";
import { g as goto } from "../../../../chunks/client.js";
import { a as getStarDisplay, s as showToast, t as toastType, b as toastMessage } from "../../../../chunks/reviews.js";
import { i as isAuthenticated, u as user } from "../../../../chunks/auth.js";
const getStores = () => {
  const stores$1 = getContext("__svelte__");
  return {
    /** @type {typeof page} */
    page: {
      subscribe: stores$1.page.subscribe
    },
    /** @type {typeof navigating} */
    navigating: {
      subscribe: stores$1.navigating.subscribe
    },
    /** @type {typeof updated} */
    updated: stores$1.updated
  };
};
const page = {
  subscribe(fn) {
    const store = getStores().page;
    return store.subscribe(fn);
  }
};
function ReviewSection($$payload, $$props) {
  push();
  var $$store_subs;
  let productReviews = [];
  function formatDate(date) {
    return new Intl.DateTimeFormat("ko-KR", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }).format(date);
  }
  const each_array_2 = ensure_array_like(productReviews);
  $$payload.out.push(`<div class="bg-white rounded-lg shadow-md p-6"><h3 class="text-xl font-semibold text-amber-800 mb-6">상품 리뷰</h3> `);
  {
    $$payload.out.push("<!--[!-->");
    $$payload.out.push(`<div class="mb-6 p-4 bg-gray-50 rounded-lg text-center"><div class="text-gray-500">아직 리뷰가 없습니다.</div> <div class="text-sm text-gray-400 mt-1">첫 번째 리뷰를 작성해보세요!</div></div>`);
  }
  $$payload.out.push(`<!--]--> `);
  if (store_get($$store_subs ??= {}, "$isAuthenticated", isAuthenticated) && true) {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`<div class="mb-6"><button class="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">리뷰 작성하기</button></div>`);
  } else {
    $$payload.out.push("<!--[!-->");
    if (!store_get($$store_subs ??= {}, "$isAuthenticated", isAuthenticated)) {
      $$payload.out.push("<!--[-->");
      $$payload.out.push(`<div class="mb-6 p-3 bg-blue-50 rounded-lg"><p class="text-blue-800 text-sm">리뷰를 작성하려면 로그인해주세요.</p></div>`);
    } else {
      $$payload.out.push("<!--[!-->");
    }
    $$payload.out.push(`<!--]-->`);
  }
  $$payload.out.push(`<!--]--> `);
  {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]--> <div class="space-y-4"><!--[-->`);
  for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
    let review = each_array_2[$$index_2];
    $$payload.out.push(`<div class="border-b border-gray-200 pb-4 last:border-b-0"><div class="flex justify-between items-start mb-2"><div class="flex items-center space-x-3"><div class="font-medium text-gray-900">${escape_html(review.userName)}</div> <div class="text-yellow-400">${escape_html(getStarDisplay(review.rating))}</div> <div class="text-sm text-gray-500">${escape_html(review.rating)}점</div></div> `);
    if (store_get($$store_subs ??= {}, "$user", user) && review.userId === store_get($$store_subs ??= {}, "$user", user).id) {
      $$payload.out.push("<!--[-->");
      $$payload.out.push(`<div class="flex space-x-2"><button class="text-sm text-amber-600 hover:text-amber-700">수정</button> <button class="text-sm text-red-600 hover:text-red-700">삭제</button></div>`);
    } else {
      $$payload.out.push("<!--[!-->");
    }
    $$payload.out.push(`<!--]--></div> <p class="text-gray-700 mb-2 leading-relaxed">${escape_html(review.comment)}</p> <div class="flex items-center space-x-4 text-sm text-gray-500"><div>${escape_html(formatDate(review.createdAt))}</div> `);
    if (review.updatedAt && review.updatedAt > review.createdAt) {
      $$payload.out.push("<!--[-->");
      $$payload.out.push(`<div class="text-amber-600">(수정됨)</div>`);
    } else {
      $$payload.out.push("<!--[!-->");
    }
    $$payload.out.push(`<!--]--></div></div>`);
  }
  $$payload.out.push(`<!--]--></div></div>`);
  if ($$store_subs) unsubscribe_stores($$store_subs);
  pop();
}
function _page($$payload, $$props) {
  push();
  var $$store_subs;
  const products = [
    {
      id: 1,
      name: "크루아상",
      price: 3500,
      image: "🥐",
      description: "버터향이 풍부한 프랑스식 크루아상",
      detailDescription: "진짜 프랑스 버터를 사용하여 층층이 쌓아 올린 정통 크루아상입니다. 바삭한 겉면과 부드러운 속살의 대비가 일품입니다.",
      ingredients: ["고급 밀가루", "프랑스산 버터", "신선한 계란", "천연 효모", "바닷소금"],
      nutritionInfo: {
        calories: "320kcal",
        protein: "8g",
        fat: "18g",
        carbohydrate: "32g"
      }
    },
    {
      id: 2,
      name: "바게트",
      price: 4e3,
      image: "🥖",
      description: "겉은 바삭하고 속은 부드러운 전통 바게트",
      detailDescription: "전통적인 프랑스 제빵법으로 만든 정통 바게트입니다. 오랜 발효시간을 거쳐 깊은 맛과 향을 자랑합니다.",
      ingredients: ["1등급 밀가루", "천연 효모", "바닷소금", "정제수"],
      nutritionInfo: {
        calories: "280kcal",
        protein: "9g",
        fat: "2g",
        carbohydrate: "58g"
      }
    },
    {
      id: 3,
      name: "식빵",
      price: 5e3,
      image: "🍞",
      description: "매일 아침을 달콤하게 만들어주는 부드러운 식빵",
      detailDescription: "부드럽고 촉촉한 식감으로 아이들도 좋아하는 우유 식빵입니다. 토스트로 구워도 맛있습니다.",
      ingredients: ["고급 밀가루", "신선한 우유", "버터", "설탕", "계란", "천연 효모"],
      nutritionInfo: {
        calories: "260kcal",
        protein: "8g",
        fat: "4g",
        carbohydrate: "48g"
      }
    },
    {
      id: 4,
      name: "도넛",
      price: 2500,
      image: "🍩",
      description: "달콤한 글레이즈가 올라간 수제 도넛",
      detailDescription: "바삭하면서도 촉촉한 도넛에 달콤한 글레이즈를 코팅했습니다. 커피와 완벽한 조화를 이룹니다.",
      ingredients: ["밀가루", "설탕", "계란", "버터", "베이킹파우더", "바닐라 에센스"],
      nutritionInfo: {
        calories: "350kcal",
        protein: "5g",
        fat: "15g",
        carbohydrate: "50g"
      }
    },
    {
      id: 5,
      name: "머핀",
      price: 3e3,
      image: "🧁",
      description: "블루베리가 가득한 촉촉한 머핀",
      detailDescription: "신선한 블루베리가 듬뿍 들어간 촉촉한 머핀입니다. 건강한 재료만을 사용하여 만들었습니다.",
      ingredients: ["밀가루", "신선한 블루베리", "설탕", "계란", "버터", "베이킹소다"],
      nutritionInfo: {
        calories: "290kcal",
        protein: "6g",
        fat: "12g",
        carbohydrate: "42g"
      }
    },
    {
      id: 6,
      name: "프레첼",
      price: 2800,
      image: "🥨",
      description: "짭짤한 소금이 올라간 독일식 프레첼",
      detailDescription: "전통 독일식 제빵법으로 만든 쫄깃한 프레첼입니다. 겉에 뿌린 거친 소금이 포인트입니다.",
      ingredients: ["고급 밀가루", "천연 효모", "베이킹소다", "거친 바닷소금", "버터"],
      nutritionInfo: {
        calories: "240kcal",
        protein: "7g",
        fat: "3g",
        carbohydrate: "47g"
      }
    }
  ];
  const productId = parseInt(store_get($$store_subs ??= {}, "$page", page).params.id || "0");
  const product = products.find((p) => p.id === productId);
  let quantity = 1;
  if (!product) {
    goto();
  }
  head($$payload, ($$payload2) => {
    $$payload2.title = `<title>${escape_html(product?.name)} - 누맹빵</title>`;
    $$payload2.out.push(`<meta name="description"${attr("content", product?.detailDescription)}/>`);
  });
  if (product) {
    $$payload.out.push("<!--[-->");
    const each_array = ensure_array_like(product.ingredients);
    $$payload.out.push(`<div class="min-h-screen bg-amber-50"><header class="bg-white shadow-sm"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4"><div class="flex items-center justify-between"><button class="flex items-center text-amber-800 hover:text-amber-900 transition-colors"><svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg> 돌아가기</button> <h1 class="text-2xl font-bold text-amber-900">누맹빵</h1> <div class="w-20"></div></div></div></header> <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"><div class="grid grid-cols-1 lg:grid-cols-2 gap-12"><div class="flex justify-center lg:justify-end"><div class="bg-white rounded-2xl shadow-xl p-12 w-full max-w-md"><div class="text-center"><div class="text-9xl mb-6 transition-transform duration-300 hover:scale-110">${escape_html(product.image)}</div> <h2 class="text-3xl font-bold text-amber-900 mb-2">${escape_html(product.name)}</h2> <p class="text-xl text-amber-700">${escape_html(product.description)}</p></div></div></div> <div class="space-y-8"><div class="bg-white rounded-lg shadow-md p-6"><div class="text-4xl font-bold text-amber-900 mb-2">${escape_html(product.price.toLocaleString())}원</div> <p class="text-gray-600">개당 가격</p></div> <div class="bg-white rounded-lg shadow-md p-6"><h3 class="text-xl font-semibold text-amber-800 mb-4">상품 설명</h3> <p class="text-gray-700 leading-relaxed mb-6">${escape_html(product.detailDescription)}</p> <h4 class="text-lg font-medium text-amber-800 mb-3">주요 재료</h4> <div class="flex flex-wrap gap-2 mb-6"><!--[-->`);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let ingredient = each_array[$$index];
      $$payload.out.push(`<span class="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm">${escape_html(ingredient)}</span>`);
    }
    $$payload.out.push(`<!--]--></div> <h4 class="text-lg font-medium text-amber-800 mb-3">영양 정보 (100g 당)</h4> <div class="grid grid-cols-2 gap-4"><div class="bg-amber-50 p-3 rounded"><div class="text-sm text-gray-600">칼로리</div> <div class="font-semibold text-amber-900">${escape_html(product.nutritionInfo.calories)}</div></div> <div class="bg-amber-50 p-3 rounded"><div class="text-sm text-gray-600">단백질</div> <div class="font-semibold text-amber-900">${escape_html(product.nutritionInfo.protein)}</div></div> <div class="bg-amber-50 p-3 rounded"><div class="text-sm text-gray-600">지방</div> <div class="font-semibold text-amber-900">${escape_html(product.nutritionInfo.fat)}</div></div> <div class="bg-amber-50 p-3 rounded"><div class="text-sm text-gray-600">탄수화물</div> <div class="font-semibold text-amber-900">${escape_html(product.nutritionInfo.carbohydrate)}</div></div></div></div> <div class="bg-white rounded-lg shadow-md p-6"><h3 class="text-xl font-semibold text-amber-800 mb-6">주문하기</h3> <div class="mb-6"><label for="quantity" class="block text-sm font-medium text-gray-700 mb-3">수량</label> <div class="flex items-center space-x-4"><button class="w-10 h-10 rounded-full bg-amber-200 hover:bg-amber-300 flex items-center justify-center transition-colors"${attr("disabled", quantity <= 1, true)} aria-label="수량 감소"><svg class="w-5 h-5 text-amber-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"></path></svg></button> <div class="w-20 text-center"><input id="quantity" type="number"${attr("value", quantity)} min="1" max="99" class="w-full text-center text-xl font-semibold border-2 border-amber-200 rounded-md py-2 focus:border-amber-400 focus:outline-none"/></div> <button class="w-10 h-10 rounded-full bg-amber-200 hover:bg-amber-300 flex items-center justify-center transition-colors"${attr("disabled", quantity >= 99, true)} aria-label="수량 증가"><svg class="w-5 h-5 text-amber-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg></button></div></div> <div class="mb-6 p-4 bg-amber-50 rounded-lg"><div class="flex justify-between items-center"><span class="text-lg text-gray-700">총 가격</span> <span class="text-2xl font-bold text-amber-900">${escape_html((product.price * quantity).toLocaleString())}원</span></div></div> <div class="space-y-4"><button class="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-4 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 2.5M7 13l2.5 2.5"></path></svg> <span>장바구니에 담기</span></button> <button class="w-full bg-amber-800 hover:bg-amber-900 text-white font-semibold py-4 px-6 rounded-lg transition-colors">바로 주문하기</button></div></div></div></div> <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">`);
    ReviewSection($$payload, { productId: product.id, productName: product.name });
    $$payload.out.push(`<!----></div></main></div> `);
    if (store_get($$store_subs ??= {}, "$showToast", showToast)) {
      $$payload.out.push("<!--[-->");
      $$payload.out.push(`<div class="fixed bottom-4 right-4 z-50 transform transition-all duration-300 ease-in-out"><div${attr_class(`${stringify(store_get($$store_subs ??= {}, "$toastType", toastType) === "success" ? "bg-green-500" : "bg-red-500")} text-white px-6 py-3 rounded-lg shadow-lg flex items-center space-x-2`)}><span class="text-xl">${escape_html(store_get($$store_subs ??= {}, "$toastType", toastType) === "success" ? "✅" : "❌")}</span> <span class="font-medium">${escape_html(store_get($$store_subs ??= {}, "$toastMessage", toastMessage))}</span></div></div>`);
    } else {
      $$payload.out.push("<!--[!-->");
    }
    $$payload.out.push(`<!--]-->`);
  } else {
    $$payload.out.push("<!--[!-->");
    $$payload.out.push(`<div class="min-h-screen flex items-center justify-center bg-amber-50"><div class="text-center"><div class="text-6xl mb-4">😞</div> <h2 class="text-2xl font-bold text-gray-800 mb-4">상품을 찾을 수 없습니다</h2> <button class="btn-primary">홈으로 돌아가기</button></div></div>`);
  }
  $$payload.out.push(`<!--]-->`);
  if ($$store_subs) unsubscribe_stores($$store_subs);
  pop();
}
export {
  _page as default
};
