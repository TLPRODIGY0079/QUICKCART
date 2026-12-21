import { __toESM } from "../_runtime.mjs";
import { Button, areas, rpc, select, supabaseConfigured, useAuth } from "./router-DMUEdJp_.mjs";
import { MiniMap } from "./mini-map-BoNyAYsK.mjs";
import { JobLive, getRealtimeClient } from "./job-live-BCtTsOol.mjs";
import { require_react } from "../_libs/react.mjs";
import { Link } from "../_libs/@tanstack/react-router+[2...].mjs";
import { require_jsx_runtime } from "../_libs/react2.mjs";
import { ArrowRight } from "../_libs/lucide-react3.mjs";
import { Bell } from "../_libs/lucide-react6.mjs";
import { LoaderCircle } from "../_libs/lucide-react.mjs";
import { MapPin } from "../_libs/lucide-react10.mjs";
import { ShieldCheck } from "../_libs/lucide-react15.mjs";
import { QRCodeSVG } from "../_libs/qrcode.react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/runners-D_aycUwv.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var serviceNames = {
	shopping: "Shop & deliver",
	parcel: "Parcel",
	school: "School pickup",
	airport: "Airport pickup",
	"car-service": "Car service",
	errand: "Errand"
};
var transitions = {
	assigned: {
		next: "at_pickup",
		label: "Arrived at pickup"
	},
	at_pickup: {
		next: "in_progress",
		label: "Start delivery"
	},
	in_progress: {
		next: "completed",
		label: "Mark delivered"
	}
};
function RunnerInbox() {
	const { user } = useAuth();
	const userId = user?.id;
	const [role, setRole] = (0, import_react.useState)(null);
	const [online, setOnline] = (0, import_react.useState)(false);
	const [offers, setOffers] = (0, import_react.useState)([]);
	const [activeJob, setActiveJob] = (0, import_react.useState)(null);
	const [qrUrl, setQrUrl] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const activeJobId = activeJob?.id;
	const lastLocationSentAt = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => {
		let stopped = false;
		let channel;
		async function refresh() {
			if (!userId || !supabaseConfigured) return;
			try {
				const [profiles, runnerRows, offerRows, jobs] = await Promise.all([
					select(`profiles?select=role,runner_status&id=eq.${encodeURIComponent(userId)}&limit=1`),
					select(`runner_profiles?select=is_online&user_id=eq.${encodeURIComponent(userId)}&limit=1`),
					select(`job_offers?select=id,job_id,expires_at,jobs(id,service_id,pickup_label,pickup_landmark,dropoff_label,dropoff_landmark,notes,price_zmw,status)&runner_id=eq.${encodeURIComponent(userId)}&status=eq.pending&expires_at=gt.${encodeURIComponent((/* @__PURE__ */ new Date()).toISOString())}&order=created_at.desc&limit=10`),
					select(`jobs?select=id,runner_id,service_id,pickup_label,pickup_landmark,dropoff_label,dropoff_landmark,notes,price_zmw,status&runner_id=eq.${encodeURIComponent(userId)}&status=in.(assigned,at_pickup,in_progress)&limit=1`)
				]);
				if (stopped) return;
				setRole(profiles[0]?.role === "runner" ? profiles[0].runner_status : "not_runner");
				setOnline(runnerRows[0]?.is_online ?? false);
				setOffers(offerRows);
				setActiveJob(jobs[0] ?? null);
			} catch (cause) {
				if (!stopped) setError(cause instanceof Error ? cause.message : "Could not load runner updates.");
			}
		}
		async function subscribe() {
			await refresh();
			if (!userId || !supabaseConfigured || stopped) return;
			try {
				const client = await getRealtimeClient();
				if (stopped) return;
				channel = client.channel(`user:${userId}:notifications`, { config: { private: true } }).on("broadcast", { event: "notification" }, () => void refresh()).subscribe((state) => {
					if (state === "SUBSCRIBED") refresh();
				});
			} catch (cause) {
				if (!stopped) setError(cause instanceof Error ? cause.message : "Live notifications could not connect.");
			}
		}
		subscribe();
		return () => {
			stopped = true;
			if (channel) channel.unsubscribe();
		};
	}, [userId]);
	(0, import_react.useEffect)(() => {
		if (!activeJobId) return;
		let disposed = false;
		rpc("runner_issue_job_qr", { p_job_id: activeJobId }).then(({ runner_qr_token }) => {
			if (!disposed) setQrUrl(`${window.location.origin}/verify/${runner_qr_token}`);
		}).catch((cause) => {
			if (!disposed) setError(cause instanceof Error ? cause.message : "The verification QR could not be refreshed.");
		});
		if (!navigator.geolocation) return () => {
			disposed = true;
		};
		lastLocationSentAt.current = 0;
		const watch = navigator.geolocation.watchPosition(({ coords }) => {
			if (Date.now() - lastLocationSentAt.current < 15e3) return;
			lastLocationSentAt.current = Date.now();
			rpc("runner_update_location", {
				p_lat: coords.latitude,
				p_lng: coords.longitude,
				p_bearing: coords.heading,
				p_accuracy_m: coords.accuracy
			}).catch((cause) => setError(cause instanceof Error ? cause.message : "Location update failed."));
		}, () => setError("Allow location access while delivering so the client can follow your route."), {
			enableHighAccuracy: true,
			maximumAge: 3e3,
			timeout: 1e4
		});
		return () => {
			disposed = true;
			navigator.geolocation.clearWatch(watch);
		};
	}, [activeJobId]);
	async function setAvailability(next) {
		if (!user) return;
		setBusy(true);
		setError("");
		navigator.geolocation.getCurrentPosition(async ({ coords }) => {
			try {
				await rpc("runner_set_online_with_location", {
					p_is_online: next,
					p_lat: coords.latitude,
					p_lng: coords.longitude
				});
				setOnline(next);
			} catch (cause) {
				setError(cause instanceof Error ? cause.message : "Availability could not be changed.");
			} finally {
				setBusy(false);
			}
		}, () => {
			setError("Allow location access to go online and receive nearby jobs.");
			setBusy(false);
		}, {
			enableHighAccuracy: true,
			timeout: 1e4
		});
	}
	async function accept(offer) {
		setBusy(true);
		setError("");
		try {
			const result = await rpc("accept_job_offer", { p_offer_id: offer.id });
			const url = `${window.location.origin}/verify/${result.runner_qr_token}`;
			setQrUrl(url);
			setOffers((current) => current.filter((item) => item.id !== offer.id));
			setActiveJob({
				...offer.jobs,
				runner_id: user.id,
				status: "assigned"
			});
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : "Another runner may have accepted this job.");
			setOffers((current) => current.filter((item) => item.id !== offer.id));
		} finally {
			setBusy(false);
		}
	}
	async function advanceJob() {
		if (!activeJob) return;
		const transition = transitions[activeJob.status];
		if (!transition) return;
		setBusy(true);
		setError("");
		try {
			await rpc("runner_set_job_status", {
				p_job_id: activeJob.id,
				p_status: transition.next
			});
			if (transition.next === "completed") {
				setActiveJob(null);
				setQrUrl("");
			} else setActiveJob((current) => current ? {
				...current,
				status: transition.next
			} : current);
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : "The job update could not be saved.");
		} finally {
			setBusy(false);
		}
	}
	if (!user || !supabaseConfigured) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-8 rounded-2xl border bg-card p-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-semibold",
			children: "Runner notifications"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-sm text-muted-foreground",
			children: "Sign in with a verified runner account to receive private job offers, chat messages and delivery updates."
		})]
	});
	if (role === "not_runner") return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mb-8 space-y-4 rounded-3xl border bg-card p-5",
		"aria-label": "Live runner inbox",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "flex items-center gap-2 font-display text-xl font-bold",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "size-5 text-primary" }), " Live job inbox"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: "Private, saved offers and in-app notifications."
				})] }), role === "active" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: online ? "secondary" : "outline",
					disabled: busy,
					onClick: () => void setAvailability(!online),
					children: [busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : null, online ? "Go offline" : "Go online"]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "rounded-full bg-muted px-3 py-1 text-xs font-semibold",
					children: "Verification pending"
				})]
			}),
			role !== "active" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-xl bg-muted p-3 text-sm",
				children: "Runner accounts receive offers after verification. Your role is saved by Tuma; runner eligibility is controlled separately."
			}),
			activeJob && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "rounded-2xl border border-secondary/40 bg-secondary/5 p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-semibold uppercase tracking-wide text-secondary",
						children: [
							"Active job ·",
							" ",
							serviceNames[activeJob.service_id] ?? activeJob.service_id
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 font-semibold",
						children: [
							activeJob.pickup_label,
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "inline size-3" }),
							" ",
							activeJob.dropoff_label
						]
					}),
					activeJob.pickup_landmark && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: ["Pickup: ", activeJob.pickup_landmark]
					}),
					activeJob.notes && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm",
						children: activeJob.notes
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1 text-xs text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-3.5" }), " Live location sharing is on"]
						}), transitions[activeJob.status] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							disabled: busy,
							onClick: () => void advanceJob(),
							children: transitions[activeJob.status].label
						})]
					}),
					qrUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-wrap items-center gap-4 rounded-xl bg-background p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QRCodeSVG, {
							value: qrUrl,
							size: 132,
							level: "M",
							includeMargin: true
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-center gap-1 font-semibold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-4 text-secondary" }), " Tuma job verification"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: "Show this QR at pickup or hand-off. It opens a Tuma check that verifies this active job without revealing the client’s details."
							})]
						})]
					}),
					user && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JobLive, {
							jobId: activeJob.id,
							userId: user.id,
							status: activeJob.status,
							audience: "runner"
						})
					})
				]
			}),
			offers.length === 0 && !activeJob && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-xl border border-dashed p-5 text-center text-sm text-muted-foreground",
				children: role === "active" && online ? "You’re online. New nearby requests will appear here." : "No active runner offers."
			}),
			offers.map((offer) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-semibold uppercase tracking-wide text-primary",
							children: [
								serviceNames[offer.jobs.service_id] ?? offer.jobs.service_id,
								" · expires ",
								new Date(offer.expires_at).toLocaleTimeString()
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 font-semibold",
							children: [
								offer.jobs.pickup_label,
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "inline size-3" }),
								" ",
								offer.jobs.dropoff_label
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: [offer.jobs.pickup_landmark, offer.jobs.notes ? ` · ${offer.jobs.notes}` : ""]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-display text-lg font-bold",
						children: ["K", offer.jobs.price_zmw]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						disabled: busy || role !== "active",
						onClick: () => void accept(offer),
						children: "Accept job"
					})]
				})]
			}, offer.id)),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "status",
				className: "text-sm text-destructive",
				children: error
			})
		]
	});
}
function RunnersPage() {
	const center = areas.find((area) => area.id === "cairo-road");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto max-w-content px-4 py-10 sm:px-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.65fr)]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold uppercase tracking-widest text-primary",
					children: "Runner app"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-1 font-display text-4xl font-bold sm:text-5xl",
					children: "Jobs near you"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 max-w-lg text-muted-foreground",
					children: "Go online to receive private offers matched to your service, vehicle, verification and current location."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-7",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RunnerInbox, {})
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "space-y-4 lg:sticky lg:top-24 lg:self-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniMap, {
					pins: [{
						id: "lusaka",
						lat: center.lat,
						lng: center.lng,
						label: center.name,
						kind: "me"
					}],
					route: false,
					className: "aspect-square"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl bg-secondary p-6 text-secondary-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-xl font-bold",
							children: "Join the runner network"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm opacity-85",
							children: "Create a runner account, add your vehicle and service areas, then complete verification before receiving offers."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "outline",
							className: "mt-4 rounded-full border-transparent bg-background text-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/login",
								children: ["Sign in or create an account ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 flex items-start gap-2 text-xs opacity-80",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "mt-0.5 size-3.5 shrink-0" }), "Location is shared only while you are online for an active request."]
						})
					]
				})]
			})]
		})
	});
}
export { RunnersPage as component };
