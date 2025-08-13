import { O as ensure_array_like, P as attr_class, K as escape_html, Q as stringify, R as attr_style, D as attr, B as pop, z as push, J as store_get, I as head, M as unsubscribe_stores } from "../../chunks/index2.js";
import { L as Logo } from "../../chunks/Logo.js";
import "@sveltejs/kit/internal";
import "../../chunks/exports.js";
import "../../chunks/utils.js";
import "../../chunks/state.svelte.js";
import { g as getProductReviewSummary, a as getStarDisplay, c as cart, s as showToast, t as toastType, b as toastMessage } from "../../chunks/reviews.js";
import "clsx";
function html(value) {
  var html2 = String(value);
  var open = "<!---->";
  return open + html2 + "<!---->";
}
function Hero($$payload, $$props) {
  push();
  let { title, subtitle, ctaText = "제품 보러가기", ctaAction } = $$props;
  const backgrounds = [
    {
      emoji: "👨‍🍳",
      name: "빵굽는 모습",
      gradient: "from-amber-100 via-yellow-50 to-orange-100",
      description: "정성스럽게 빵을 굽고 있는 모습"
    },
    {
      emoji: "🍞",
      name: "갓 구운 빵",
      gradient: "from-yellow-100 via-amber-50 to-yellow-100",
      description: "따뜻하고 맛있는 갓 구운 빵들"
    },
    {
      emoji: "🐄",
      name: "신선한 우유",
      gradient: "from-blue-50 via-white to-blue-100",
      description: "신선한 우유와 자연의 정취"
    }
  ];
  let currentBackgroundIndex = 0;
  let fadeClass = "opacity-100";
  const currentBackground = backgrounds[currentBackgroundIndex];
  const each_array = ensure_array_like(Array(6));
  const each_array_1 = ensure_array_like(backgrounds);
  $$payload.out.push(`<section id="home" class="py-20 relative min-h-screen flex items-center overflow-hidden"><div${attr_class(`absolute inset-0 z-0 bg-gradient-to-br ${stringify(currentBackground.gradient)} hero-background-transition ${stringify(fadeClass)}`)}><div class="absolute inset-0 flex items-center justify-center opacity-5"><div class="text-[40rem] leading-none select-none pointer-events-none transform rotate-12 transition-all duration-1000">${escape_html(currentBackground.emoji)}</div></div> <div class="absolute inset-0 overflow-hidden"><!--[-->`);
  for (let i = 0, $$length = each_array.length; i < $$length; i++) {
    each_array[i];
    $$payload.out.push(`<div class="absolute text-6xl opacity-10 floating-emoji pointer-events-none"${attr_style(` top: ${stringify(Math.random() * 80 + 10)}%; left: ${stringify(Math.random() * 80 + 10)}%; animation-delay: ${stringify(i * 0.8)}s; `)}>${escape_html(currentBackground.emoji)}</div>`);
  }
  $$payload.out.push(`<!--]--></div> <div class="absolute inset-0 opacity-5" style="background-image: url(&quot;data:image/svg+xml,&lt;svg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'>&lt;g fill='%23654321' fill-rule='evenodd'>&lt;path d='M30 30c11.046 0 20-8.954 20-20S41.046-10 30-10s-20 8.954-20 20 8.954 20 20 20zm0-38c9.941 0 18 8.059 18 18s-8.059 18-18 18-18-8.059-18-18 8.059-18 18-18z'/>&lt;/g>&lt;/svg>&quot;); background-size: 60px 60px;"></div></div> <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"><div class="text-center"><div class="mb-8 flex justify-center"><div class="transform hover:scale-110 transition-transform duration-300">`);
  Logo($$payload, { size: "lg", class: "filter drop-shadow-2xl" });
  $$payload.out.push(`<!----></div></div> <h1 class="text-5xl md:text-6xl font-bold text-traditional-darkbrown mb-6 font-serif drop-shadow-sm">${escape_html(title)}</h1> <p class="text-xl md:text-2xl text-traditional-brown mb-8 font-medium leading-relaxed drop-shadow-sm">${html(subtitle)}</p> `);
  if (ctaAction) {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`<button class="bg-traditional-brown hover:bg-traditional-darkbrown text-traditional-cream font-bold py-4 px-10 rounded-lg text-lg transition duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 border-2 border-traditional-darkbrown backdrop-blur-smooth">${escape_html(ctaText)}</button>`);
  } else {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]--> <div class="mt-8 flex justify-center space-x-2"><!--[-->`);
  for (let index = 0, $$length = each_array_1.length; index < $$length; index++) {
    each_array_1[index];
    $$payload.out.push(`<button${attr_class(`w-3 h-3 rounded-full transition-all duration-300 ${stringify(index === currentBackgroundIndex ? "bg-traditional-darkbrown scale-125" : "bg-white bg-opacity-50 hover:bg-opacity-80")}`)}${attr("aria-label", `배경 ${stringify(index + 1)}번으로 변경`)}></button>`);
  }
  $$payload.out.push(`<!--]--></div></div></div></section>`);
  pop();
}
function Section($$payload, $$props) {
  let {
    id,
    title,
    subtitle = "",
    emoji = "",
    bgClass = "bg-white",
    children
  } = $$props;
  $$payload.out.push(`<section${attr("id", id)}${attr_class(`py-20 ${stringify(bgClass)}`)}><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-16"><h2 class="text-4xl font-bold text-traditional-darkbrown mb-6 font-serif">${escape_html(title)}</h2> `);
  if (emoji) {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`<div class="text-6xl mb-8">${escape_html(emoji)}</div>`);
  } else {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]--> `);
  if (subtitle) {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`<p class="text-xl text-traditional-brown">${escape_html(subtitle)}</p>`);
  } else {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]--></div> `);
  children($$payload);
  $$payload.out.push(`<!----></div></section>`);
}
function ProductCard($$payload, $$props) {
  push();
  let { product } = $$props;
  let reviewSummary = getProductReviewSummary(product.id);
  let isAdding = false;
  $$payload.out.push(`<div class="card-3d"><div class="card-inner bg-white rounded-lg shadow-lg overflow-hidden relative cursor-pointer hover:shadow-xl transition-all duration-300" role="button" tabindex="0"><div class="p-8 text-center relative z-10"><div class="text-6xl mb-4 transition-transform duration-300 hover:scale-110">${escape_html(product.image)}</div> <h3 class="text-xl font-semibold text-traditional-brown mb-2 font-serif">${escape_html(product.name)}</h3> <p class="text-traditional-darkbrown mb-2">${escape_html(product.description)}</p> `);
  if (reviewSummary.totalReviews > 0) {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`<div class="flex items-center justify-center space-x-2 mb-4"><div class="text-yellow-400 text-sm">${escape_html(getStarDisplay(reviewSummary.averageRating))}</div> <span class="text-sm text-gray-600">${escape_html(reviewSummary.averageRating)} (${escape_html(reviewSummary.totalReviews)}개 리뷰)</span></div>`);
  } else {
    $$payload.out.push("<!--[!-->");
    $$payload.out.push(`<div class="text-sm text-gray-400 mb-4">아직 리뷰가 없어요</div>`);
  }
  $$payload.out.push(`<!--]--> <div class="flex justify-between items-center"><span class="text-2xl font-bold text-traditional-darkbrown">${escape_html(product.price.toLocaleString())}원</span> <button${attr_class(`cart-btn ${stringify("")} relative z-20`)}${attr("disabled", isAdding, true)} type="button"${attr("aria-label", `${product.name} 장바구니에 담기`)}>`);
  {
    $$payload.out.push("<!--[!-->");
    $$payload.out.push(`🛒 장바구니 담기`);
  }
  $$payload.out.push(`<!--]--></button></div></div> <div class="absolute top-4 right-4 bg-traditional-beige text-traditional-brown px-2 py-1 rounded-full text-xs opacity-70 hover:opacity-100 transition-opacity border border-traditional-brown">클릭해서 상세보기</div></div></div>`);
  pop();
}
function CartItem($$payload, $$props) {
  push();
  let { item } = $$props;
  $$payload.out.push(`<div class="flex items-center justify-between bg-white p-4 rounded-lg border border-traditional-brown"><div class="flex items-center space-x-4"><span class="text-2xl">${escape_html(item.image)}</span> <div><h4 class="font-semibold text-traditional-brown">${escape_html(item.name)}</h4> <p class="text-traditional-darkbrown">${escape_html(item.price.toLocaleString())}원</p></div></div> <div class="flex items-center space-x-4"><div class="flex items-center space-x-2"><button class="bg-traditional-cream hover:bg-traditional-beige text-traditional-brown w-8 h-8 rounded-full flex items-center justify-center border border-traditional-brown">-</button> <span class="w-8 text-center font-semibold text-traditional-darkbrown">${escape_html(item.quantity)}</span> <button class="bg-traditional-cream hover:bg-traditional-beige text-traditional-brown w-8 h-8 rounded-full flex items-center justify-center border border-traditional-brown">+</button></div> <span class="font-semibold text-traditional-brown min-w-[80px] text-right">${escape_html((item.price * item.quantity).toLocaleString())}원</span> <button class="text-red-600 hover:text-red-800 font-semibold px-2 py-1 border border-red-600 rounded hover:bg-red-50 transition-colors">삭제</button></div></div>`);
  pop();
}
function _page($$payload, $$props) {
  push();
  var $$store_subs;
  let cartLength, totalItems, totalPrice;
  const products = [
    {
      id: 1,
      name: "크루아상",
      price: 3500,
      image: "🥐",
      description: "버터향이 풍부한 프랑스식 크루아상"
    },
    {
      id: 2,
      name: "바게트",
      price: 4e3,
      image: "🥖",
      description: "겉은 바삭하고 속은 부드러운 전통 바게트"
    },
    {
      id: 3,
      name: "식빵",
      price: 5e3,
      image: "🍞",
      description: "매일 아침을 달콤하게 만들어주는 부드러운 식빵"
    },
    {
      id: 4,
      name: "도넛",
      price: 2500,
      image: "🍩",
      description: "달콤한 글레이즈가 올라간 수제 도넛"
    },
    {
      id: 5,
      name: "머핀",
      price: 3e3,
      image: "🧁",
      description: "블루베리가 가득한 촉촉한 머핀"
    },
    {
      id: 6,
      name: "프레첼",
      price: 2800,
      image: "🥨",
      description: "짭짤한 소금이 올라간 독일식 프레첼"
    }
  ];
  function scrollToProducts() {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  }
  cartLength = store_get($$store_subs ??= {}, "$cart", cart).length;
  totalItems = store_get($$store_subs ??= {}, "$cart", cart).reduce((sum, item) => sum + item.quantity, 0);
  totalPrice = store_get($$store_subs ??= {}, "$cart", cart).reduce((sum, item) => sum + item.price * item.quantity, 0);
  head($$payload, ($$payload2) => {
    $$payload2.title = `<title>누맹빵 - 수제 빵집</title>`;
    $$payload2.out.push(`<meta name="description" content="다양한 종류의 수제 빵을 온라인으로 판매하는 포근한 분위기의 빵집"/>`);
  });
  Hero($$payload, {
    title: "누맹빵",
    subtitle: "정성스럽게 만든 수제 빵으로<br>여러분의 하루를 달콤하게 시작하세요",
    ctaAction: scrollToProducts
  });
  $$payload.out.push(`<!----> <section id="about" class="py-20 bg-white"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-16"><h2 class="text-4xl font-bold text-traditional-darkbrown mb-6 font-serif">누맹빵 이야기</h2> <div class="text-6xl mb-8">👨‍🍳</div></div> <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"><div><h3 class="text-2xl font-semibold text-traditional-brown mb-4 font-serif">정성스런 수제 빵</h3> <p class="text-traditional-darkbrown mb-6 leading-relaxed">매일 새벽부터 신선한 재료로 직접 반죽하고 구워내는 우리의 빵은 
          단순히 배를 채우는 음식이 아닙니다. 
          하나하나 정성을 담아 만들어 여러분께 전하는 마음입니다.</p> <h3 class="text-2xl font-semibold text-traditional-brown mb-4 font-serif">엄선된 재료</h3> <p class="text-traditional-darkbrown mb-6 leading-relaxed">최고급 밀가루와 신선한 버터, 그리고 자연 발효 효모를 사용하여 
          깊은 맛과 향을 자랑하는 빵을 만들어냅니다.</p></div> <div class="text-center"><div class="bg-traditional-beige p-8 rounded-lg border border-traditional-brown"><div class="text-8xl mb-4">🥖</div> <h4 class="text-xl font-semibold text-traditional-brown mb-2 font-serif">매일 신선하게</h4> <p class="text-traditional-darkbrown">오전 6시부터 갓 구워낸<br/> 따뜻하고 신선한 빵들을<br/> 만나보세요</p></div></div></div></div></section> `);
  Section($$payload, {
    id: "products",
    title: "인기 제품",
    subtitle: "매일 정성스럽게 만든 우리의 자랑스러운 빵들",
    bgClass: "bg-traditional-beige",
    children: ($$payload2) => {
      const each_array = ensure_array_like(products);
      $$payload2.out.push(`<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"><!--[-->`);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let product = each_array[$$index];
        ProductCard($$payload2, { product });
      }
      $$payload2.out.push(`<!--]--></div>`);
    }
  });
  $$payload.out.push(`<!----> `);
  Section($$payload, {
    id: "cart",
    title: `장바구니 ${totalItems > 0 ? `(${totalItems})` : ""}`,
    emoji: "🛒",
    children: ($$payload2) => {
      if (cartLength === 0) {
        $$payload2.out.push("<!--[-->");
        $$payload2.out.push(`<div class="text-center py-12"><div class="text-6xl mb-4">🍞</div> <p class="text-xl text-traditional-darkbrown mb-4">장바구니가 비어있습니다</p> <p class="text-traditional-brown">맛있는 빵을 담아보세요!</p></div>`);
      } else {
        $$payload2.out.push("<!--[!-->");
        const each_array_1 = ensure_array_like(store_get($$store_subs ??= {}, "$cart", cart));
        $$payload2.out.push(`<div class="max-w-4xl mx-auto"><div class="bg-traditional-beige rounded-lg p-6 border border-traditional-brown"><div class="space-y-4 mb-6"><!--[-->`);
        for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
          let item = each_array_1[$$index_1];
          CartItem($$payload2, {
            item
          });
        }
        $$payload2.out.push(`<!--]--></div> <div class="border-t border-traditional-brown pt-6"><div class="flex justify-between items-center mb-6"><span class="text-xl font-semibold text-traditional-brown">총 ${escape_html(totalItems)}개 상품</span> <span class="text-2xl font-bold text-traditional-darkbrown">총 ${escape_html(totalPrice.toLocaleString())}원</span></div> <div class="flex space-x-4"><button class="flex-1 btn-secondary">장바구니 비우기</button> <button class="flex-1 btn-primary">주문하기</button></div></div></div></div>`);
      }
      $$payload2.out.push(`<!--]-->`);
    }
  });
  $$payload.out.push(`<!----> <section class="py-20 bg-gradient-to-r from-traditional-beige to-traditional-cream"><div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"><h2 class="text-4xl font-bold text-traditional-darkbrown mb-6 font-serif">방문해주세요</h2> <div class="text-4xl mb-6">🏪</div> <div class="bg-white rounded-lg p-8 shadow-lg border border-traditional-brown"><div class="grid grid-cols-1 md:grid-cols-2 gap-8"><div><h3 class="text-xl font-semibold text-traditional-brown mb-4 font-serif">매장 정보</h3> <p class="text-traditional-darkbrown mb-2">📍 서울시 강남구 테헤란로 123</p> <p class="text-traditional-darkbrown mb-2">📞 02-1234-5678</p> <p class="text-traditional-darkbrown">📧 info@numaengbread.co.kr</p></div> <div><h3 class="text-xl font-semibold text-traditional-brown mb-4 font-serif">영업시간</h3> <p class="text-traditional-darkbrown mb-2">월-금: 오전 7시 - 오후 8시</p> <p class="text-traditional-darkbrown mb-2">토-일: 오전 8시 - 오후 7시</p> <p class="text-traditional-darkbrown">공휴일: 오전 9시 - 오후 6시</p></div></div></div></div></section> `);
  if (store_get($$store_subs ??= {}, "$showToast", showToast)) {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`<div class="fixed bottom-4 right-4 z-50 transform transition-all duration-300 ease-in-out"><div${attr_class(`${stringify(store_get($$store_subs ??= {}, "$toastType", toastType) === "success" ? "bg-green-500" : "bg-red-500")} text-white px-6 py-3 rounded-lg shadow-lg flex items-center space-x-2`)}><span class="text-xl">${escape_html(store_get($$store_subs ??= {}, "$toastType", toastType) === "success" ? "✅" : "❌")}</span> <span class="font-medium">${escape_html(store_get($$store_subs ??= {}, "$toastMessage", toastMessage))}</span></div></div>`);
  } else {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]-->`);
  if ($$store_subs) unsubscribe_stores($$store_subs);
  pop();
}
export {
  _page as default
};
