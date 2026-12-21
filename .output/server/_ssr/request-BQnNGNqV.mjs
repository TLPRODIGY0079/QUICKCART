import { __toESM } from "../_runtime.mjs";
import { Button, Route$4, areaById, areas, cn, insert, rpc, services, storeById, supabaseConfigured, uploadImage, useAuth } from "./router-DMUEdJp_.mjs";
import { Textarea } from "./textarea-wN2xS8Vy.mjs";
import { Input } from "./input-D_KmcqgL.mjs";
import { Label } from "./label-CoapjrAo.mjs";
import { ServiceIcon } from "./service-icon-BykrfHfq.mjs";
import { MiniMap } from "./mini-map-BoNyAYsK.mjs";
import { JobLive } from "./job-live-BCtTsOol.mjs";
import { estimatePrice, formatKwacha } from "./matching-OHrGEPk_.mjs";
import { require_react } from "../_libs/react.mjs";
import { Link } from "../_libs/@tanstack/react-router+[2...].mjs";
import { require_jsx_runtime } from "../_libs/react2.mjs";
import { ArrowRight } from "../_libs/lucide-react3.mjs";
import { CalendarClock, Crosshair, ImagePlus, Zap } from "../_libs/lucide-react8.mjs";
import { LoaderCircle, X } from "../_libs/lucide-react.mjs";
import { MapPin } from "../_libs/lucide-react10.mjs";
import { Search } from "../_libs/lucide-react12.mjs";
import { toast } from "../_libs/sonner.mjs";
// node_modules/.nitro/vite/services/ssr/assets/request-BQnNGNqV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var token = void 0;
function LocationPicker({ locations, activeId, onActiveChange, onLocationChange }) {
	const containerRef = (0, import_react.useRef)(null);
	const mapRef = (0, import_react.useRef)(null);
	const markersRef = (0, import_react.useRef)({});
	const sessionRef = (0, import_react.useRef)("");
	const activeIdRef = (0, import_react.useRef)(activeId);
	const locationsRef = (0, import_react.useRef)(locations);
	const [query, setQuery] = (0, import_react.useState)("");
	const [suggestions, setSuggestions] = (0, import_react.useState)([]);
	const [searching, setSearching] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [is3d, setIs3d] = (0, import_react.useState)(false);
	const active = locations.find((location) => location.id === activeId) ?? locations[0];
	const visibleSuggestions = [];
	(0, import_react.useEffect)(() => {
		activeIdRef.current = activeId;
		locationsRef.current = locations;
	}, [
		activeId,
		onLocationChange,
		locations
	]);
	(0, import_react.useEffect)(() => {
		if (!containerRef.current || true) return;
		let disposed = false;
		let map = null;
		import("../_libs/mapbox-gl.mjs").then((n) => /* @__PURE__ */ __toESM(n.require_mapbox_gl())).then(({ default: mapboxgl }) => {
			if (disposed || !containerRef.current) return;
			mapboxgl.accessToken = token;
			const initialLocations = locationsRef.current;
			const initialActive = initialLocations.find((location) => location.id === activeIdRef.current) ?? initialLocations[0];
			const instance = new mapboxgl.Map({
				container: containerRef.current,
				style: "mapbox://styles/mapbox/streets-v12",
				center: [initialActive.lng, initialActive.lat],
				zoom: 14,
				pitch: 20,
				attributionControl: true
			});
			map = instance;
			instance.addControl(new mapboxgl.NavigationControl({ showCompass: true }), "top-right");
			for (const location of initialLocations) {
				const marker = new mapboxgl.Marker({ color: location.id === activeIdRef.current ? "#b85c38" : "#23483c" }).setLngLat([location.lng, location.lat]).addTo(instance);
				markersRef.current[location.id] = marker;
			}
			mapRef.current = instance;
		}).catch(() => setError("The interactive map could not load. Check your connection and try again."));
		return () => {
			disposed = true;
			map?.remove();
			mapRef.current = null;
			markersRef.current = {};
		};
	}, [token]);
	(0, import_react.useEffect)(() => {
		for (const location of locations) markersRef.current[location.id]?.setLngLat([location.lng, location.lat]);
		const markerElement = markersRef.current[activeId]?.getElement();
		if (markerElement) markerElement.style.zIndex = "2";
		for (const location of locations) {
			const element = markersRef.current[location.id]?.getElement();
			if (element && location.id !== activeId) element.style.zIndex = "1";
		}
	}, [locations, activeId]);
	const activeLat = active?.lat;
	const activeLng = active?.lng;
	(0, import_react.useEffect)(() => {
		if (!mapRef.current || activeLat === void 0 || activeLng === void 0) return;
		mapRef.current.flyTo({
			center: [activeLng, activeLat],
			zoom: Math.max(mapRef.current.getZoom(), 14),
			duration: 500
		});
	}, [
		activeLat,
		activeLng,
		activeId
	]);
	(0, import_react.useEffect)(() => {}, [
		query,
		active?.lng,
		active?.lat
	]);
	async function selectSuggestion(suggestion) {}
	function useMyLocation() {
		setError("");
		if (!navigator.geolocation) {
			setError("Location access is not available in this browser.");
			return;
		}
		navigator.geolocation.getCurrentPosition(({ coords }) => onLocationChange(activeId, {
			lat: coords.latitude,
			lng: coords.longitude
		}, "Current location"), () => setError("Could not get your location. Please search for an address or nearby landmark."), {
			enableHighAccuracy: true,
			timeout: 1e4
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "overflow-hidden rounded-2xl border bg-card",
		"aria-label": "Choose an exact location",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-3 p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold",
						children: "Search for an address or place"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Type a house or street address, neighbourhood, shop, school or landmark. Choose the closest match."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex gap-1 rounded-full border p-1",
						children: locations.map((location) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-pressed": activeId === location.id,
							onClick: () => {
								setQuery("");
								setSuggestions([]);
								setSearching(false);
								sessionRef.current = "";
								onActiveChange(location.id);
							},
							className: `rounded-full px-3 py-1.5 text-xs font-semibold ${activeId === location.id ? "bg-secondary text-secondary-foreground" : "text-muted-foreground"}`,
							children: location.id === "pickup" ? "Pickup" : "Drop-off"
						}, location.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: query,
							onChange: (event) => {
								const next = event.target.value;
								setQuery(next);
								setSuggestions([]);
								setSearching(Boolean(token));
							},
							placeholder: `Search ${active?.id === "pickup" ? "pickup" : "drop-off"} address or landmark`,
							className: "pl-9 pr-24",
							role: "combobox",
							"aria-expanded": visibleSuggestions.length > 0,
							"aria-controls": "location-suggestions",
							"aria-autocomplete": "list"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: useMyLocation,
							className: "absolute right-2 top-1/2 inline-flex -translate-y-1/2 items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold text-secondary hover:bg-muted",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crosshair, { className: "size-3.5" }), " My location"]
						}),
						visibleSuggestions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							id: "location-suggestions",
							role: "listbox",
							className: "absolute z-20 mt-1 max-h-64 w-full overflow-auto rounded-xl border bg-popover p-1 shadow-lg",
							children: visibleSuggestions.map((suggestion) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								role: "option",
								"aria-selected": "false",
								onClick: () => void selectSuggestion(suggestion),
								className: "flex w-full items-start gap-2 rounded-lg p-3 text-left hover:bg-muted",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "mt-0.5 size-4 shrink-0 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block truncate text-sm font-medium",
										children: suggestion.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block truncate text-xs text-muted-foreground",
										children: suggestion.place_formatted
									})]
								})]
							}) }, suggestion.mapbox_id))
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground",
					"aria-live": "polite",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: searching ? "Searching locations…" : active ? `${active.label} · ${active.lat.toFixed(5)}, ${active.lng.toFixed(5)}` : "" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							const next = !is3d;
							setIs3d(next);
							mapRef.current?.easeTo({
								pitch: next ? 55 : 20,
								duration: 500
							});
						},
						className: "rounded-full border px-3 py-1 text-xs font-semibold text-foreground hover:bg-muted",
						children: is3d ? "2D view" : "3D view"
					})]
				}),
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "status",
					className: "text-xs text-destructive",
					children: error
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid h-72 place-items-center bg-muted p-6 text-center text-sm text-muted-foreground",
			children: [
				"Add ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "VITE_MAPBOX_ACCESS_TOKEN" }),
				" to enable the interactive map."
			]
		})]
	});
}
var pickupLabel = {
	shopping: "Where should they shop?",
	parcel: "Collect from",
	school: "School location",
	airport: "Airport",
	"car-service": "Where is the car?",
	errand: "Where does the errand start?"
};
var dropoffLabel = {
	shopping: "Deliver to",
	parcel: "Deliver to",
	school: "Drop the kids at",
	airport: "Drop passenger at",
	"car-service": "Garage / service centre",
	errand: "Finish at"
};
var notesPlaceholder = {
	shopping: "Shopping list, e.g. 2kg kapenta, 1 tray eggs, 5L cooking oil. Call me before any substitutions.",
	parcel: "What is it, how big, and who receives it?",
	school: "Children's names, class, and the pickup PIN you've shared with the school.",
	airport: "Flight number, passenger name, number of bags.",
	"car-service": "Car make & plate, booking reference, what the garage should check.",
	errand: "Describe the errand in as much detail as you can."
};
var paymentOptions = [
	"Airtel Money",
	"MTN MoMo",
	"Card",
	"Cash"
];
function locationFromArea(id, areaId) {
	const area = areaById(areaId) ?? areas[0];
	return {
		id,
		areaId: area.id,
		label: area.name,
		lat: area.lat,
		lng: area.lng,
		landmark: "",
		photos: [],
		confirmed: false
	};
}
function RequestPage() {
	const search = Route$4.useSearch();
	const navigate = Route$4.useNavigate();
	const store = search.store ? storeById(search.store) : void 0;
	const { user, role } = useAuth();
	const [serviceId, setServiceId] = (0, import_react.useState)(search.service ?? "shopping");
	const [pickup, setPickup] = (0, import_react.useState)(() => locationFromArea("pickup", store?.areaId ?? search.from ?? "manda-hill"));
	const [dropoff, setDropoff] = (0, import_react.useState)(() => locationFromArea("dropoff", search.to ?? "kabulonga"));
	const [activePin, setActivePin] = (0, import_react.useState)("pickup");
	const [notes, setNotes] = (0, import_react.useState)(store ? `Order from ${store.name}${search.items ? ` · ${search.items} items` : ""}` : "");
	const [when, setWhen] = (0, import_react.useState)("now");
	const [payment, setPayment] = (0, import_react.useState)("Airtel Money");
	const [phase, setPhase] = (0, import_react.useState)("details");
	const [jobId, setJobId] = (0, import_react.useState)(search.job ?? null);
	const [jobStatus, setJobStatus] = (0, import_react.useState)("requested");
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [scheduledFor, setScheduledFor] = (0, import_react.useState)("");
	const viewPhase = search.job ? "tracking" : phase;
	const service = services.find((s) => s.id === serviceId);
	const from = {
		...areaById(pickup.areaId),
		name: pickup.label,
		lat: pickup.lat,
		lng: pickup.lng
	};
	const to = {
		...areaById(dropoff.areaId),
		name: dropoff.label,
		lat: dropoff.lat,
		lng: dropoff.lng
	};
	const price = estimatePrice(service, from, to);
	function updateBookingLocation(id, update) {
		(id === "pickup" ? setPickup : setDropoff)(update);
		setPhase("details");
	}
	function findRunners() {
		if (!pickup.confirmed || !dropoff.confirmed) {
			toast.error("Confirm both map pins first", { description: "Search for an address or landmark, use your location, or place each pin on the map." });
			return;
		}
		if (pickup.lat === dropoff.lat && pickup.lng === dropoff.lng && serviceId !== "errand") {
			toast.error("Pickup and drop-off are the same place", { description: "Choose a different drop-off area." });
			return;
		}
		setPhase("matched");
	}
	async function confirmRequest() {
		if (!user || !supabaseConfigured) {
			toast.error("Sign in to send this request", { description: "A Tuma account is needed to notify real runners and receive live updates." });
			return;
		}
		if (role !== "client") {
			toast.error("Account setup required", { description: "Your account needs to be configured as a client to send requests. Please sign out and create a new account with the client role." });
			return;
		}
		setSubmitting(true);
		try {
			const result = await rpc("create_job_request", {
				p_service_id: serviceId,
				p_pickup_label: pickup.label,
				p_pickup_landmark: pickup.landmark,
				p_pickup_lat: pickup.lat,
				p_pickup_lng: pickup.lng,
				p_dropoff_label: dropoff.label,
				p_dropoff_landmark: dropoff.landmark,
				p_dropoff_lat: dropoff.lat,
				p_dropoff_lng: dropoff.lng,
				p_notes: notes,
				p_price_zmw: price.total,
				p_scheduled_for: when === "later" && scheduledFor ? new Date(scheduledFor).toISOString() : null
			});
			let photosUploaded = true;
			for (const [purpose, files] of [["pickup", pickup.photos], ["dropoff", dropoff.photos]]) for (const file of files) try {
				const objectPath = await uploadImage("job-location-photos", `${result.job_id}/${user.id}/${purpose}`, file);
				await insert("job_attachments", {
					job_id: result.job_id,
					uploader_id: user.id,
					purpose,
					object_path: objectPath
				});
			} catch {
				photosUploaded = false;
			}
			setJobId(result.job_id);
			setJobStatus(result.status);
			setPhase("tracking");
			await navigate({ search: (previous) => ({
				...previous,
				job: result.job_id
			}) });
			if (!photosUploaded) toast.error("Your request was saved, but some photos did not upload. You can send them in the job chat.");
			else toast.success(result.runner_offers > 0 ? "Request sent to nearby runners" : "Request saved; looking for an available runner");
		} catch (cause) {
			const errorMessage = cause instanceof Error ? cause.message : "Your request could not be sent.";
			if (errorMessage.includes("401") || errorMessage.includes("Unauthorized") || errorMessage.includes("Authentication required")) toast.error("Authentication failed", { description: "Your session may have expired. Please sign in again." });
			else if (errorMessage.includes("client profile") || errorMessage.includes("client profile is required")) toast.error("Account setup required", { description: "Your account needs to be configured as a client. Please sign out and create a new account with the client role." });
			else toast.error(errorMessage);
		} finally {
			setSubmitting(false);
		}
	}
	const pins = [{
		id: "from",
		lat: from.lat,
		lng: from.lng,
		label: from.name,
		kind: "pickup"
	}, {
		id: "to",
		lat: to.lat,
		lng: to.lng,
		label: to.name,
		kind: "dropoff"
	}];
	const sameCity = from.city === to.city;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto grid max-w-content gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold uppercase tracking-widest text-primary",
					children: "Send a runner"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-1 font-display text-4xl font-bold",
					children: viewPhase === "tracking" ? "Your runner is on it" : "What needs doing?"
				}),
				store && viewPhase !== "tracking" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 rounded-xl bg-accent px-3 py-2 text-sm text-accent-foreground",
					children: [
						"Basket from ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: store.name }),
						search.basket ? ` · ${formatKwacha(search.basket)} in goods` : "",
						". Your runner shops and pays at the store."
					]
				})
			] }), viewPhase === "tracking" && (search.job ?? jobId) ? user ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JobLive, {
				jobId: search.job ?? jobId,
				userId: user.id,
				status: jobStatus
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border bg-card p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-semibold",
						children: "Sign in to view this request"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: "Job updates, chat and live runner location are available to the client who created this request."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						className: "mt-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/login",
							children: "Sign in"
						})
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
					className: "space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
							className: "mb-3 text-sm font-semibold",
							children: "Service"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 gap-2 sm:grid-cols-3",
							children: services.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-pressed": s.id === serviceId,
								onClick: () => {
									setServiceId(s.id);
									setPhase("details");
								},
								className: cn("flex flex-col items-start gap-2 rounded-2xl border p-3 text-left text-sm transition-colors motion-reduce:transition-none", s.id === serviceId ? "border-primary bg-primary/10 ring-1 ring-primary" : "bg-card hover:bg-muted"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceIcon, {
									id: s.id,
									className: cn("size-5", s.id === serviceId && "text-primary")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold leading-tight",
									children: s.name
								})]
							}, s.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: service.tagline
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 sm:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocationCard, {
						id: "pickup",
						label: pickupLabel[serviceId],
						value: pickup,
						onChange: (update) => updateBookingLocation("pickup", update),
						dot: "bg-primary"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocationCard, {
						id: "dropoff",
						label: dropoffLabel[serviceId],
						value: dropoff,
						onChange: (update) => updateBookingLocation("dropoff", update),
						dot: "bg-foreground"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "notes",
						children: "Details for your runner"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						id: "notes",
						rows: 3,
						value: notes,
						onChange: (e) => setNotes(e.target.value),
						placeholder: notesPlaceholder[serviceId]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "inline-flex rounded-full border bg-card p-1",
						children: ["now", "later"].map((w) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"aria-pressed": when === w,
							onClick: () => setWhen(w),
							className: cn("inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium", when === w ? "bg-foreground text-background" : "text-muted-foreground"),
							children: [w === "now" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, { className: "size-4" }), w === "now" ? "As soon as possible" : "Schedule"]
						}, w))
					}), when === "later" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						type: "datetime-local",
						className: "w-auto",
						"aria-label": "Scheduled time",
						value: scheduledFor,
						onChange: (event) => setScheduledFor(event.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
					className: "mb-2 text-sm font-semibold",
					children: "Pay with"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					children: paymentOptions.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": payment === p,
						onClick: () => setPayment(p),
						className: cn("rounded-full border px-3 py-1.5 text-sm", payment === p ? "border-secondary bg-secondary text-secondary-foreground" : "bg-card hover:bg-muted"),
						children: p
					}, p))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between rounded-2xl border bg-card p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted-foreground",
							children: [
								"Runner fee · ",
								price.km.toFixed(1),
								" km",
								!sameCity && " · intercity"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-3xl font-bold",
							children: formatKwacha(price.total)
						}),
						search.basket ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								"+ ",
								formatKwacha(search.basket),
								" goods paid at store"
							]
						}) : null
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "lg",
						className: "rounded-xl",
						onClick: findRunners,
						disabled: phase === "matching",
						children: [phase === "matching" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : null, phase === "details" ? "Find runners" : phase === "matching" ? "Matching…" : "Refresh"]
					})]
				})
			] })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4 lg:sticky lg:top-24 lg:self-start",
			children: [
				viewPhase === "details" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocationPicker, {
					locations: [pickup, dropoff],
					activeId: activePin,
					onActiveChange: setActivePin,
					onLocationChange: (id, point, label) => {
						updateBookingLocation(id, (current) => ({
							...current,
							...point,
							label: label ?? "Dropped pin location",
							confirmed: true
						}));
					}
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniMap, {
					pins,
					className: "aspect-[4/3]"
				}),
				viewPhase === "details" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-dashed bg-card/60 p-6 text-center text-sm text-muted-foreground",
					children: [
						"We look for online runners nearest to",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
							className: "text-foreground",
							children: from.name
						}),
						", where the job starts, with the right vehicle",
						service.needsVerifiedRunner ? " and a verified background check" : "",
						"."
					]
				}),
				viewPhase === "matching" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-3",
					"aria-live": "polite",
					"aria-busy": true,
					children: [
						0,
						1,
						2
					].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex animate-pulse items-center gap-3 rounded-2xl border bg-card p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "size-11 rounded-full bg-muted" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex-1 space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-3 w-1/3 rounded bg-muted" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-3 w-1/2 rounded bg-muted" })]
						})]
					}, i))
				}),
				viewPhase === "matched" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4 rounded-2xl border bg-card p-5",
					"aria-live": "polite",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold",
							children: "Tuma finds and assigns the runner"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: "We’ll notify up to three nearby, verified and available runners. The first authenticated runner to accept gets the job; no admin needs to assign it."
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between border-t pt-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-muted-foreground",
								children: "Runner fee"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-xl font-bold",
								children: formatKwacha(price.total)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "lg",
							className: "w-full rounded-xl",
							onClick: () => void confirmRequest(),
							disabled: submitting,
							children: [
								submitting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : null,
								"Confirm and request runner ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
							]
						})
					]
				})
			]
		})]
	});
}
function LocationCard({ id, label, value, onChange, dot }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
		className: "space-y-3 rounded-2xl border bg-card p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
				className: "sr-only",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
				htmlFor: `${id}-area`,
				className: "flex items-center gap-2 font-semibold",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("size-2.5 rounded-full", dot) }),
					" ",
					label
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaSelect, {
				id: `${id}-area`,
				label: "Town or area",
				value: value.areaId,
				onChange: (areaId) => {
					const area = areaById(areaId);
					onChange((current) => ({
						...current,
						areaId,
						label: area.name,
						lat: area.lat,
						lng: area.lng,
						confirmed: false
					}));
				},
				dot
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: `${id}-address`,
					children: "Street, building or exact place"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					id: `${id}-address`,
					value: value.label,
					onChange: (event) => onChange((current) => ({
						...current,
						label: event.target.value,
						confirmed: false
					})),
					placeholder: "e.g. Shop 4, Manda Hill Mall"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: cn("text-xs font-medium", value.confirmed ? "text-secondary" : "text-muted-foreground"),
				children: value.confirmed ? "Map pin confirmed" : "Confirm this spot with search or the map"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: `${id}-landmark`,
					children: "Nearby landmark or directions"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					id: `${id}-landmark`,
					value: value.landmark,
					onChange: (event) => onChange((current) => ({
						...current,
						landmark: event.target.value
					})),
					placeholder: "e.g. Gate opposite the fuel station"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocationPhotos, {
				id,
				files: value.photos,
				onChange: (photos) => onChange((current) => ({
					...current,
					photos
				}))
			})
		]
	});
}
function LocationPhotos({ id, files, onChange }) {
	const previews = (0, import_react.useMemo)(() => files.map((file) => URL.createObjectURL(file)), [files]);
	(0, import_react.useEffect)(() => () => previews.forEach((url) => URL.revokeObjectURL(url)), [previews]);
	function addPhotos(list) {
		if (!list) return;
		const added = Array.from(list).filter((file) => /^image\/(jpeg|png|webp)$/.test(file.type) && file.size <= 5242880);
		onChange([...files, ...added].slice(0, 4));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
				htmlFor: `${id}-photos`,
				className: "inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-2 text-sm font-semibold hover:bg-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "size-4" }), " Add location photos"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				id: `${id}-photos`,
				type: "file",
				accept: "image/*",
				multiple: true,
				className: "sr-only",
				onChange: (event) => {
					addPhotos(event.currentTarget.files);
					event.currentTarget.value = "";
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted-foreground",
				children: "Up to 4 JPG, PNG or WebP images, 5 MB each. Photos are shared privately with the assigned runner."
			}),
			previews.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex flex-wrap gap-2",
				"aria-label": "Selected location photos",
				children: previews.map((url, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "relative",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: url,
						alt: `Location attachment ${index + 1}`,
						className: "size-16 rounded-lg border object-cover"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": `Remove photo ${index + 1}`,
						onClick: () => onChange(files.filter((_, fileIndex) => fileIndex !== index)),
						className: "absolute -right-1.5 -top-1.5 grid size-6 place-items-center rounded-full bg-foreground text-background shadow",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-3.5" })
					})]
				}, `${files[index]?.name}-${index}`))
			})
		]
	});
}
function AreaSelect({ id, label, value, onChange, dot }) {
	const cities = [...new Set(areas.map((a) => a.city))];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
			htmlFor: id,
			className: "flex items-center gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("size-2.5 rounded-full", dot) }),
				" ",
				label
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
			id,
			value,
			onChange: (e) => onChange(e.target.value),
			className: "h-11 w-full rounded-xl border bg-card px-3 text-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
			children: cities.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("optgroup", {
				label: c,
				children: areas.filter((a) => a.city === c).map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: a.id,
					children: a.name
				}, a.id))
			}, c))
		})]
	});
}
export { RequestPage as component };
