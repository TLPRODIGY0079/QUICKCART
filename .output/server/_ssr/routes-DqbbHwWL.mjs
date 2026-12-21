import { __toESM } from "../_runtime.mjs";
import { Button, areaById, areas, cn, runners, services, stats, stores } from "./router-DMUEdJp_.mjs";
import { ServiceIcon } from "./service-icon-BykrfHfq.mjs";
import { MiniMap } from "./mini-map-BoNyAYsK.mjs";
import { cdnImg } from "./img-DtV-OB8p.mjs";
import { formatKwacha } from "./matching-OHrGEPk_.mjs";
import { require_react } from "../_libs/react.mjs";
import { Link } from "../_libs/@tanstack/react-router+[2...].mjs";
import { require_jsx_runtime } from "../_libs/react2.mjs";
import { ArrowRight } from "../_libs/lucide-react3.mjs";
import { BadgeCheck } from "../_libs/lucide-react5.mjs";
import { Bike, Smartphone, Store } from "../_libs/lucide-react7.mjs";
import { MapPin } from "../_libs/lucide-react10.mjs";
import { ShieldCheck } from "../_libs/lucide-react15.mjs";
import { Star } from "../_libs/lucide-react16.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-DqbbHwWL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Services, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HowMatching, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoresStrip, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moments, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(JoinCtas, {})
	] });
}
function Hero() {
	const [service, setService] = (0, import_react.useState)("shopping");
	const [from, setFrom] = (0, import_react.useState)("manda-hill");
	const lusaka = areas.filter((a) => a.city === "Lusaka");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "chitenge pointer-events-none absolute inset-x-0 top-0 h-full opacity-60",
			"aria-hidden": true
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mx-auto grid max-w-content items-center gap-10 px-4 py-12 sm:px-6 md:py-20 lg:grid-cols-[1.05fr_1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "animate-rise space-y-7",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-2 rounded-full border bg-white/70 backdrop-blur-[30px] saturate-[200%] border-white/30 px-3 py-1 text-xs font-semibold text-secondary",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-secondary" }),
							" ",
							stats.runners,
							" runners online across Zambia"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "font-display text-5xl font-extrabold leading-[0.95] sm:text-6xl lg:text-7xl",
						children: [
							"Tuma someone.",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-primary",
								children: "For anything."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "max-w-lg text-lg text-muted-foreground",
						children: "Groceries from Soweto Market, a parcel to Kitwe, the kids from school, a guest from KKIA, your car to the garage. Tell us what you need and we match the closest trusted runner in minutes."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass-card tuma-glow relative overflow-hidden rounded-3xl p-4 sm:p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-3 text-sm font-semibold",
								children: "What do you need done?"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-2",
								role: "radiogroup",
								"aria-label": "Service",
								children: services.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									role: "radio",
									"aria-checked": service === s.id,
									onClick: () => setService(s.id),
									className: cn("inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors motion-reduce:transition-none", service === s.id ? "border-transparent bg-gradient-to-r from-primary via-orange-500 to-amber-500 text-white shadow-lg shadow-primary/25" : "border-border/60 bg-background/70 hover:border-primary/40 hover:bg-primary/5"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceIcon, {
										id: s.id,
										className: "size-4"
									}), s.name]
								}, s.id))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex flex-col gap-3 sm:flex-row",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex flex-1 items-center gap-2 rounded-xl border bg-background px-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
											className: "size-4 text-primary",
											"aria-hidden": true
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "sr-only",
											children: "Pickup area"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
											value: from,
											onChange: (e) => setFrom(e.target.value),
											className: "h-11 w-full bg-transparent text-sm outline-none",
											children: lusaka.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
												value: a.id,
												children: ["Start from ", a.name]
											}, a.id))
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									size: "lg",
									className: "h-11 rounded-xl px-6",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/request",
										search: {
											service,
											from
										},
										children: ["Find a runner ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
									})
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "grid max-w-md grid-cols-3 gap-4 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted-foreground",
								children: "Avg. match"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "font-display text-2xl font-bold",
								children: stats.avgMatch
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted-foreground",
								children: "Towns"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "font-display text-2xl font-bold",
								children: stats.towns
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted-foreground",
								children: "Rating"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
								className: "flex items-center gap-1 font-display text-2xl font-bold",
								children: [
									stats.rating,
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
										className: "size-4 fill-primary text-primary",
										"aria-hidden": true
									})
								]
							})] })
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "animate-rise relative [animation-delay:150ms]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: cdnImg("hero-runner.png"),
						srcSet: `${cdnImg("hero-runner.png")} 600w, ${cdnImg("hero-runner.png")} 900w, ${cdnImg("hero-runner.png")} 1300w`,
						sizes: "(min-width: 1024px) 560px, 100vw",
						alt: "A smiling Tuma runner on a motorbike carrying fresh vegetables from a Lusaka market",
						className: "aspect-[4/5] w-full rounded-[2rem] object-cover object-[60%_center] shadow-2xl sm:aspect-[5/4] lg:aspect-[4/5]",
						fetchPriority: "high"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute -left-3 top-8 flex items-center gap-3 rounded-2xl bg-white/70 backdrop-blur-[30px] saturate-[200%] border border-white/30 p-3 shadow-lg sm:-left-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-10 place-items-center rounded-full bg-secondary font-bold text-secondary-foreground",
							children: "MB"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold",
								children: "Mwila is 4 min away"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground",
								children: "1.2 km from Manda Hill"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute -right-2 bottom-8 w-56 rounded-2xl bg-white/70 backdrop-blur-[30px] saturate-[200%] border border-white/30 p-4 shadow-lg sm:-right-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground",
								children: "Order · Shop & deliver"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 font-semibold",
								children: "Kapenta, tomatoes, chicken"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 h-1.5 overflow-hidden rounded-full bg-muted",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-full w-2/3 rounded-full bg-primary" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xs text-muted-foreground",
								children: "Shopping at Soweto Market…"
							})
						]
					})
				]
			})]
		})]
	});
}
function Services() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-content px-4 py-16 sm:px-6",
		"aria-labelledby": "services-h",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-10 flex flex-wrap items-end justify-between gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-semibold uppercase tracking-widest text-primary",
				children: "One app, every errand"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				id: "services-h",
				className: "mt-2 font-display text-4xl font-bold sm:text-5xl",
				children: "If it needs doing, a runner can do it."
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "outline",
				className: "rounded-full",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/request",
					children: "See all services"
				})
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
			children: services.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/request",
				search: { service: s.id },
				className: cn("group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/45 p-6 shadow-md backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl motion-reduce:transition-none before:pointer-events-none before:absolute before:-right-12 before:-top-12 before:size-40 before:rounded-full before:bg-white/15 before:blur-3xl", i === 0 ? "bg-gradient-to-br from-primary via-orange-500 to-amber-500 text-white shadow-xl shadow-primary/20 lg:row-span-2" : i === 2 ? "bg-gradient-to-br from-secondary via-emerald-700 to-teal-600 text-white shadow-xl shadow-secondary/20" : "bg-gradient-to-br from-card via-card to-primary/5 hover:border-primary/30"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn("grid size-12 place-items-center rounded-2xl", i === 0 || i === 2 ? "bg-white/15" : "bg-accent text-accent-foreground"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceIcon, {
								id: s.id,
								className: "size-6"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: cn("mt-5 font-display font-bold", i === 0 ? "text-3xl" : "text-xl"),
							children: s.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: cn("mt-2", i === 0 || i === 2 ? "opacity-85" : "text-muted-foreground"),
							children: s.tagline
						}),
						i === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-6 max-w-xs text-sm opacity-75",
							children: ["e.g. ", s.example]
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex items-center justify-between text-sm font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["From ", formatKwacha(s.basePrice)] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1 transition-transform group-hover:translate-x-1",
							children: ["Book ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
						})]
					}),
					s.needsVerifiedRunner && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "absolute right-5 top-5 inline-flex items-center gap-1 rounded-full bg-background/90 px-2 py-0.5 text-[11px] font-semibold text-secondary",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "size-3" }), " Verified only"]
					})
				]
			}, s.id))
		})]
	});
}
function HowMatching() {
	const pickup = areaById("soweto");
	const dropoff = areaById("kabulonga");
	const pins = [
		{
			id: "a",
			lat: pickup.lat,
			lng: pickup.lng,
			label: "Soweto Market",
			kind: "pickup"
		},
		{
			id: "b",
			lat: dropoff.lat,
			lng: dropoff.lng,
			label: "Your home, Kabulonga",
			kind: "dropoff"
		},
		...runners.filter((r) => r.lat < -15.3 && r.lat > -15.46 && r.lng < 28.38).map((r) => ({
			id: r.id,
			lat: r.lat,
			lng: r.lng,
			label: r.name,
			kind: r.id === "r3" ? "runner-best" : "runner"
		}))
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "bg-foreground py-20 text-background",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-content items-center gap-12 px-4 sm:px-6 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold uppercase tracking-widest text-primary",
					children: "Smart matching"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 font-display text-4xl font-bold sm:text-5xl",
					children: "The runner closest to the job, not just to you."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-10 space-y-7",
					children: [
						{
							t: "Tell us the job",
							d: "Pick a service, where the item or person is, and where it needs to go. Add a shopping list or notes."
						},
						{
							t: "We match by the pickup point",
							d: "Tuma ranks runners by distance to where the job starts (the shop, school or airport), then by rating, vehicle and specialty."
						},
						{
							t: "Track, chat & pay",
							d: "Follow your runner live, approve substitutions, and pay with mobile money or card when it is done."
						}
					].map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-9 shrink-0 place-items-center rounded-full bg-primary font-display font-bold text-primary-foreground",
							children: i + 1
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg font-bold",
							children: s.t
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-background/65",
							children: s.d
						})] })]
					}, s.t))
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniMap, {
					pins,
					className: "aspect-square border-background/10"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl bg-card p-4 text-card-foreground shadow-xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-10 place-items-center rounded-full bg-secondary font-bold text-secondary-foreground",
							children: "JP"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold",
							children: "Joseph P. · 0.9 km from Soweto"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "Motorbike · ★ 4.88 · 2,210 trips"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "hidden rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground sm:inline",
						children: "Best match"
					})]
				})]
			})]
		})
	});
}
function StoresStrip() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-content px-4 py-20 sm:px-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-8 flex flex-wrap items-end justify-between gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold uppercase tracking-widest text-primary",
					children: "Shop local"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 font-display text-4xl font-bold",
					children: "Stores on Tuma"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 max-w-lg text-muted-foreground",
					children: "From market stalls to pharmacies, browse what is in stock and a runner brings it to you."
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "outline",
				className: "rounded-full",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/stores",
					children: "Browse all stores"
				})
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6",
			children: stores.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/stores/$storeId",
				params: { storeId: s.id },
				className: "group w-64 shrink-0 snap-start overflow-hidden rounded-3xl border bg-card transition-shadow hover:shadow-lg",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: cn("grid h-28 place-items-center bg-gradient-to-br text-5xl", s.accent),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "transition-transform group-hover:scale-110 motion-reduce:transition-none",
						children: s.emoji
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold",
							children: s.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted-foreground",
							children: [
								s.category,
								" · ",
								areaById(s.areaId)?.name
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 flex items-center gap-1 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
									className: "size-3.5 fill-primary text-primary",
									"aria-hidden": true
								}),
								" ",
								s.rating,
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-muted-foreground",
									children: [
										"(",
										s.reviews,
										")"
									]
								})
							]
						})
					]
				})]
			}, s.id))
		})]
	});
}
function Moments() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto grid max-w-content gap-6 px-4 sm:px-6 md:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
			className: "relative overflow-hidden rounded-[2rem]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: cdnImg("school-pickup.png"),
				alt: "A verified Tuma driver opening the car door for two schoolchildren",
				loading: "lazy",
				className: "aspect-[4/3] w-full object-cover"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
				className: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6 pt-20 text-white",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex items-center gap-2 text-sm font-semibold",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-4" }), " Family-safe runs"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 font-display text-2xl font-bold",
					children: "School pickups with a shared PIN, live tracking and a verified driver."
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
			className: "relative overflow-hidden rounded-[2rem]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: cdnImg("market.png"),
				alt: "A market vendor handing a bag of produce to a runner",
				loading: "lazy",
				className: "aspect-[4/3] w-full object-cover"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
				className: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6 pt-20 text-white",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex items-center gap-2 text-sm font-semibold",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "size-4" }), " Pay with mobile money"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 font-display text-2xl font-bold",
					children: "Your runner sends photos from the stall. Approve swaps before they buy."
				})]
			})]
		})]
	});
}
function JoinCtas() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto mt-20 grid max-w-content gap-6 px-4 sm:px-6 md:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-[2rem] bg-secondary p-8 text-secondary-foreground sm:p-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, {
					className: "size-8",
					"aria-hidden": true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 font-display text-3xl font-bold",
					children: "Earn as a runner"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 max-w-sm opacity-80",
					children: "On foot, bicycle, motorbike, car or van. Pick jobs near you, set your hours, and get paid to mobile money daily."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "outline",
					className: "mt-6 rounded-full border-transparent bg-background text-foreground",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/runners",
						children: "See jobs near you"
					})
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "chitenge rounded-[2rem] border bg-card p-8 sm:p-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, {
					className: "size-8 text-primary",
					"aria-hidden": true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 font-display text-3xl font-bold",
					children: "List your store"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 max-w-sm text-muted-foreground",
					children: "Shops, market stalls, pharmacies and restaurants: show your products to thousands of buyers. Runners handle delivery."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					className: "mt-6 rounded-full",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/business",
						children: "Create a store account"
					})
				})
			]
		})]
	});
}
export { Home as component };
