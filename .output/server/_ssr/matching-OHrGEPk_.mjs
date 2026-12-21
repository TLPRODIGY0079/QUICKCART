// node_modules/.nitro/vite/services/ssr/assets/matching-OHrGEPk_.js
/** Great-circle distance in km between two points. */
function distanceKm(a, b) {
	const R = 6371;
	const dLat = (b.lat - a.lat) * Math.PI / 180;
	const dLng = (b.lng - a.lng) * Math.PI / 180;
	const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * Math.PI / 180) * Math.cos(b.lat * Math.PI / 180) * Math.sin(dLng / 2) ** 2;
	return 2 * R * Math.asin(Math.sqrt(h));
}
function estimatePrice(service, from, to) {
	const km = distanceKm(from, to);
	return {
		km,
		total: Math.round(service.basePrice + km * service.perKm)
	};
}
var formatKwacha = (n) => `K${n.toLocaleString("en-ZM", { maximumFractionDigits: 0 })}`;
export { estimatePrice, formatKwacha };
