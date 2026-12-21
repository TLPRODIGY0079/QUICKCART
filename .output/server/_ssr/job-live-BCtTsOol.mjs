import { __toESM } from "../_runtime.mjs";
import { Button, insert, select } from "./router-DMUEdJp_.mjs";
import { Input } from "./input-D_KmcqgL.mjs";
import { require_react } from "../_libs/react.mjs";
import { require_jsx_runtime } from "../_libs/react2.mjs";
import { LoaderCircle } from "../_libs/lucide-react.mjs";
import { MapPin } from "../_libs/lucide-react10.mjs";
import { Send } from "../_libs/lucide-react13.mjs";
// node_modules/.nitro/vite/services/ssr/assets/job-live-BCtTsOol.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var token = void 0;
function LiveRouteMap({ pickup, dropoff, runner, status }) {
	const containerRef = (0, import_react.useRef)(null);
	const mapRef = (0, import_react.useRef)(null);
	const markersRef = (0, import_react.useRef)({});
	const loadedRef = (0, import_react.useRef)(false);
	const routeCoordinatesRef = (0, import_react.useRef)([]);
	(0, import_react.useRef)(null);
	const [is3d, setIs3d] = (0, import_react.useState)(false);
	const [mapError, setMapError] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (!containerRef.current || true) return;
		let disposed = false;
		let map = null;
		import("../_libs/mapbox-gl.mjs").then((n) => /* @__PURE__ */ __toESM(n.require_mapbox_gl())).then(({ default: mapboxgl }) => {
			if (disposed || !containerRef.current) return;
			mapboxgl.accessToken = token;
			const center = runner ?? pickup;
			const instance = new mapboxgl.Map({
				container: containerRef.current,
				style: "mapbox://styles/mapbox/streets-v12",
				center: [center.lng, center.lat],
				zoom: 13,
				pitch: 25
			});
			map = instance;
			mapRef.current = instance;
			instance.addControl(new mapboxgl.NavigationControl(), "top-right");
			const makeMarker = (key, point, color, label) => {
				if (!markersRef.current[key]) markersRef.current[key] = new mapboxgl.Marker({ color }).setLngLat([point.lng, point.lat]).addTo(instance);
				markersRef.current[key].setLngLat([point.lng, point.lat]).getElement().setAttribute("aria-label", label);
			};
			makeMarker("pickup", pickup, "#b85c38", "Pickup");
			makeMarker("dropoff", dropoff, "#23483c", "Drop-off");
			if (runner) makeMarker("runner", runner, "#286bd6", "Runner live location");
			instance.on("load", () => {
				if (disposed) return;
				instance.addSource("delivery-route", {
					type: "geojson",
					data: {
						type: "Feature",
						properties: {},
						geometry: {
							type: "LineString",
							coordinates: routeCoordinatesRef.current
						}
					}
				});
				instance.addLayer({
					id: "delivery-route-line",
					type: "line",
					source: "delivery-route",
					layout: {
						"line-join": "round",
						"line-cap": "round"
					},
					paint: {
						"line-color": "#b85c38",
						"line-width": 5,
						"line-opacity": .9
					}
				});
				loadedRef.current = true;
			});
		}).catch(() => setMapError("The live map could not load. Check the connection and Mapbox token restrictions."));
		return () => {
			disposed = true;
			map?.remove();
			mapRef.current = null;
			markersRef.current = {};
			loadedRef.current = false;
		};
	}, [token]);
	(0, import_react.useEffect)(() => {
		if (!mapRef.current) return;
		const syncMarker = (key, point, color, label) => {
			const existing = markersRef.current[key];
			if (!point) {
				existing?.remove();
				delete markersRef.current[key];
				return;
			}
			if (!existing) import("../_libs/mapbox-gl.mjs").then((n) => /* @__PURE__ */ __toESM(n.require_mapbox_gl())).then(({ default: mapboxgl }) => {
				if (!mapRef.current || markersRef.current[key]) return;
				markersRef.current[key] = new mapboxgl.Marker({ color }).setLngLat([point.lng, point.lat]).addTo(mapRef.current);
				markersRef.current[key].getElement().setAttribute("aria-label", label);
			});
			else existing.setLngLat([point.lng, point.lat]);
		};
		syncMarker("pickup", pickup, "#b85c38", "Pickup");
		syncMarker("dropoff", dropoff, "#23483c", "Drop-off");
		syncMarker("runner", runner, "#286bd6", "Runner live location");
	}, [
		pickup,
		dropoff,
		runner
	]);
	(0, import_react.useEffect)(() => {}, [
		runner,
		status,
		pickup,
		dropoff
	]);
	(0, import_react.useEffect)(() => {
		const map = mapRef.current;
		if (!map || runner) return;
		map.fitBounds([[Math.min(pickup.lng, dropoff.lng), Math.min(pickup.lat, dropoff.lat)], [Math.max(pickup.lng, dropoff.lng), Math.max(pickup.lat, dropoff.lat)]], {
			padding: 60,
			maxZoom: 14,
			duration: 400
		});
	}, [
		pickup,
		dropoff,
		runner
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid h-72 place-items-center rounded-2xl border bg-muted p-6 text-center text-sm text-muted-foreground",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "mx-auto mb-2 size-5" }), "Set VITE_MAPBOX_ACCESS_TOKEN to show the live route map."] })
	});
}
/** Realtime is shared per browser tab and always uses the current user's JWT. */
async function getRealtimeClient() {
	throw new Error("Supabase is not configured for this site.");
}
function parsePoint(value) {
	if (typeof value === "object" && value !== null && "coordinates" in value) {
		const coordinates = value.coordinates;
		if (Array.isArray(coordinates) && typeof coordinates[0] === "number" && typeof coordinates[1] === "number") return {
			lng: coordinates[0],
			lat: coordinates[1]
		};
	}
	if (typeof value !== "string") return null;
	const numbers = value.replace(/^SRID=\d+;/i, "").match(/-?\d+(?:\.\d+)?/g)?.map(Number);
	return numbers && numbers.length >= 2 ? {
		lng: numbers.at(-2),
		lat: numbers.at(-1)
	} : null;
}
var statuses = {
	requested: "No runner was available when this request was sent",
	offer_pending: "Nearby runners have been notified",
	assigned: "A runner accepted and is heading to pickup",
	at_pickup: "Runner is at the pickup location",
	in_progress: "Your delivery is on the way",
	completed: "Delivery completed",
	cancelled: "Request cancelled"
};
function JobLive({ jobId, userId, status: initialStatus, audience = "client" }) {
	const [status, setStatus] = (0, import_react.useState)(initialStatus);
	const [pickup, setPickup] = (0, import_react.useState)(null);
	const [dropoff, setDropoff] = (0, import_react.useState)(null);
	const [messages, setMessages] = (0, import_react.useState)([]);
	const [events, setEvents] = (0, import_react.useState)([]);
	const [runnerPoint, setRunnerPoint] = (0, import_react.useState)(null);
	const [draft, setDraft] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [sending, setSending] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		let disposed = false;
		let updateChannel;
		let chatChannel;
		async function loadSnapshot() {
			const [jobRows, eventRows, messageRows, trackingRows] = await Promise.all([
				select(`jobs?select=status,pickup_label,pickup_location,dropoff_label,dropoff_location&id=eq.${encodeURIComponent(jobId)}&limit=1`),
				select(`job_events?select=id,kind,created_at&job_id=eq.${encodeURIComponent(jobId)}&order=created_at.asc&limit=40`),
				select(`job_messages?select=id,job_id,sender_id,body,created_at&job_id=eq.${encodeURIComponent(jobId)}&order=created_at.asc&limit=100`),
				select(`job_tracking?select=location,updated_at&job_id=eq.${encodeURIComponent(jobId)}&limit=1`)
			]);
			if (disposed) return;
			if (jobRows[0]) {
				setStatus(jobRows[0].status);
				const pickupPoint = parsePoint(jobRows[0].pickup_location);
				const dropoffPoint = parsePoint(jobRows[0].dropoff_location);
				if (pickupPoint) setPickup({
					id: "pickup",
					label: jobRows[0].pickup_label,
					...pickupPoint
				});
				if (dropoffPoint) setDropoff({
					id: "dropoff",
					label: jobRows[0].dropoff_label,
					...dropoffPoint
				});
			}
			setEvents(eventRows);
			setMessages(messageRows);
			const trackPoint = parsePoint(trackingRows[0]?.location);
			if (trackPoint) setRunnerPoint({
				...trackPoint,
				updated_at: trackingRows[0].updated_at
			});
			setLoading(false);
		}
		async function connect() {
			try {
				await loadSnapshot();
				if (disposed) return;
				const client = await getRealtimeClient();
				if (disposed) return;
				updateChannel = client.channel(`job:${jobId}:updates`, { config: { private: true } }).on("broadcast", { event: "job_event" }, async (message) => {
					const event = message.payload;
					setEvents((previous) => previous.some((item) => item.id === event.id) ? previous : [...previous, event]);
					await loadSnapshot();
				}).on("broadcast", { event: "runner_location" }, (message) => {
					setRunnerPoint(message.payload);
				}).subscribe((state) => {
					if (state === "SUBSCRIBED") loadSnapshot();
				});
				chatChannel = client.channel(`job:${jobId}:chat`, { config: { private: true } }).on("broadcast", { event: "message" }, (message) => {
					const next = message.payload;
					setMessages((previous) => previous.some((item) => item.id === next.id) ? previous : [...previous, next]);
				}).subscribe((state) => {
					if (state === "SUBSCRIBED") loadSnapshot();
				});
			} catch (cause) {
				if (!disposed) {
					setError(cause instanceof Error ? cause.message : "Could not connect to this job.");
					setLoading(false);
				}
			}
		}
		connect();
		return () => {
			disposed = true;
			if (updateChannel) updateChannel.unsubscribe();
			if (chatChannel) chatChannel.unsubscribe();
		};
	}, [jobId]);
	async function sendMessage(event) {
		event.preventDefault();
		const body = draft.trim();
		if (!body || sending) return;
		setSending(true);
		setError("");
		try {
			await insert("job_messages", {
				job_id: jobId,
				sender_id: userId,
				body
			});
			setDraft("");
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : "Message could not be sent.");
		} finally {
			setSending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl border bg-card p-4",
				"aria-live": "polite",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold uppercase tracking-wide text-primary",
						children: "Request status"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 font-semibold",
						children: statuses[status] ?? "Request update"
					}),
					loading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 inline-flex items-center gap-2 text-xs text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3 animate-spin" }), " Connecting to live updates…"]
					}),
					!loading && status === "requested" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: "Please try again later. This request is saved, and you can return to its details from this link."
					}),
					runnerPoint && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 inline-flex items-center gap-1 text-xs text-secondary",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-3.5" }),
							" Live location updated",
							" ",
							new Date(runnerPoint.updated_at).toLocaleTimeString()
						]
					})
				]
			}),
			pickup && dropoff && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LiveRouteMap, {
				pickup,
				dropoff,
				runner: runnerPoint,
				status
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl border bg-card p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-semibold",
						children: ["Chat with your ", audience === "client" ? "runner" : "client"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 max-h-72 space-y-2 overflow-y-auto",
						"aria-live": "polite",
						children: [messages.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "Messages will appear here when a runner accepts."
						}), messages.map((message) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `max-w-[88%] rounded-2xl px-3 py-2 text-sm ${message.sender_id === userId ? "ml-auto bg-secondary text-secondary-foreground" : "bg-muted"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mb-1 text-[10px] font-semibold opacity-70",
									children: message.sender_id === userId ? "You" : audience === "client" ? "Runner" : "Client"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "whitespace-pre-wrap break-words",
									children: message.body
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
									className: "mt-1 block text-right text-[10px] opacity-60",
									children: new Date(message.created_at).toLocaleTimeString()
								})
							]
						}, message.id))]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: sendMessage,
						className: "mt-3 flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: draft,
							onChange: (event) => setDraft(event.target.value),
							maxLength: 2e3,
							placeholder: "Write a message",
							"aria-label": "Message your runner",
							disabled: ![
								"assigned",
								"at_pickup",
								"in_progress"
							].includes(status)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							size: "icon",
							"aria-label": "Send message",
							disabled: sending || !draft.trim() || ![
								"assigned",
								"at_pickup",
								"in_progress"
							].includes(status),
							children: sending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {})
						})]
					})
				]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "status",
				className: "text-sm text-destructive",
				children: error
			}),
			events.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted-foreground",
				children: "Live updates are backed by saved job events, so reconnecting restores the timeline."
			})
		]
	});
}
export { JobLive, getRealtimeClient };
