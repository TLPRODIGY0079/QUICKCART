import { __toESM } from "../_runtime.mjs";
import { Button, Logo, useAuth } from "./router-DMUEdJp_.mjs";
import { Input } from "./input-D_KmcqgL.mjs";
import { Label } from "./label-CoapjrAo.mjs";
import { cdnImg } from "./img-DtV-OB8p.mjs";
import { require_react } from "../_libs/react.mjs";
import { require_jsx_runtime } from "../_libs/react2.mjs";
import { toast } from "../_libs/sonner.mjs";
// node_modules/.nitro/vite/services/ssr/assets/login-D9wRxqUB.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var intents = [
	{
		id: "client",
		label: "I want to send a runner"
	},
	{
		id: "runner",
		label: "I want to earn as a runner"
	},
	{
		id: "store",
		label: "I own a store"
	}
];
function LoginPage() {
	const { signIn, signUp, startDemo, configured } = useAuth();
	const [mode, setMode] = (0, import_react.useState)("in");
	const [name, setName] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [intent, setIntent] = (0, import_react.useState)("client");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	async function submit(e) {
		e.preventDefault();
		setError("");
		if (mode === "up" && (name.trim().length < 2 || phone.trim().length < 9)) {
			setError("Please enter your name and a valid phone number.");
			return;
		}
		setBusy(true);
		try {
			if (mode === "in") await signIn(email.trim(), password);
			else if (!(await signUp(email.trim(), password, {
				full_name: name.trim(),
				phone: phone.trim(),
				requested_role: intent
			})).confirmed) {
				toast.success("Check your email to confirm your account, then sign in.");
				setMode("in");
			}
		} catch (err) {
			setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid min-h-dvh lg:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative hidden lg:block",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: cdnImg("hero-runner.png"),
					alt: "A smiling Tuma runner on a motorbike with a bag of fresh vegetables at a Lusaka market",
					className: "absolute inset-0 size-full object-cover"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute bottom-10 left-10 right-10 text-white",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-display text-4xl font-extrabold leading-tight",
						children: [
							"Tuma someone.",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"For anything."
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 max-w-md text-white/85",
						children: "Groceries, parcels, school pickups and more, matched to a trusted runner near you anywhere in Zambia."
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex items-center justify-center px-4 py-10 sm:px-8",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-md",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-8 font-display text-3xl font-bold",
						children: mode === "in" ? "Welcome back" : "Create your account"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-muted-foreground",
						children: mode === "in" ? "Sign in to book a runner or manage your jobs." : "It takes under a minute."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: submit,
						className: "mt-6 space-y-4",
						noValidate: true,
						children: [
							mode === "up" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "name",
										children: "Full name"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "name",
										autoComplete: "name",
										value: name,
										onChange: (e) => setName(e.target.value),
										placeholder: "Chileshe Mwansa"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "phone",
										children: "Phone (WhatsApp)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "phone",
										type: "tel",
										autoComplete: "tel",
										value: phone,
										onChange: (e) => setPhone(e.target.value),
										placeholder: "097 123 4567"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
									className: "space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
											className: "text-sm font-medium",
											children: "I'm here to…"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid gap-2",
											children: intents.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5 text-sm " + (intent === i.id ? "border-primary bg-primary/5" : "border-border"),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "radio",
													name: "intent",
													className: "accent-[var(--primary)]",
													checked: intent === i.id,
													onChange: () => setIntent(i.id)
												}), i.label]
											}, i.id))
										}),
										intent !== "client" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted-foreground",
											children: "Runner and store accounts are reviewed by our team before they go live. You can order as a client in the meantime."
										})
									]
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "email",
									children: "Email"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "email",
									type: "email",
									autoComplete: "email",
									value: email,
									onChange: (e) => setEmail(e.target.value),
									placeholder: "you@example.com"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "password",
									children: "Password"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "password",
									type: "password",
									autoComplete: mode === "in" ? "current-password" : "new-password",
									minLength: 6,
									value: password,
									onChange: (e) => setPassword(e.target.value),
									placeholder: "At least 6 characters"
								})]
							}),
							error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								role: "alert",
								className: "rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive",
								children: error
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								size: "lg",
								className: "w-full rounded-full",
								disabled: busy || !email || password.length < 6,
								children: busy ? "Please wait…" : mode === "in" ? "Sign in" : "Create account"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-5 text-center text-sm text-muted-foreground",
						children: [
							mode === "in" ? "New to Tuma?" : "Already have an account?",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "font-semibold text-primary hover:underline",
								onClick: () => {
									setMode(mode === "in" ? "up" : "in");
									setError("");
								},
								children: mode === "in" ? "Create an account" : "Sign in"
							})
						]
					}),
					!configured && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 rounded-lg border border-dashed border-border p-4 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-medium",
								children: "Supabase is not connected yet"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-muted-foreground",
								children: "Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to sign in for real. Until then you can look around in demo mode."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "outline",
								className: "mt-3 rounded-full",
								onClick: startDemo,
								children: "Continue in demo mode"
							})
						]
					})
				]
			})
		})]
	});
}
export { LoginPage as component };
