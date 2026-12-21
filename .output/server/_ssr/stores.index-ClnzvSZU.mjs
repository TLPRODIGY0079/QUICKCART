import { __toESM } from "../_runtime.mjs";
import { Input } from "./input-D_KmcqgL.mjs";
import { Button, areaById, cn, stores } from "./router-DMUEdJp_.mjs";
import { require_react } from "../_libs/react.mjs";
import { Link } from "../_libs/@tanstack/react-router+[2...].mjs";
import { require_jsx_runtime } from "../_libs/react2.mjs";
import { Search } from "../_libs/lucide-react12.mjs";
import { Star } from "../_libs/lucide-react16.mjs";
// node_modules/.nitro/vite/services/ssr/assets/stores.index-ClnzvSZU.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var categories = [
	"All",
	"Groceries",
	"Market",
	"Restaurants",
	"Pharmacy",
	"Fashion",
	"Hardware",
	"Electronics"
];
var cities = [
	"All towns",
	"Lusaka",
	"Kitwe",
	"Ndola",
	"Livingstone"
];
function StoresPage() {
	const [q, setQ] = (0, import_react.useState)("");
	const [cat, setCat] = (0, import_react.useState)("All");
	const [city, setCity] = (0, import_react.useState)("All towns");
	const results = (0, import_react.useMemo)(() => {
		const term = q.trim().toLowerCase();
		return stores.filter((s) => {
			if (cat !== "All" && s.category !== cat) return false;
			if (city !== "All towns" && areaById(s.areaId)?.city !== city) return false;
			if (!term) return true;
			return s.name.toLowerCase().includes(term) || s.products.some((p) => p.name.toLowerCase().includes(term));
		});
	}, [
		q,
		cat,
		city
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-content px-4 py-10 sm:px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-semibold uppercase tracking-widest text-primary",
				children: "Stores"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-1 font-display text-4xl font-bold sm:text-5xl",
				children: "Shop from anywhere in Zambia"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-xl text-muted-foreground",
				children: "Browse what local shops, stalls and restaurants have in stock. A runner nearby buys it and brings it to your door."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 flex flex-col gap-3 md:flex-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "relative flex-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sr-only",
							children: "Search stores or products"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
							className: "absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground",
							"aria-hidden": true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: q,
							onChange: (e) => setQ(e.target.value),
							placeholder: "Search kapenta, mealie meal, paracetamol…",
							className: "h-11 rounded-xl bg-card pl-9"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					"aria-label": "Town",
					value: city,
					onChange: (e) => setCity(e.target.value),
					className: "h-11 rounded-xl border bg-card px-3 text-sm",
					children: cities.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: c }, c))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 flex flex-wrap gap-2",
				children: categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-pressed": cat === c,
					onClick: () => setCat(c),
					className: cn("rounded-full border px-3 py-1.5 text-sm font-medium", cat === c ? "border-foreground bg-foreground text-background" : "bg-card hover:bg-muted"),
					children: c
				}, c))
			}),
			results.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-12 rounded-3xl border border-dashed p-12 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-xl font-bold",
						children: "No stores match yet"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-muted-foreground",
						children: "Can't find it? Send a runner to buy it anywhere with “Shop & deliver”."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						className: "mt-5 rounded-full",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/request",
							search: { service: "shopping" },
							children: "Send a shopper"
						})
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
				children: results.map((s) => {
					const area = areaById(s.areaId);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/stores/$storeId",
						params: { storeId: s.id },
						className: "group block overflow-hidden rounded-3xl border bg-card transition-all hover:-translate-y-1 hover:shadow-xl motion-reduce:transition-none",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: cn("relative grid h-36 place-items-center bg-gradient-to-br text-6xl", s.accent),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "transition-transform group-hover:scale-110 motion-reduce:transition-none",
								children: s.emoji
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute left-3 top-3 rounded-full bg-black/30 px-2.5 py-0.5 text-xs font-semibold text-white backdrop-blur",
								children: s.category
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-lg font-bold",
										children: s.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex shrink-0 items-center gap-1 text-sm font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
											className: "size-3.5 fill-primary text-primary",
											"aria-hidden": true
										}), s.rating]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "line-clamp-2 text-sm text-muted-foreground",
									children: s.description
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [
										area?.name,
										", ",
										area?.city,
										" · ",
										s.openHours
									]
								})
							]
						})]
					}) }, s.id);
				})
			})
		]
	});
}
export { StoresPage as component };
