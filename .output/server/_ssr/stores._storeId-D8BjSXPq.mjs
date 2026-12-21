import { __toESM } from "../_runtime.mjs";
import { Button, Route$1, areaById, cn } from "./router-DMUEdJp_.mjs";
import { formatKwacha } from "./matching-OHrGEPk_.mjs";
import { require_react } from "../_libs/react.mjs";
import { Link } from "../_libs/@tanstack/react-router+[2...].mjs";
import { require_jsx_runtime } from "../_libs/react2.mjs";
import { ArrowLeft, Clock, Minus, ShoppingBag } from "../_libs/lucide-react2.mjs";
import { MapPin } from "../_libs/lucide-react10.mjs";
import { Plus } from "../_libs/lucide-react11.mjs";
import { Star } from "../_libs/lucide-react16.mjs";
// node_modules/.nitro/vite/services/ssr/assets/stores._storeId-D8BjSXPq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function StorePage() {
	const { store } = Route$1.useLoaderData();
	const area = areaById(store.areaId);
	const [cart, setCart] = (0, import_react.useState)({});
	const change = (id, d) => setCart((c) => {
		const next = {
			...c,
			[id]: Math.max(0, (c[id] ?? 0) + d)
		};
		if (next[id] === 0) delete next[id];
		return next;
	});
	const items = Object.values(cart).reduce((a, b) => a + b, 0);
	const subtotal = store.products.reduce((sum, p) => sum + (cart[p.id] ?? 0) * p.price, 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("bg-gradient-to-br text-white", store.accent),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-content px-4 py-10 sm:px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/stores",
					className: "inline-flex items-center gap-1 text-sm text-white/80 hover:text-white",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), " All stores"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap items-end gap-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-24 place-items-center rounded-3xl bg-white/15 text-6xl backdrop-blur",
						children: store.emoji
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold uppercase tracking-widest text-white/75",
								children: store.category
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-4xl font-extrabold sm:text-5xl",
								children: store.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex flex-wrap gap-x-4 gap-y-1 text-sm text-white/85",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "size-4 fill-white" }),
											store.rating,
											" (",
											store.reviews,
											" reviews)"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-4" }),
											area?.name,
											", ",
											area?.city
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-4" }), store.openHours]
									})
								]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 max-w-2xl text-white/90",
					children: store.description
				})
			]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto grid max-w-content gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_340px]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			"aria-labelledby": "products-h",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				id: "products-h",
				className: "font-display text-2xl font-bold",
				children: "Products"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-5 grid gap-4 sm:grid-cols-2",
				children: store.products.map((p) => {
					const qty = cart[p.id] ?? 0;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: cn("flex items-center gap-4 rounded-2xl border bg-card p-4 transition-colors", qty > 0 && "border-primary/50 bg-primary/5"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid size-16 shrink-0 place-items-center rounded-2xl bg-muted text-3xl",
								children: p.emoji
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-semibold",
										children: p.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm text-muted-foreground",
										children: [formatKwacha(p.price), p.unit ? ` · ${p.unit}` : ""]
									}),
									p.popular && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mt-1 inline-block rounded-full bg-accent px-2 py-0.5 text-[11px] font-semibold text-accent-foreground",
										children: "Popular"
									})
								]
							}),
							qty === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "icon",
								variant: "outline",
								className: "rounded-full",
								"aria-label": `Add ${p.name}`,
								onClick: () => change(p.id, 1),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {})
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "icon-sm",
										variant: "outline",
										className: "rounded-full",
										"aria-label": `Remove one ${p.name}`,
										onClick: () => change(p.id, -1),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, {})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "w-5 text-center font-semibold",
										"aria-live": "polite",
										children: qty
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "icon-sm",
										className: "rounded-full",
										"aria-label": `Add one more ${p.name}`,
										onClick: () => change(p.id, 1),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {})
									})
								]
							})
						]
					}, p.id);
				})
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
			className: "lg:sticky lg:top-24 lg:self-start",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl border bg-card p-5 shadow-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "flex items-center gap-2 font-display text-xl font-bold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "size-5 text-primary" }), " Your basket"]
					}),
					items === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 rounded-2xl border border-dashed p-6 text-center text-sm text-muted-foreground",
						children: "Add products and a nearby runner will shop them for you."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 space-y-2 text-sm",
						children: store.products.filter((p) => cart[p.id]).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								cart[p.id],
								" × ",
								p.name
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium",
								children: formatKwacha(cart[p.id] * p.price)
							})]
						}, p.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 flex items-center justify-between border-t pt-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm text-muted-foreground",
							children: "Subtotal"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-2xl font-bold",
							children: formatKwacha(subtotal)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: items > 0,
						disabled: items === 0,
						size: "lg",
						className: "mt-4 w-full rounded-xl",
						children: items > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/request",
							search: {
								service: "shopping",
								store: store.id,
								basket: subtotal,
								items
							},
							children: "Send a runner to shop"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Send a runner to shop" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-center text-xs text-muted-foreground",
						children: [
							"Runner fee is calculated from ",
							area?.name,
							" to your address."
						]
					})
				]
			})
		})]
	})] });
}
export { StorePage as component };
