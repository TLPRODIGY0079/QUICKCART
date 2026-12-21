import { __toESM } from "../_runtime.mjs";
import { require_react } from "../_libs/react.mjs";
import { HeadContent, Link, Scripts, createFileRoute, createRootRoute, createRouter, lazyRouteComponent, useNavigate, useRouterState } from "../_libs/@tanstack/react-router+[2...].mjs";
import { notFound, useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { require_jsx_runtime } from "../_libs/react2.mjs";
import { clsx, cva } from "../_libs/class-variance-authority+clsx.mjs";
import { twMerge } from "../_libs/tailwind-merge.mjs";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger, Slot } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { Analytics } from "../_libs/vercel__analytics.mjs";
import { CircleCheck, Info, LoaderCircle, Menu, OctagonX, TriangleAlert, X } from "../_libs/lucide-react.mjs";
import { Toaster } from "../_libs/sonner.mjs";
import { TooltipProvider as TooltipProvider$1 } from "../_libs/radix-ui__react-tooltip.mjs";
import { _enum, number, object, string } from "../_libs/zod.mjs";
// node_modules/.nitro/vite/services/ssr/assets/sb-DmkFRVB1.js
var supabaseConfigured = Boolean(void 0);
var SESSION_KEY = "tuma.session";
var current = null;
var loaded = false;
var listeners = /* @__PURE__ */ new Set();
function read() {
	try {
		const raw = localStorage.getItem(SESSION_KEY);
		return raw ? JSON.parse(raw) : null;
	} catch {
		return null;
	}
}
function write(s) {
	current = s;
	try {
		if (s) localStorage.setItem(SESSION_KEY, JSON.stringify(s));
		else localStorage.removeItem(SESSION_KEY);
	} catch {}
	listeners.forEach((l) => l());
}
function loadSession() {
	if (!loaded && typeof window !== "undefined") {
		loaded = true;
		current = read();
	}
	return current;
}
var getSession = () => current;
function syncFromStorage() {
	current = read();
	listeners.forEach((l) => l());
}
function subscribe(l) {
	listeners.add(l);
	return () => {
		listeners.delete(l);
	};
}
var toSession = (j) => ({
	access_token: j.access_token,
	refresh_token: j.refresh_token,
	expires_at: j.expires_at ?? Math.floor(Date.now() / 1e3) + (j.expires_in ?? 3600),
	user: j.user
});
async function authCall(path, body, token) {
	throw new Error("The app is not connected to Supabase yet.");
}
async function signInWithPassword(email, password) {
	write(toSession(await authCall("token?grant_type=password", {
		email,
		password
	})));
}
/** Returns { confirmed:false } when the project requires email confirmation. */
async function signUp(email, password, data) {
	const j = await authCall("signup", {
		email,
		password,
		data
	});
	if (j.access_token) {
		write(toSession(j));
		return { confirmed: true };
	}
	return { confirmed: false };
}
async function signOut() {
	const s = current;
	if (s && !s.demo && supabaseConfigured) try {
		await authCall("logout", {}, s.access_token);
	} catch {}
	write(null);
}
/** Lets you click around without a Supabase project. Nothing is saved on a server. */
function startDemo() {
	write({
		access_token: "demo",
		refresh_token: "demo",
		expires_at: 4102444800,
		demo: true,
		user: {
			id: "demo-user",
			email: "demo@example.com",
			user_metadata: { full_name: "Demo user" }
		}
	});
}
async function api(base, path, init = {}) {
	throw new Error("The app is not connected to Supabase yet.");
}
/** PostgREST: select('jobs?select=*&status=eq.open') */
var select = (query) => api("rest/v1", query);
var insert = (table, row) => api("rest/v1", table, {
	method: "POST",
	json: row,
	headers: { Prefer: "return=representation" }
});
var rpc = (name, args = {}) => api("rest/v1/rpc", name, {
	method: "POST",
	json: args
});
/** Uploads an image to a storage bucket and returns its object path. */
async function uploadImage(bucket, folder, file) {
	if (!/^image\/(jpeg|png|webp)$/.test(file.type)) throw new Error("Please choose a JPG, PNG or WebP photo");
	if (file.size > 5242880) throw new Error("Photo must be under 5 MB");
	const ext = file.type.split("/")[1];
	const path = `${folder}/${crypto.randomUUID()}.${ext}`;
	await api("storage/v1/object", `${bucket}/${path}`, {
		method: "POST",
		body: file,
		headers: { "Content-Type": file.type }
	});
	return path;
}
// node_modules/.nitro/vite/services/ssr/assets/fixtures-CMf9o_p3.js
var services = [
	{
		id: "shopping",
		name: "Shop & deliver",
		tagline: "A runner buys it for you, from any shop or market.",
		icon: "ShoppingBasket",
		basePrice: 35,
		perKm: 6,
		vehicles: [
			"motorbike",
			"car",
			"bicycle",
			"on-foot"
		],
		example: "Groceries from Shoprite Manda Hill, fresh kapenta from Soweto Market"
	},
	{
		id: "parcel",
		name: "Parcels & drop-offs",
		tagline: "Send documents, packages or forgotten keys across town.",
		icon: "Package",
		basePrice: 30,
		perKm: 5,
		vehicles: [
			"motorbike",
			"bicycle",
			"car",
			"van"
		],
		example: "Contracts to an office on Cairo Road, a gift to Kitwe"
	},
	{
		id: "school",
		name: "School pickups",
		tagline: "Verified, background-checked drivers collect your kids.",
		icon: "Backpack",
		basePrice: 80,
		perKm: 8,
		vehicles: ["car"],
		needsVerifiedRunner: true,
		example: "Daily 14:30 pickup from Lusaka International Community School"
	},
	{
		id: "airport",
		name: "Airport pickups",
		tagline: "Meet-and-greet at KKIA, Simon Mwansa Kapwepwe or Livingstone.",
		icon: "PlaneLanding",
		basePrice: 250,
		perKm: 9,
		vehicles: ["car", "van"],
		needsVerifiedRunner: true,
		example: "Collect a guest from Kenneth Kaunda International, flight ET 873"
	},
	{
		id: "car-service",
		name: "Car servicing runs",
		tagline: "We drive your car to the garage, wait, and bring it back.",
		icon: "Wrench",
		basePrice: 150,
		perKm: 7,
		vehicles: ["on-foot", "motorbike"],
		needsVerifiedRunner: true,
		example: "Take the Hilux for its 60,000 km service at Toyota Zambia"
	},
	{
		id: "errand",
		name: "Anything else",
		tagline: "Queues, bill payments, pharmacy runs: describe it and we match you.",
		icon: "Sparkles",
		basePrice: 40,
		perKm: 6,
		vehicles: [
			"motorbike",
			"car",
			"bicycle",
			"on-foot"
		],
		example: "Collect a prescription, stand in line at PACRA, pay ZESCO tokens"
	}
];
var areas = [
	{
		id: "cairo-road",
		name: "Cairo Road / CBD",
		city: "Lusaka",
		lat: -15.4167,
		lng: 28.2833
	},
	{
		id: "manda-hill",
		name: "Manda Hill",
		city: "Lusaka",
		lat: -15.3975,
		lng: 28.3055
	},
	{
		id: "east-park",
		name: "East Park Mall",
		city: "Lusaka",
		lat: -15.3936,
		lng: 28.3215
	},
	{
		id: "kabulonga",
		name: "Kabulonga",
		city: "Lusaka",
		lat: -15.4186,
		lng: 28.3417
	},
	{
		id: "woodlands",
		name: "Woodlands",
		city: "Lusaka",
		lat: -15.4317,
		lng: 28.3189
	},
	{
		id: "chilenje",
		name: "Chilenje",
		city: "Lusaka",
		lat: -15.4475,
		lng: 28.3228
	},
	{
		id: "ibex-hill",
		name: "Ibex Hill",
		city: "Lusaka",
		lat: -15.4361,
		lng: 28.3722
	},
	{
		id: "roma",
		name: "Roma",
		city: "Lusaka",
		lat: -15.3717,
		lng: 28.3203
	},
	{
		id: "matero",
		name: "Matero",
		city: "Lusaka",
		lat: -15.3756,
		lng: 28.2589
	},
	{
		id: "soweto",
		name: "Soweto Market",
		city: "Lusaka",
		lat: -15.4244,
		lng: 28.2711
	},
	{
		id: "kalingalinga",
		name: "Kalingalinga",
		city: "Lusaka",
		lat: -15.4072,
		lng: 28.3336
	},
	{
		id: "kkia",
		name: "Kenneth Kaunda Intl Airport",
		city: "Lusaka",
		lat: -15.3308,
		lng: 28.4526
	},
	{
		id: "kitwe-cbd",
		name: "Kitwe CBD",
		city: "Kitwe",
		lat: -12.8024,
		lng: 28.2132
	},
	{
		id: "ndola-cbd",
		name: "Ndola CBD",
		city: "Ndola",
		lat: -12.9587,
		lng: 28.6366
	},
	{
		id: "livingstone",
		name: "Livingstone Town",
		city: "Livingstone",
		lat: -17.8419,
		lng: 25.8543
	}
];
var areaById = (id) => areas.find((a) => a.id === id);
var runners = [
	{
		id: "r1",
		name: "Mwila Banda",
		initials: "MB",
		rating: 4.96,
		trips: 1284,
		vehicle: "motorbike",
		plate: "BCA 4521",
		verified: true,
		online: true,
		lat: -15.401,
		lng: 28.309,
		languages: ["English", "Bemba"],
		specialties: [
			"shopping",
			"parcel",
			"errand"
		]
	},
	{
		id: "r2",
		name: "Chipo Mulenga",
		initials: "CM",
		rating: 4.99,
		trips: 642,
		vehicle: "car",
		plate: "BAZ 1180",
		verified: true,
		online: true,
		lat: -15.422,
		lng: 28.337,
		languages: ["English", "Nyanja"],
		specialties: [
			"school",
			"airport",
			"shopping"
		]
	},
	{
		id: "r3",
		name: "Joseph Phiri",
		initials: "JP",
		rating: 4.88,
		trips: 2210,
		vehicle: "motorbike",
		plate: "ALB 9032",
		verified: true,
		online: true,
		lat: -15.419,
		lng: 28.276,
		languages: [
			"English",
			"Nyanja",
			"Tonga"
		],
		specialties: ["parcel", "shopping"]
	},
	{
		id: "r4",
		name: "Natasha Zulu",
		initials: "NZ",
		rating: 4.93,
		trips: 418,
		vehicle: "car",
		plate: "BCF 2207",
		verified: true,
		online: true,
		lat: -15.338,
		lng: 28.43,
		languages: ["English", "Lozi"],
		specialties: ["airport", "errand"]
	},
	{
		id: "r5",
		name: "Kelvin Tembo",
		initials: "KT",
		rating: 4.81,
		trips: 305,
		vehicle: "bicycle",
		verified: false,
		online: true,
		lat: -15.409,
		lng: 28.329,
		languages: ["English", "Nyanja"],
		specialties: ["shopping", "errand"]
	},
	{
		id: "r6",
		name: "Grace Mwansa",
		initials: "GM",
		rating: 4.97,
		trips: 879,
		vehicle: "on-foot",
		verified: true,
		online: true,
		lat: -15.433,
		lng: 28.321,
		languages: ["English", "Bemba"],
		specialties: ["car-service", "errand"]
	},
	{
		id: "r7",
		name: "Brian Lungu",
		initials: "BL",
		rating: 4.76,
		trips: 1520,
		vehicle: "van",
		plate: "BAH 7710",
		verified: true,
		online: false,
		lat: -15.378,
		lng: 28.262,
		languages: ["English", "Bemba"],
		specialties: ["parcel", "airport"]
	},
	{
		id: "r8",
		name: "Ruth Chanda",
		initials: "RC",
		rating: 4.91,
		trips: 233,
		vehicle: "car",
		plate: "BCD 3381",
		verified: true,
		online: true,
		lat: -15.44,
		lng: 28.368,
		languages: [
			"English",
			"Bemba",
			"Nyanja"
		],
		specialties: ["school", "shopping"]
	},
	{
		id: "r9",
		name: "Daniel Sakala",
		initials: "DS",
		rating: 4.85,
		trips: 960,
		vehicle: "motorbike",
		plate: "ACK 5512",
		verified: true,
		online: true,
		lat: -12.805,
		lng: 28.215,
		languages: ["English", "Bemba"],
		specialties: ["shopping", "parcel"]
	},
	{
		id: "r10",
		name: "Mercy Nkandu",
		initials: "MN",
		rating: 4.94,
		trips: 512,
		vehicle: "car",
		plate: "BCH 6620",
		verified: true,
		online: true,
		lat: -17.845,
		lng: 25.858,
		languages: [
			"English",
			"Tonga",
			"Lozi"
		],
		specialties: ["airport", "errand"]
	}
];
var stores = [
	{
		id: "kapenta-corner",
		name: "Kapenta Corner",
		category: "Market",
		areaId: "soweto",
		rating: 4.8,
		reviews: 412,
		openHours: "06:00 – 18:00",
		description: "Dried kapenta, bream and village chicken from Soweto Market. Bulk orders welcome.",
		accent: "from-amber-500 to-orange-700",
		emoji: "🐟",
		products: [
			{
				id: "p1",
				name: "Siavonga kapenta",
				price: 95,
				unit: "1 kg",
				emoji: "🐟",
				popular: true
			},
			{
				id: "p2",
				name: "Fresh bream (Kafue)",
				price: 120,
				unit: "each",
				emoji: "🐠"
			},
			{
				id: "p3",
				name: "Village chicken",
				price: 180,
				unit: "whole",
				emoji: "🐔",
				popular: true
			},
			{
				id: "p4",
				name: "Dried beans",
				price: 45,
				unit: "1 kg",
				emoji: "🫘"
			},
			{
				id: "p5",
				name: "Groundnuts",
				price: 55,
				unit: "1 kg",
				emoji: "🥜"
			},
			{
				id: "p6",
				name: "Tomatoes",
				price: 30,
				unit: "basket",
				emoji: "🍅"
			}
		]
	},
	{
		id: "mealie-mart",
		name: "Mealie Mart Grocers",
		category: "Groceries",
		areaId: "manda-hill",
		rating: 4.6,
		reviews: 1290,
		openHours: "07:00 – 21:00",
		description: "Everyday groceries, breakfast meal, cooking oil and household essentials.",
		accent: "from-emerald-600 to-teal-800",
		emoji: "🛒",
		products: [
			{
				id: "g1",
				name: "Breakfast mealie meal",
				price: 285,
				unit: "25 kg",
				emoji: "🌽",
				popular: true
			},
			{
				id: "g2",
				name: "Cooking oil",
				price: 165,
				unit: "5 L",
				emoji: "🫗"
			},
			{
				id: "g3",
				name: "Fresh milk",
				price: 32,
				unit: "2 L",
				emoji: "🥛"
			},
			{
				id: "g4",
				name: "Brown bread",
				price: 28,
				unit: "loaf",
				emoji: "🍞"
			},
			{
				id: "g5",
				name: "Eggs",
				price: 75,
				unit: "tray of 30",
				emoji: "🥚",
				popular: true
			},
			{
				id: "g6",
				name: "Sugar",
				price: 70,
				unit: "2 kg",
				emoji: "🧂"
			}
		]
	},
	{
		id: "kabulonga-pharmacy",
		name: "Kabulonga Pharmacy",
		category: "Pharmacy",
		areaId: "kabulonga",
		rating: 4.9,
		reviews: 238,
		openHours: "08:00 – 22:00",
		description: "Prescriptions, baby care and over-the-counter medicine. Runner brings your script.",
		accent: "from-sky-600 to-indigo-800",
		emoji: "💊",
		products: [
			{
				id: "m1",
				name: "Paracetamol 500mg",
				price: 25,
				unit: "24 tabs",
				emoji: "💊",
				popular: true
			},
			{
				id: "m2",
				name: "ORS sachets",
				price: 18,
				unit: "pack of 5",
				emoji: "🧃"
			},
			{
				id: "m3",
				name: "Baby diapers",
				price: 210,
				unit: "size 3",
				emoji: "🍼"
			},
			{
				id: "m4",
				name: "Mosquito repellent",
				price: 65,
				unit: "150 ml",
				emoji: "🦟"
			},
			{
				id: "m5",
				name: "Vitamin C",
				price: 90,
				unit: "60 tabs",
				emoji: "🍊"
			}
		]
	},
	{
		id: "nshima-house",
		name: "Nshima House",
		category: "Restaurants",
		areaId: "cairo-road",
		rating: 4.7,
		reviews: 870,
		openHours: "10:00 – 21:00",
		description: "Nshima with ifisashi, T-bone, chicken stew and the best chibwabwa on Cairo Road.",
		accent: "from-red-600 to-rose-900",
		emoji: "🍲",
		products: [
			{
				id: "n1",
				name: "Nshima & T-bone",
				price: 120,
				emoji: "🥩",
				popular: true
			},
			{
				id: "n2",
				name: "Nshima & village chicken",
				price: 110,
				emoji: "🍗",
				popular: true
			},
			{
				id: "n3",
				name: "Ifisashi & kapenta",
				price: 75,
				emoji: "🥬"
			},
			{
				id: "n4",
				name: "Munkoyo",
				price: 20,
				unit: "500 ml",
				emoji: "🥤"
			},
			{
				id: "n5",
				name: "Fritters (6)",
				price: 15,
				emoji: "🍩"
			}
		]
	},
	{
		id: "copperbelt-hardware",
		name: "Copperbelt Hardware",
		category: "Hardware",
		areaId: "kitwe-cbd",
		rating: 4.5,
		reviews: 156,
		openHours: "08:00 – 17:30",
		description: "Cement, plumbing, paint and tools. Van runners available for heavy orders.",
		accent: "from-stone-600 to-stone-900",
		emoji: "🔧",
		products: [
			{
				id: "h1",
				name: "Cement 50 kg",
				price: 185,
				emoji: "🧱",
				popular: true
			},
			{
				id: "h2",
				name: "PVC pipe 4m",
				price: 95,
				emoji: "🪠"
			},
			{
				id: "h3",
				name: "Paint 20 L",
				price: 780,
				emoji: "🎨"
			},
			{
				id: "h4",
				name: "Claw hammer",
				price: 140,
				emoji: "🔨"
			}
		]
	},
	{
		id: "chitenge-studio",
		name: "Chitenge Studio",
		category: "Fashion",
		areaId: "east-park",
		rating: 4.9,
		reviews: 302,
		openHours: "09:00 – 19:00",
		description: "Tailored chitenge dresses, shirts and fabric by the metre, made in Lusaka.",
		accent: "from-fuchsia-600 to-orange-600",
		emoji: "👗",
		products: [
			{
				id: "f1",
				name: "Chitenge fabric",
				price: 120,
				unit: "2 m",
				emoji: "🧵",
				popular: true
			},
			{
				id: "f2",
				name: "Tailored shirt",
				price: 450,
				emoji: "👔"
			},
			{
				id: "f3",
				name: "Wrap dress",
				price: 650,
				emoji: "👗"
			},
			{
				id: "f4",
				name: "Head wrap",
				price: 90,
				emoji: "🧣"
			}
		]
	},
	{
		id: "volt-electronics",
		name: "Volt Electronics",
		category: "Electronics",
		areaId: "ndola-cbd",
		rating: 4.4,
		reviews: 98,
		openHours: "08:30 – 18:00",
		description: "Phones, solar kits and accessories. Same-day delivery across Ndola.",
		accent: "from-violet-600 to-slate-900",
		emoji: "🔌",
		products: [
			{
				id: "e1",
				name: "Solar lantern kit",
				price: 520,
				emoji: "☀️",
				popular: true
			},
			{
				id: "e2",
				name: "Power bank 20,000 mAh",
				price: 380,
				emoji: "🔋"
			},
			{
				id: "e3",
				name: "USB-C cable",
				price: 60,
				emoji: "🔌"
			},
			{
				id: "e4",
				name: "Bluetooth speaker",
				price: 450,
				emoji: "🔊"
			}
		]
	}
];
var storeById = (id) => stores.find((s) => s.id === id);
var stats = {
	runners: "2,400+",
	towns: 9,
	avgMatch: "3 min",
	rating: "4.9"
};
// node_modules/.nitro/vite/services/ssr/assets/router-DMUEdJp_.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground hover:bg-primary/90",
			destructive: "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40",
			outline: "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
			secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
			link: "text-primary underline-offset-4 hover:underline",
			glass: "glass-button text-foreground hover:text-foreground"
		},
		size: {
			default: "h-9 px-4 py-2 has-[>svg]:px-3",
			xs: "h-6 gap-1 rounded-md px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",
			sm: "h-8 gap-1.5 rounded-md px-3 has-[>svg]:px-2.5",
			lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
			icon: "size-9",
			"icon-xs": "size-6 rounded-md [&_svg:not([class*='size-'])]:size-3",
			"icon-sm": "size-8",
			"icon-lg": "size-10"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function Button({ className, variant = "default", size = "default", asChild = false, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		"data-slot": "button",
		"data-variant": variant,
		"data-size": size,
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		...props
	});
}
function NotFoundPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "grid min-h-svh place-items-center px-6 py-16",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md space-y-6 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium text-muted-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-3xl font-semibold tracking-tight",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted-foreground",
					children: "This page doesn’t exist. Check the address or return to the home page."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						children: "Go home"
					})
				})
			]
		})
	});
}
function RouteErrorPage({ reset }) {
	const router = useRouter();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "grid min-h-svh place-items-center px-6 py-16",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md space-y-6 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-3xl font-semibold tracking-tight",
					children: "This page couldn’t load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "alert",
					className: "text-muted-foreground",
					children: "Please try again, or return to the home page."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap justify-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => {
							router.invalidate();
							reset();
						},
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/",
							children: "Go home"
						})
					})]
				})
			]
		})
	});
}
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		theme: "light",
		className: "toaster group",
		icons: {
			success: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4" }),
			info: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "size-4" }),
			warning: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-4" }),
			error: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OctagonX, { className: "size-4" }),
			loading: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" })
		},
		style: {
			"--normal-bg": "var(--popover)",
			"--normal-text": "var(--popover-foreground)",
			"--normal-border": "var(--border)",
			"--border-radius": "var(--radius)"
		},
		...props
	});
};
function TooltipProvider({ delayDuration = 0, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipProvider$1, {
		"data-slot": "tooltip-provider",
		delayDuration,
		...props
	});
}
var AuthContext = (0, import_react.createContext)(null);
function AuthProvider({ children }) {
	const [ready, setReady] = (0, import_react.useState)(false);
	const [role, setRole] = (0, import_react.useState)(null);
	const session = (0, import_react.useSyncExternalStore)(subscribe, getSession, () => null);
	(0, import_react.useEffect)(() => {
		loadSession();
		const onStorage = (e) => {
			if (e.key === "tuma.session") syncFromStorage();
		};
		window.addEventListener("storage", onStorage);
		setReady(true);
		return () => window.removeEventListener("storage", onStorage);
	}, []);
	(0, import_react.useEffect)(() => {
		async function fetchRole() {
			if (!session?.user || session.demo || !supabaseConfigured) {
				setRole(null);
				return;
			}
			try {
				const profiles = await select(`profiles?select=role&id=eq.${encodeURIComponent(session.user.id)}&limit=1`);
				setRole(profiles?.[0]?.role ?? null);
			} catch {
				setRole(null);
			}
		}
		fetchRole();
	}, [session]);
	const signIn = (0, import_react.useCallback)((email, password) => signInWithPassword(email, password), []);
	const signUp$1 = (0, import_react.useCallback)((email, password, data) => signUp(email, password, data), []);
	const signOut$1 = (0, import_react.useCallback)(() => signOut(), []);
	const value = (0, import_react.useMemo)(() => {
		const name = String(session?.user?.user_metadata?.full_name ?? session?.user?.email ?? "");
		return {
			ready,
			user: session?.user ?? null,
			isDemo: Boolean(session?.demo),
			configured: supabaseConfigured,
			firstName: name.split(/[\s@]/)[0] ?? "",
			role,
			signIn,
			signUp: signUp$1,
			signOut: signOut$1,
			startDemo
		};
	}, [
		ready,
		session,
		role,
		signIn,
		signUp$1,
		signOut$1
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthContext.Provider, {
		value,
		children
	});
}
function useAuth() {
	const v = (0, import_react.useContext)(AuthContext);
	if (!v) throw new Error("useAuth must be used inside <AuthProvider>");
	return v;
}
function Logo({ light = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/",
		className: "flex items-center gap-2 font-display text-xl font-extrabold tracking-tight",
		"aria-label": "Tuma home",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "relative grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground shadow-sm",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				viewBox: "0 0 24 24",
				className: "size-5",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: 2.4,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": true,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 12h12" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m12 6 6 6-6 6" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "20",
						cy: "12",
						r: "1.2",
						fill: "currentColor"
					})
				]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: light ? "text-white" : "text-foreground",
			children: "tuma"
		})]
	});
}
function Sheet({ ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		"data-slot": "sheet",
		...props
	});
}
function SheetTrigger({ ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
		"data-slot": "sheet-trigger",
		...props
	});
}
function SheetPortal({ ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogPortal, {
		"data-slot": "sheet-portal",
		...props
	});
}
function SheetOverlay({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {
		"data-slot": "sheet-overlay",
		className: cn("fixed inset-0 z-50 bg-black/50 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0", className),
		...props
	});
}
function SheetContent({ className, children, side = "right", showCloseButton = true, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
		"data-slot": "sheet-content",
		className: cn("fixed z-50 flex flex-col gap-4 bg-background shadow-lg transition ease-in-out data-[state=closed]:animate-out data-[state=closed]:duration-300 data-[state=open]:animate-in data-[state=open]:duration-500", side === "right" && "inset-y-0 right-0 h-full w-3/4 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm", side === "left" && "inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm", side === "top" && "inset-x-0 top-0 h-auto border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top", side === "bottom" && "inset-x-0 bottom-0 h-auto border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom", className),
		...props,
		children: [children, showCloseButton && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
			className: "absolute top-4 right-4 rounded-xs opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none data-[state=open]:bg-secondary",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "sr-only",
				children: "Close"
			})]
		})]
	})] });
}
function SheetHeader({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-slot": "sheet-header",
		className: cn("flex flex-col gap-1.5 p-4", className),
		...props
	});
}
function SheetTitle({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
		"data-slot": "sheet-title",
		className: cn("font-semibold text-foreground", className),
		...props
	});
}
function SheetDescription({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
		"data-slot": "sheet-description",
		className: cn("text-sm text-muted-foreground", className),
		...props
	});
}
var nav = [
	{
		to: "/request",
		label: "Send a runner"
	},
	{
		to: "/stores",
		label: "Stores"
	},
	{
		to: "/runners",
		label: "Become a runner"
	},
	{
		to: "/business",
		label: "For business"
	}
];
function SiteHeader() {
	const { firstName, isDemo, signOut } = useAuth();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "sticky top-0 z-40 bg-white/60 backdrop-blur-[30px] saturate-[200%] border-b border-white/40",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex h-16 max-w-content items-center justify-between px-4 sm:px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "hidden items-center gap-1 md:flex",
					"aria-label": "Main",
					children: nav.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: n.to,
						className: "rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground motion-reduce:transition-none",
						activeProps: { className: "bg-muted text-foreground" },
						children: n.label
					}, n.to))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "hidden text-sm text-muted-foreground lg:inline",
							children: [
								"Hi, ",
								firstName || "there",
								isDemo ? " (demo)" : ""
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							className: "hidden rounded-full sm:inline-flex",
							onClick: () => void signOut(),
							children: "Sign out"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							className: "hidden rounded-full sm:inline-flex",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/request",
								children: "Book now"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTrigger, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								size: "icon",
								className: "md:hidden",
								"aria-label": "Open menu",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {})
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
							side: "right",
							className: "w-72",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, { children: "Menu" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetDescription, { children: "Where would you like to go?" })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
									className: "flex flex-col gap-1 px-4",
									"aria-label": "Mobile",
									children: nav.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: n.to,
										className: "rounded-lg px-3 py-3 text-base font-medium hover:bg-muted",
										children: n.label
									}, n.to))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "px-4 pt-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "outline",
										className: "w-full rounded-full",
										onClick: () => void signOut(),
										children: "Sign out"
									})
								})
							]
						})] })
					]
				})
			]
		})
	});
}
function SiteFooter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "mt-24 bg-foreground text-background",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-content gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { light: true }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "max-w-xs text-sm text-background/60",
						children: "Send a trusted runner for anything, anywhere in Zambia. Lusaka · Kitwe · Ndola · Livingstone and growing."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FooterCol, {
					title: "Clients",
					links: [{
						to: "/request",
						label: "Send a runner"
					}, {
						to: "/stores",
						label: "Browse stores"
					}]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FooterCol, {
					title: "Earn",
					links: [{
						to: "/runners",
						label: "Become a runner"
					}, {
						to: "/business",
						label: "List your store"
					}]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold",
						children: "Pay your way"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-background/60",
						children: "Airtel Money · MTN MoMo · Zamtel Kwacha · Visa & Mastercard · Cash"
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "border-t border-background/10 py-5 text-center text-xs text-background/50",
			children: [
				"© ",
				(/* @__PURE__ */ new Date()).getFullYear(),
				" Tuma Zambia. Made in Lusaka."
			]
		})]
	});
}
function FooterCol({ title, links }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3 text-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-semibold",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "space-y-2",
			children: links.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: l.to,
				className: "text-background/60 transition-colors hover:text-background",
				children: l.label
			}) }, l.to))
		})]
	});
}
function Splash() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid min-h-dvh place-items-center bg-background",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col items-center gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "size-6 animate-spin rounded-full border-2 border-muted border-t-primary motion-reduce:animate-none",
				role: "status",
				"aria-label": "Loading"
			})]
		})
	});
}
/**
* The first screen is always /login. Signed-out visitors are sent there from any URL;
* after signing in they land on the home page (/).
*/
function AuthGate({ children }) {
	const { ready, user } = useAuth();
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const navigate = useNavigate();
	const onLogin = pathname === "/login";
	(0, import_react.useEffect)(() => {
		if (!ready) return;
		if (!user && !onLogin) navigate({
			to: "/login",
			replace: true
		});
		else if (user && onLogin) navigate({
			to: "/",
			replace: true
		});
	}, [
		ready,
		user,
		onLogin,
		navigate
	]);
	if (!ready || !user && !onLogin || user && onLogin) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Splash, {});
	if (onLogin) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { children }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
	] });
}
var siteName = "Tuma — Send a runner for anything in Zambia";
var siteDescription = "Groceries, parcels, school pickups, airport runs and car servicing — matched to a trusted runner near you, anywhere in Zambia.";
var Route$8 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: siteName },
			{
				name: "description",
				content: siteDescription
			},
			{
				property: "og:title",
				content: siteName
			},
			{
				property: "og:description",
				content: siteDescription
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Instrument+Sans:wght@400;500;600;700&display=swap"
			}
		]
	}),
	shellComponent: RootDocument,
	notFoundComponent: NotFoundPage
});
function RootDocument({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en-ZM",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthGate, { children }) }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Analytics, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	});
}
var $$splitComponentImporter$7 = () => import("./routes-DqbbHwWL.mjs");
var Route$7 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$7, "component") });
var $$splitComponentImporter$6 = () => import("./business-B2X5zFgR.mjs");
var Route$6 = createFileRoute("/business")({
	head: () => ({ meta: [{ title: "List your store · Tuma" }] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./login-D9wRxqUB.mjs");
var Route$5 = createFileRoute("/login")({
	head: () => ({ meta: [{ title: "Sign in · Tuma" }] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./request-BQnNGNqV.mjs");
var serviceIds = services.map((s) => s.id);
var searchSchema = object({
	service: _enum(serviceIds).optional(),
	job: string().uuid().optional(),
	from: string().optional(),
	to: string().optional(),
	store: string().optional(),
	basket: number().optional(),
	items: number().optional()
});
var Route$4 = createFileRoute("/request")({
	validateSearch: searchSchema,
	head: () => ({ meta: [{ title: "Send a runner · Tuma" }] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./runners-D_aycUwv.mjs");
var Route$3 = createFileRoute("/runners")({
	head: () => ({ meta: [{ title: "Runner jobs · Tuma" }] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./stores.index-ClnzvSZU.mjs");
var Route$2 = createFileRoute("/stores/")({
	head: () => ({ meta: [{ title: "Stores · Tuma" }] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./stores._storeId-D8BjSXPq.mjs");
var Route$1 = createFileRoute("/stores/$storeId")({
	loader: ({ params }) => {
		const store = storeById(params.storeId);
		if (!store) throw notFound();
		return { store };
	},
	head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.store.name ?? "Store"} · Tuma` }] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./verify._token-Bl5ftCGX.mjs");
var Route = createFileRoute("/verify/$token")({
	head: () => ({ meta: [{ title: "Verify Tuma runner · Tuma" }] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$7.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$8
});
var BusinessRoute = Route$6.update({
	id: "/business",
	path: "/business",
	getParentRoute: () => Route$8
});
var LoginRoute = Route$5.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => Route$8
});
var RequestRoute = Route$4.update({
	id: "/request",
	path: "/request",
	getParentRoute: () => Route$8
});
var RunnersRoute = Route$3.update({
	id: "/runners",
	path: "/runners",
	getParentRoute: () => Route$8
});
var StoresIndexRoute = Route$2.update({
	id: "/stores/",
	path: "/stores/",
	getParentRoute: () => Route$8
});
var rootRouteChildren = {
	IndexRoute,
	BusinessRoute,
	LoginRoute,
	RequestRoute,
	RunnersRoute,
	StoresStoreIdRoute: Route$1.update({
		id: "/stores/$storeId",
		path: "/stores/$storeId",
		getParentRoute: () => Route$8
	}),
	VerifyTokenRoute: Route.update({
		id: "/verify/$token",
		path: "/verify/$token",
		getParentRoute: () => Route$8
	}),
	StoresIndexRoute
};
var routeTree = Route$8._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
var getRouter = () => {
	return createRouter({
		routeTree,
		defaultErrorComponent: RouteErrorPage,
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
export { Button, Logo, Route, Route$1, Route$4, areaById, areas, cn, insert, router_exports, rpc, runners, select, services, stats, storeById, stores, supabaseConfigured, uploadImage, useAuth };
