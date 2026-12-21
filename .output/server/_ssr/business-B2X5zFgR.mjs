import { __toESM } from "../_runtime.mjs";
import { Button, areaById, areas, cn } from "./router-DMUEdJp_.mjs";
import { Input } from "./input-D_KmcqgL.mjs";
import { Label } from "./label-CoapjrAo.mjs";
import { Textarea } from "./textarea-wN2xS8Vy.mjs";
import { formatKwacha } from "./matching-OHrGEPk_.mjs";
import { require_react } from "../_libs/react.mjs";
import { require_jsx_runtime } from "../_libs/react2.mjs";
import { Eye, Trash } from "../_libs/lucide-react9.mjs";
import { Plus } from "../_libs/lucide-react11.mjs";
import { Star } from "../_libs/lucide-react16.mjs";
import { toast } from "../_libs/sonner.mjs";
// node_modules/.nitro/vite/services/ssr/assets/business-B2X5zFgR.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var categories = [
	{
		name: "Groceries",
		emoji: "🛒",
		accent: "from-emerald-600 to-teal-800"
	},
	{
		name: "Market",
		emoji: "🧺",
		accent: "from-amber-500 to-orange-700"
	},
	{
		name: "Restaurants",
		emoji: "🍲",
		accent: "from-red-600 to-rose-900"
	},
	{
		name: "Pharmacy",
		emoji: "💊",
		accent: "from-sky-600 to-indigo-800"
	},
	{
		name: "Fashion",
		emoji: "👗",
		accent: "from-fuchsia-600 to-orange-600"
	},
	{
		name: "Hardware",
		emoji: "🔧",
		accent: "from-stone-600 to-stone-900"
	},
	{
		name: "Electronics",
		emoji: "🔌",
		accent: "from-violet-600 to-slate-900"
	}
];
function BusinessPage() {
	const [name, setName] = (0, import_react.useState)("");
	const [cat, setCat] = (0, import_react.useState)("Groceries");
	const [areaId, setAreaId] = (0, import_react.useState)("east-park");
	const [hours, setHours] = (0, import_react.useState)("08:00 – 18:00");
	const [description, setDescription] = (0, import_react.useState)("");
	const [products, setProducts] = (0, import_react.useState)([{
		id: 1,
		name: "",
		price: "",
		unit: ""
	}]);
	const [errors, setErrors] = (0, import_react.useState)({});
	const meta = categories.find((c) => c.name === cat);
	const area = areaById(areaId);
	const validProducts = products.filter((p) => p.name.trim() && Number(p.price) > 0);
	const update = (id, patch) => setProducts((ps) => ps.map((p) => p.id === id ? {
		...p,
		...patch
	} : p));
	function submit(e) {
		e.preventDefault();
		const errs = {};
		if (name.trim().length < 2) errs.name = "Enter your store name";
		if (description.trim().length < 10) errs.description = "Tell buyers a little about your store (10+ characters)";
		if (validProducts.length === 0) errs.products = "Add at least one product with a name and price";
		setErrors(errs);
		if (Object.keys(errs).length) return;
		toast.success(`${name} is ready for review`, { description: "Store accounts go live once accounts and storage are switched on in the next milestone." });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-content px-4 py-10 sm:px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-semibold uppercase tracking-widest text-primary",
				children: "For business"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-1 font-display text-4xl font-bold sm:text-5xl",
				children: "Put your store on Tuma"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-xl text-muted-foreground",
				children: "Create a store page, list your products and prices, and let Tuma runners deliver to buyers across town. No delivery fleet needed."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 grid gap-10 lg:grid-cols-[1fr_380px]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: submit,
					noValidate: true,
					className: "space-y-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Store name",
								error: errors.name,
								htmlFor: "sname",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "sname",
									value: name,
									onChange: (e) => setName(e.target.value),
									placeholder: "e.g. Mama Bupe's Kitchen",
									"aria-invalid": !!errors.name
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Location",
								htmlFor: "sarea",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									id: "sarea",
									value: areaId,
									onChange: (e) => setAreaId(e.target.value),
									className: "h-9 w-full rounded-md border bg-card px-3 text-sm",
									children: areas.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: a.id,
										children: [
											a.name,
											", ",
											a.city
										]
									}, a.id))
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
							className: "mb-2 text-sm font-medium",
							children: "What do you sell?"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-pressed": cat === c.name,
								onClick: () => setCat(c.name),
								className: cn("rounded-full border px-3 py-1.5 text-sm", cat === c.name ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:bg-muted"),
								children: [
									c.emoji,
									" ",
									c.name
								]
							}, c.name))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 sm:grid-cols-[1fr_200px]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Description",
								error: errors.description,
								htmlFor: "sdesc",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									id: "sdesc",
									rows: 3,
									value: description,
									onChange: (e) => setDescription(e.target.value),
									placeholder: "What makes your store special?",
									"aria-invalid": !!errors.description
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Opening hours",
								htmlFor: "shours",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "shours",
									value: hours,
									onChange: (e) => setHours(e.target.value)
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
							className: "space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
									className: "text-sm font-medium",
									children: "Products & prices"
								}),
								products.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-[1fr_110px_110px_auto] gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											"aria-label": `Product ${i + 1} name`,
											placeholder: "Product name",
											value: p.name,
											onChange: (e) => update(p.id, { name: e.target.value })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											"aria-label": `Product ${i + 1} price in kwacha`,
											placeholder: "Price (K)",
											inputMode: "decimal",
											value: p.price,
											onChange: (e) => update(p.id, { price: e.target.value.replace(/[^\d.]/g, "") })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											"aria-label": `Product ${i + 1} unit`,
											placeholder: "Unit",
											value: p.unit,
											onChange: (e) => update(p.id, { unit: e.target.value })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											type: "button",
											variant: "ghost",
											size: "icon",
											"aria-label": `Remove product ${i + 1}`,
											disabled: products.length === 1,
											onClick: () => setProducts((ps) => ps.filter((x) => x.id !== p.id)),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash, {})
										})
									]
								}, p.id)),
								errors.products && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-destructive",
									children: errors.products
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "button",
									variant: "outline",
									size: "sm",
									className: "rounded-full",
									onClick: () => setProducts((ps) => [...ps, {
										id: Date.now(),
										name: "",
										price: "",
										unit: ""
									}]),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), " Add product"]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							size: "lg",
							className: "rounded-xl",
							children: "Create store account"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "lg:sticky lg:top-24 lg:self-start",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mb-3 flex items-center gap-2 text-sm font-semibold text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "size-4" }), " Live preview"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "overflow-hidden rounded-3xl border bg-card shadow-lg",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: cn("grid h-32 place-items-center bg-gradient-to-br text-5xl", meta.accent),
							children: meta.emoji
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-xl font-bold",
										children: name || "Your store name"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1 text-sm font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "size-3.5 fill-primary text-primary" }), "New"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: description || "Your description appears here."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [
										cat,
										" · ",
										area?.name,
										", ",
										area?.city,
										" · ",
										hours
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-3 space-y-2 border-t pt-3 text-sm",
									children: validProducts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
										className: "text-muted-foreground",
										children: "Products you add show here"
									}) : validProducts.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [p.name, p.unit ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-muted-foreground",
											children: [" · ", p.unit]
										}) : null] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold",
											children: formatKwacha(Number(p.price))
										})]
									}, p.id))
								})
							]
						})]
					})]
				})]
			})
		]
	});
}
function Field({ label, error, htmlFor, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				htmlFor,
				children: label
			}),
			children,
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-destructive",
				children: error
			})
		]
	});
}
export { BusinessPage as component };
