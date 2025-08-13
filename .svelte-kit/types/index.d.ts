type DynamicRoutes = {
	"/product/[id]": { id: string }
};

type Layouts = {
	"/": { id?: string };
	"/mypage": undefined;
	"/product": { id?: string };
	"/product/[id]": { id: string }
};

export type RouteId = "/" | "/mypage" | "/product" | "/product/[id]";

export type RouteParams<T extends RouteId> = T extends keyof DynamicRoutes ? DynamicRoutes[T] : Record<string, never>;

export type LayoutParams<T extends RouteId> = Layouts[T] | Record<string, never>;

export type Pathname = "/" | "/mypage" | "/product" | `/product/${string}` & {};

export type ResolvedPathname = `${"" | `/${string}`}${Pathname}`;

export type Asset = "/favicon.png";