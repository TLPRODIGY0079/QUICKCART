import { __toESM } from "../_runtime.mjs";
import { Route, rpc } from "./router-DMUEdJp_.mjs";
import { require_react } from "../_libs/react.mjs";
import { require_jsx_runtime } from "../_libs/react2.mjs";
import { BadgeCheck } from "../_libs/lucide-react5.mjs";
import { LoaderCircle } from "../_libs/lucide-react.mjs";
import { ShieldAlert } from "../_libs/lucide-react14.mjs";
// node_modules/.nitro/vite/services/ssr/assets/verify._token-Bl5ftCGX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function VerifyRunnerPage() {
	const { token } = Route.useParams();
	const [state, setState] = (0, import_react.useState)("loading");
	const [service, setService] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		let disposed = false;
		rpc("verify_runner_qr", { p_token: token }).then((result) => {
			if (disposed) return;
			setState(result.valid ? "valid" : "invalid");
			setService(result.service_id ?? "");
		}).catch(() => {
			if (!disposed) setState("invalid");
		});
		return () => {
			disposed = true;
		};
	}, [token]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "mx-auto grid min-h-[60vh] max-w-lg place-items-center px-4 py-12",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "w-full rounded-3xl border bg-card p-8 text-center shadow-sm",
			"aria-live": "polite",
			children: [
				state === "loading" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mx-auto size-10 animate-spin text-primary" }) : state === "valid" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "mx-auto size-12 text-secondary" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "mx-auto size-12 text-destructive" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-4 font-display text-2xl font-bold",
					children: state === "loading" ? "Checking Tuma runner…" : state === "valid" ? "Verified active Tuma job" : "Code expired or invalid"
				}),
				state === "valid" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-muted-foreground",
					children: [
						"The QR code belongs to a runner assigned to an active",
						" ",
						service || "Tuma",
						" job. Check the customer’s app before handing over a parcel or person."
					]
				}) : state === "invalid" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-muted-foreground",
					children: "Ask the customer to open their Tuma request and verify the runner in the app."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "This check shows no client contact details."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-xs text-muted-foreground",
					children: "Tuma Zambia · Never hand over a parcel or passenger based only on a screenshot."
				})
			]
		})
	});
}
export { VerifyRunnerPage as component };
