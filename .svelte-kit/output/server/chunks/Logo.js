import { P as attr_class, D as attr, Q as stringify } from "./index2.js";
function Logo($$payload, $$props) {
  let { size = "md", showText = true, class: className = "" } = $$props;
  const sizes = {
    sm: { logo: 32, text: "text-lg" },
    md: { logo: 40, text: "text-2xl" },
    lg: { logo: 56, text: "text-4xl" }
  };
  const config = sizes[size];
  $$payload.out.push(`<div${attr_class(`flex items-center space-x-2 ${stringify(className)}`)}><svg${attr("width", config.logo)}${attr("height", config.logo)} viewBox="0 0 100 100" class="flex-shrink-0" aria-label="누맹빵 로고"><circle cx="50" cy="50" r="48" fill="url(#warmGradient)" stroke="#654321" stroke-width="2"></circle><ellipse cx="50" cy="55" rx="30" ry="20" fill="#D2691E" opacity="0.9"></ellipse><ellipse cx="50" cy="50" rx="28" ry="18" fill="#DAA520"></ellipse><ellipse cx="48" cy="47" rx="20" ry="12" fill="#F7E7CE" opacity="0.8"></ellipse><circle cx="45" cy="45" r="3" fill="#F5F5DC" opacity="0.9"></circle><circle cx="55" cy="48" r="2" fill="#F5F5DC" opacity="0.7"></circle><circle cx="50" cy="42" r="2.5" fill="#F5F5DC" opacity="0.8"></circle><g opacity="0.6"><path d="M42 35 Q44 30 42 25 Q40 30 42 35" fill="none" stroke="#DAA520" stroke-width="2" stroke-linecap="round"><animate attributeName="opacity" values="0.3;0.8;0.3" dur="2s" repeatCount="indefinite"></animate></path><path d="M50 33 Q52 28 50 23 Q48 28 50 33" fill="none" stroke="#DAA520" stroke-width="2" stroke-linecap="round"><animate attributeName="opacity" values="0.8;0.3;0.8" dur="2.5s" repeatCount="indefinite"></animate></path><path d="M58 35 Q60 30 58 25 Q56 30 58 35" fill="none" stroke="#DAA520" stroke-width="2" stroke-linecap="round"><animate attributeName="opacity" values="0.4;0.9;0.4" dur="3s" repeatCount="indefinite"></animate></path></g><g transform="translate(72, 25)"><path d="M8 6C8 3.79 6.21 2 4 2S0 3.79 0 6c0 1.5 1.5 4 4 6 2.5-2 4-4.5 4-6z" fill="#dc2626" opacity="0.8"><animateTransform attributeName="transform" attributeType="XML" type="scale" values="1;1.2;1" dur="3s" repeatCount="indefinite"></animateTransform></path></g><defs><radialGradient id="warmGradient" cx="0.3" cy="0.3"><stop offset="0%" stop-color="#F5F5DC"></stop><stop offset="100%" stop-color="#D2691E"></stop></radialGradient></defs></svg> `);
  if (showText) {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`<span${attr_class(`font-bold text-traditional-darkbrown ${stringify(config.text)} tracking-tight font-serif`)}>누맹빵</span>`);
  } else {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]--></div>`);
}
export {
  Logo as L
};
