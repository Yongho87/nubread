import { I as head, J as store_get, K as escape_html, M as unsubscribe_stores, B as pop, z as push } from "../../../chunks/index2.js";
import { u as user } from "../../../chunks/auth.js";
import "@sveltejs/kit/internal";
import "../../../chunks/exports.js";
import "../../../chunks/utils.js";
import "clsx";
import "../../../chunks/state.svelte.js";
function _page($$payload, $$props) {
  push();
  var $$store_subs;
  head($$payload, ($$payload2) => {
    $$payload2.title = `<title>마이페이지 - 누맹빵</title>`;
  });
  $$payload.out.push(`<div class="min-h-screen bg-traditional-cream py-8"><div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-8"><h1 class="text-4xl font-bold text-traditional-darkbrown mb-4 font-serif">마이페이지</h1> <div class="text-4xl mb-4">👤</div> `);
  if (store_get($$store_subs ??= {}, "$user", user)) {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`<p class="text-xl text-traditional-brown">안녕하세요, ${escape_html(store_get($$store_subs ??= {}, "$user", user).name)}님!</p>`);
  } else {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]--></div> `);
  {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`<div class="text-center py-12"><div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-traditional-brown"></div> <p class="mt-4 text-traditional-darkbrown">정보를 불러오는 중...</p></div>`);
  }
  $$payload.out.push(`<!--]--></div></div>`);
  if ($$store_subs) unsubscribe_stores($$store_subs);
  pop();
}
export {
  _page as default
};
