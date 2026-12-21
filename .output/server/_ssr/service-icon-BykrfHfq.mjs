import { require_jsx_runtime } from "../_libs/react2.mjs";
import { Backpack, Package, PlaneLanding, ShoppingBasket, Sparkles, Wrench } from "../_libs/lucide-react4.mjs";
// node_modules/.nitro/vite/services/ssr/assets/service-icon-BykrfHfq.js
var import_jsx_runtime = require_jsx_runtime();
var icons = {
	shopping: ShoppingBasket,
	parcel: Package,
	school: Backpack,
	airport: PlaneLanding,
	"car-service": Wrench,
	errand: Sparkles
};
function ServiceIcon({ id, ...props }) {
	const Icon = icons[id];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
		"aria-hidden": true,
		...props
	});
}
export { ServiceIcon };
