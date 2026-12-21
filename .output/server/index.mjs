globalThis.__nitro_main__ = import.meta.url;
import { H3Core, HTTPError, NodeResponse, composeMiddleware, createMatcherFromFind, defineHandler, defineLazyEventHandler, headers, memoizeRouteRulesMatcher, serve, toEventHandler } from "./_libs/h3+rou3+srvx.mjs";
import { Readable } from "node:stream";
import { promises } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
// node_modules/.pnpm/nitro@3.0.261211-rc/node_modules/nitro/dist/runtime/internal/polyfills/fast-response.mjs
if (globalThis.Response !== NodeResponse) globalThis.Response = NodeResponse;
// node_modules/.pnpm/nitro@3.0.261211-rc/node_modules/nitro/dist/runtime/_libs/hookable.mjs
function e$2(t, n, r, i) {
	for (let a = r; a < t.length; a += 1) try {
		let r = i ? i.run(() => t[a](...n)) : t[a](...n);
		if (r && typeof r.then == `function`) return Promise.resolve(r).then(() => e$2(t, n, a + 1, i));
	} catch (e) {
		return Promise.reject(e);
	}
}
var t$1 = class {
	_hooks;
	constructor() {
		this._hooks = {};
	}
	hook(e, t) {
		return !e || typeof t != `function` ? () => {} : (this._hooks[e] = this._hooks[e] || [], this._hooks[e].push(t), () => {
			t &&= (this.removeHook(e, t), void 0);
		});
	}
	removeHook(e, t) {
		let n = this._hooks[e];
		if (n) {
			let r = n.indexOf(t);
			r !== -1 && n.splice(r, 1), n.length === 0 && (this._hooks[e] = void 0);
		}
	}
	callHook(t, ...n) {
		let r = this._hooks[t];
		if (r && r.length !== 0) return e$2(r.slice(), n, 0);
	}
};
// node_modules/.pnpm/nitro@3.0.261211-rc/node_modules/nitro/dist/runtime/_libs/ufo.mjs
String.fromCharCode;
var e$1 = /%2f/gi;
function t(e = ``) {
	try {
		return decodeURIComponent(`` + e);
	} catch {
		return `` + e;
	}
}
function n(n) {
	return t(n.replace(e$1, `%252F`));
}
var r = /\/$|\/\?|\/#/;
function a(e = ``, t) {
	return t ? r.test(e) : e.endsWith(`/`);
}
function o(e = ``, t) {
	if (!t) return (a(e) ? e.slice(0, -1) : e) || `/`;
	if (!a(e, !0)) return e || `/`;
	let n = e, r = ``, i = e.indexOf(`#`);
	i !== -1 && (n = e.slice(0, i), r = e.slice(i));
	let [o, ...s] = n.split(`?`);
	return ((o.endsWith(`/`) ? o.slice(0, -1) : o) || `/`) + (s.length > 0 ? `?${s.join(`?`)}` : ``) + r;
}
function c(e = ``) {
	return e.startsWith(`/`);
}
function l(e = ``) {
	return c(e) ? e : `/` + e;
}
// #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/assets/badge-check-kRpXch7r.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bj~R5BFymrzb3n-cQ7aUsXjc9QtoLUZoh3u0ZVVZemqOIQ\"",
		"mtime": "2026-12-21T15:16:06.070Z",
		"size": 371,
		"path": "../public/assets/badge-check-kRpXch7r.js"
	},
	"/assets/business-bmvBxJcb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"77g~VsiMjpv46a2i3hK5w7nYWALmj8YhCQ9DlOzupSn3MKY\"",
		"mtime": "2026-12-21T15:16:06.070Z",
		"size": 7408,
		"path": "../public/assets/business-bmvBxJcb.js"
	},
	"/assets/img-DMSywipo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14~JlXgh9wa2M_TaUeyT9yHUykhbjij6yMFbG2phAeAhGI\"",
		"mtime": "2026-12-21T15:16:06.070Z",
		"size": 36,
		"path": "../public/assets/img-DMSywipo.js"
	},
	"/assets/index-CydfnJGA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"evmu~xhw2ZSlrq0QUG3rxPI_QyEUnqtYqUq5y6ul-6bptdhc\"",
		"mtime": "2026-12-21T15:16:06.067Z",
		"size": 491230,
		"path": "../public/assets/index-CydfnJGA.js"
	},
	"/assets/index-grXVGuB_.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"2oa5~hWKlue0eYC79JTagge4SddE8sY445ywT9tmit8D9nj0\"",
		"mtime": "2026-12-21T15:16:06.071Z",
		"size": 90437,
		"path": "../public/assets/index-grXVGuB_.css"
	},
	"/assets/input-DeGezq0W.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"s2~kwpOQ6_hwxynu6bzAaQCEdz8BOYw5clXuAN7ehtbCcs\"",
		"mtime": "2026-12-21T15:16:06.070Z",
		"size": 898,
		"path": "../public/assets/input-DeGezq0W.js"
	},
	"/assets/job-live-Bfrvqmyu.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"193r~_c-2BPU_sjQIXCn4aOzAqIfHrwzl4kV4zZQqDnGt-w4\"",
		"mtime": "2026-12-21T15:16:06.071Z",
		"size": 42107,
		"path": "../public/assets/job-live-Bfrvqmyu.css"
	},
	"/assets/job-live-Blw5MvML.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8ht~0FDm_cnRLGn42FNV9qn4SNHgTPxTBPzSrDq0uAzjnr4\"",
		"mtime": "2026-12-21T15:16:06.070Z",
		"size": 8765,
		"path": "../public/assets/job-live-Blw5MvML.js"
	},
	"/assets/jsx-runtime-CkXRJ162.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"81j~f0FL4HXUO-7XtixSb_ob_JZaJ3OWVUZEdIawJOQHA7I\"",
		"mtime": "2026-12-21T15:16:06.070Z",
		"size": 8243,
		"path": "../public/assets/jsx-runtime-CkXRJ162.js"
	},
	"/assets/label-D0x_KXg8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"oh~ah-TfOgBzCiE5IuJdzkdc9lBzoD7Q1AX3rsiCV8ApwQ\"",
		"mtime": "2026-12-21T15:16:06.070Z",
		"size": 785,
		"path": "../public/assets/label-D0x_KXg8.js"
	},
	"/assets/link-CCVyTE6W.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1u2c~DcCVaN3kF7OXz-jhHOyiNBvfe1M-RYfBpvtUceRgb-M\"",
		"mtime": "2026-12-21T15:16:06.070Z",
		"size": 63564,
		"path": "../public/assets/link-CCVyTE6W.js"
	},
	"/assets/login-DcuSMVPd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"58n~s0Br0nqTTnjlJRF0pGCChSGzV1vLFOh1rl3XRffiNSQ\"",
		"mtime": "2026-12-21T15:16:06.070Z",
		"size": 5399,
		"path": "../public/assets/login-DcuSMVPd.js"
	},
	"/assets/map-pin-DIe2DhAR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90~t0duj9YMKHKKhwhkY5_qlXA2UgPdfAfejiZF95De-98\"",
		"mtime": "2026-12-21T15:16:06.070Z",
		"size": 288,
		"path": "../public/assets/map-pin-DIe2DhAR.js"
	},
	"/assets/mapbox-gl-DTBEWZ2R.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1qg3i~3OFZ-daikH4GqhoYjICkGQs2_a4YoFY8iR5cSSRsiEI\"",
		"mtime": "2026-12-21T15:16:06.070Z",
		"size": 1917042,
		"path": "../public/assets/mapbox-gl-DTBEWZ2R.js"
	},
	"/assets/matching-BF1KYxkJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bg~M2S39DDmqYGU9H3Qtk_Pv3wEKfrgsKewMkDdFZDM-yY\"",
		"mtime": "2026-12-21T15:16:06.071Z",
		"size": 368,
		"path": "../public/assets/matching-BF1KYxkJ.js"
	},
	"/assets/mini-map-B0D-rcfP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1o9~2FfHQtOnDD1fMFAKkNR2lxrDcle5adRwDjtkVIohqq4\"",
		"mtime": "2026-12-21T15:16:06.071Z",
		"size": 1801,
		"path": "../public/assets/mini-map-B0D-rcfP.js"
	},
	"/assets/plus-SgyqdS0R.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5m~V0LhVweuQ2UDhsoO9dNbzW_LT3zdhp0t2zukGZqQ8YA\"",
		"mtime": "2026-12-21T15:16:06.071Z",
		"size": 182,
		"path": "../public/assets/plus-SgyqdS0R.js"
	},
	"/assets/request-w_tERYFc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"kpg~J24WAL_-unllW-tHH7_Z4S5G4syg8rg9THvOniAiQqo\"",
		"mtime": "2026-12-21T15:16:06.071Z",
		"size": 21296,
		"path": "../public/assets/request-w_tERYFc.js"
	},
	"/assets/rolldown-runtime-WkwZ5CU-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"in~JinyrTy3WlfZjeaXEn9a99d371crvN-m486PQ4zUUn4\"",
		"mtime": "2026-12-21T15:16:06.071Z",
		"size": 599,
		"path": "../public/assets/rolldown-runtime-WkwZ5CU-.js"
	},
	"/assets/routes-BpPyOl1Z.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"gc9~SfhEd7GlCmRY_bJn4E5sZ8WGeIdY1jxUZODOSWZLz8I\"",
		"mtime": "2026-12-21T15:16:06.071Z",
		"size": 16777,
		"path": "../public/assets/routes-BpPyOl1Z.js"
	},
	"/assets/runners-Dd903K1m.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"psm~F1VJnNv7KSvAR4oB-13RVFkFJxH3ee3c6iGPKyZP2Ak\"",
		"mtime": "2026-12-21T15:16:06.071Z",
		"size": 26518,
		"path": "../public/assets/runners-Dd903K1m.js"
	},
	"/assets/search-BTeSffnP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6b~5XgrQoAQ46Kww09i64NvxL87SwvSMGD-dn0KuqOfpmc\"",
		"mtime": "2026-12-21T15:16:06.071Z",
		"size": 203,
		"path": "../public/assets/search-BTeSffnP.js"
	},
	"/assets/service-icon-CTL0U3a-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2d3~xf-0iMbJzMFrn2baC9SjxU9WE-EvbTUX1EbgDLPQHro\"",
		"mtime": "2026-12-21T15:16:06.071Z",
		"size": 2467,
		"path": "../public/assets/service-icon-CTL0U3a-.js"
	},
	"/assets/shield-check-Ce73g1MD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"at~qky9AYMAYEuqiLWBrjjSSZPAiJawHNck0XvXgDzPBWE\"",
		"mtime": "2026-12-21T15:16:06.071Z",
		"size": 349,
		"path": "../public/assets/shield-check-Ce73g1MD.js"
	},
	"/assets/star-DAIc-pST.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fl~mfh-99DCQOCeDowfkM0XDPEKnU-1ekf9PpZxE86nhqs\"",
		"mtime": "2026-12-21T15:16:06.071Z",
		"size": 501,
		"path": "../public/assets/star-DAIc-pST.js"
	},
	"/assets/stores._storeId-Dyqx1axI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5od~tX19ozD81mHigoJRmT69ZDURe-jNeq1o1MlJb92LhD0\"",
		"mtime": "2026-12-21T15:16:06.071Z",
		"size": 5901,
		"path": "../public/assets/stores._storeId-Dyqx1axI.js"
	},
	"/assets/stores.index-nJmho4Pa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"43n~huxlSrKn2KKFf-wzWVbczx7cO954CLUNVwJ9up-JCSw\"",
		"mtime": "2026-12-21T15:16:06.071Z",
		"size": 4215,
		"path": "../public/assets/stores.index-nJmho4Pa.js"
	},
	"/assets/textarea-DyKu3pVz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ma~dyC0wr-mDtqx_FpEwhz1fHYfknREv93bn_QkKZNnTSQ\"",
		"mtime": "2026-12-21T15:16:06.071Z",
		"size": 714,
		"path": "../public/assets/textarea-DyKu3pVz.js"
	},
	"/assets/verify._token-Bcoj-_sU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"234~amS5RjXHnZhO8Jn33nE9yxw_aVQaDCmin58Nkf8ovOw\"",
		"mtime": "2026-12-21T15:16:06.071Z",
		"size": 2148,
		"path": "../public/assets/verify._token-Bcoj-_sU.js"
	},
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"ene~0CnuL4tBjumIg2rKybtjuCvl4j0oXFLR8a_f4-VG9P4\"",
		"mtime": "2026-12-21T15:16:07.077Z",
		"size": 15086,
		"path": "../public/favicon.ico"
	},
	"/img/202407310140.jpg": {
		"type": "image/jpeg",
		"etag": "\"7ma0~JG1rM3FhGH3ad9r7LiwqybS5REW-xtcTS-ljPNh7qIE\"",
		"mtime": "2026-12-21T15:16:07.077Z",
		"size": 252224,
		"path": "../public/img/202407310140.jpg"
	},
	"/img/202408020323-scaled.jpg": {
		"type": "image/jpeg",
		"etag": "\"cdlq~xR5XgkA8cFLpldyBd25era4lZmiqaks-7RjK0sDx144\"",
		"mtime": "2026-12-21T15:16:07.077Z",
		"size": 407226,
		"path": "../public/img/202408020323-scaled.jpg"
	},
	"/img/57649583-346c-4435-886d-ec39c80f4c13-800x400.jpeg": {
		"type": "image/jpeg",
		"etag": "\"1pou~7ONfG7HyRVnOm_C0okkRAPJ2rfWwy3WIpEVIYaJCdvY\"",
		"mtime": "2026-12-21T15:16:07.077Z",
		"size": 59166,
		"path": "../public/img/57649583-346c-4435-886d-ec39c80f4c13-800x400.jpeg"
	},
	"/img/82Y7pveRI0qlEi1n.jpg": {
		"type": "image/jpeg",
		"etag": "\"10ulv~MZVSJlkpRgp-GGf0V_4CHRB5ySVzi1LbpPcC7eVK0EM\"",
		"mtime": "2026-12-21T15:16:07.077Z",
		"size": 1079999,
		"path": "../public/img/82Y7pveRI0qlEi1n.jpg"
	},
	"/img/Delivering-Food-visual-selection.png": {
		"type": "image/png",
		"etag": "\"39gp~3qVbEfvh8u9-IjvvdBZgqdmL0dXD4LRmmDNY95j5IEk\"",
		"mtime": "2026-12-21T15:16:07.077Z",
		"size": 108057,
		"path": "../public/img/Delivering-Food-visual-selection.png"
	},
	"/img/OIP (5).webp": {
		"type": "image/webp",
		"etag": "\"9aq~x3xZiuyotMAOTdJ1DGzapT_F_ztVafhCby3ZDETcHR8\"",
		"mtime": "2026-12-21T15:16:07.077Z",
		"size": 9562,
		"path": "../public/img/OIP (5).webp"
	},
	"/img/errandcar-800x360.jpg": {
		"type": "image/jpeg",
		"etag": "\"2krk~_svqJdPDR_TZQ4gKOntObCbFaunbrUmVyPNov_9Rdmw\"",
		"mtime": "2026-12-21T15:16:07.077Z",
		"size": 86900,
		"path": "../public/img/errandcar-800x360.jpg"
	},
	"/img/hero-runner.png": {
		"type": "image/png",
		"etag": "\"1r8qb~jpzjmHIBMMq7N4aI3PY4iQdQBUwfl9BOKmVFgK4AVxA\"",
		"mtime": "2026-12-21T15:16:07.077Z",
		"size": 1942347,
		"path": "../public/img/hero-runner.png"
	},
	"/img/market.png": {
		"type": "image/png",
		"etag": "\"25644~wlSTr1ZwsHBdd0D0FoLNojqJd3L6Ci9kR3DArZdQZoQ\"",
		"mtime": "2026-12-21T15:16:07.077Z",
		"size": 2267268,
		"path": "../public/img/market.png"
	},
	"/img/og-image.png": {
		"type": "image/png",
		"etag": "\"30it~U18ZyuAK3BxLP5n08TM4pDFyZWLl13OuluY5c0UD00Q\"",
		"mtime": "2026-12-21T15:16:07.077Z",
		"size": 98909,
		"path": "../public/img/og-image.png"
	},
	"/img/school-pickup.png": {
		"type": "image/png",
		"etag": "\"24i1e~t7HRBBXBNe2Z2OgOtumP-mpWOIGk1hdp3HMYZ1aYC4w\"",
		"mtime": "2026-12-21T15:16:07.077Z",
		"size": 2246702,
		"path": "../public/img/school-pickup.png"
	}
};
// #nitro/virtual/public-assets-node
var MAX_BUFFERED_SIZE = 2 ** 30;
function readAsset(id, range) {
	const path = resolve(dirname(fileURLToPath(globalThis.__nitro_main__)), public_assets_data_default[id].path);
	return (range || public_assets_data_default[id].size > MAX_BUFFERED_SIZE ? readStream(path, range) : promises.readFile(path)).catch((error) => {
		if (error?.code !== "ENOENT") throw error;
	});
}
async function readStream(path, range) {
	const handle = await promises.open(path);
	return Readable.toWeb(handle.createReadStream(range && {
		start: range.start,
		end: range.end
	}));
}
// #nitro/virtual/public-assets
var publicAssetBases = { "/assets/": { "maxAge": 31536e3 } };
function isPublicAssetURL(id = "") {
	return !!public_assets_data_default[id] || isPublicAssetBaseURL(id) || !!id && !!public_assets_data_default[(id.endsWith("/") ? id : id + "/") + "index.html"];
}
function isPublicAssetBaseURL(id = "") {
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
function getAsset(id) {
	return public_assets_data_default[id];
}
var _exts = [
	"",
	".br",
	".gz",
	".zst"
];
var _INDEX = _exts.length;
var _servable;
function _getServable() {
	if (!_servable) {
		const servable = /* @__PURE__ */ new Map();
		for (const assetId in public_assets_data_default) {
			const plainId = assetId.replace(/\.(gz|br|zst)$/, "");
			const ext = _exts.indexOf(assetId.slice(plainId.length));
			_flag(servable, assetId, 1);
			if (ext) _flag(servable, plainId, 1 << ext);
			if (plainId.endsWith("/index.html")) {
				const dir = plainId.slice(0, -10);
				_flag(servable, dir, 1 << _INDEX + ext);
				if (dir !== "/") _flag(servable, dir.slice(0, -1), 1 << _INDEX + ext);
			}
		}
		_servable = servable;
	}
	return _servable;
}
function _flag(servable, id, flag) {
	servable.set(id, (servable.get(id) || 0) | flag);
}
function hasAsset(id = "") {
	return _getServable().has(id);
}
var _ENCODED = (1 << _INDEX) - 1 & -2;
var _ENCODED_MASK = _ENCODED | _ENCODED << _INDEX;
function hasEncodedVariants(id = "") {
	return !!((_getServable().get(id) || 0) & _ENCODED_MASK);
}
function resolveAsset(id, encodings) {
	const flags = _getServable().get(id);
	if (flags) for (const encoding of encodings) {
		const ext = _exts.indexOf(encoding);
		if (ext < 0) continue;
		if (flags & 1 << ext) return id + encoding;
		if (flags & 1 << _INDEX + ext) return (id.endsWith("/") ? id : id + "/") + "index.html" + encoding;
	}
}
// node_modules/.pnpm/nitro@3.0.261211-rc/node_modules/nitro/dist/runtime/internal/static.mjs
var METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
var Encodings = {
	br: ".br",
	gzip: ".gz",
	zstd: ".zst",
	identity: ""
};
var encodingsCache = /* @__PURE__ */ new Map();
var noCacheHeaders = { "cache-control": "no-store" };
var RANGE_RE = /^bytes=(\d*)-(\d*)$/i;
var static_default = defineHandler((event) => {
	if (event.req.method && !METHODS.has(event.req.method)) return;
	const path = l(o(event.url.pathname));
	let id = path.includes("%") ? n(path) : path;
	if (!hasAsset(id) && !isPublicAssetBaseURL(id)) return;
	const encodings = getEncodings(event.req.headers.get("accept-encoding") || "");
	const assetId = resolveAsset(id, encodings);
	const asset = assetId ? getAsset(assetId) : void 0;
	if (hasEncodedVariants(id)) {
		event.res.headers.append("Vary", "Accept-Encoding");
		event.res.errHeaders.append("Vary", "Accept-Encoding");
	}
	if (!asset) {
		if (isPublicAssetURL(id)) throw new HTTPError({
			status: 404,
			headers: noCacheHeaders
		});
		return;
	}
	id = assetId;
	if (asset.etag && !event.res.headers.has("ETag")) event.res.headers.set("ETag", asset.etag);
	if (asset.mtime && !event.res.headers.has("Last-Modified")) event.res.headers.set("Last-Modified", asset._lastModified ??= new Date(asset.mtime).toUTCString());
	const precondition = evaluatePreconditions(event.req.headers, asset);
	if (precondition === 412) throw new HTTPError({
		status: 412,
		headers: noCacheHeaders
	});
	if (precondition === 304) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	if (asset.type) event.res.headers.set("Content-Type", asset.type);
	if (asset.encoding && !event.res.headers.has("Content-Encoding")) event.res.headers.set("Content-Encoding", asset.encoding);
	let range;
	if (!asset.encoding && asset.size > 0) {
		event.res.headers.set("Accept-Ranges", "bytes");
		const ifRange = event.req.headers.get("if-range");
		if (event.req.method === "GET" && (!ifRange || ifRange === asset.etag && !ifRange.startsWith("W/"))) range = parseRange(event.req.headers.get("range") || "", asset.size);
	}
	if (range === "unsatisfiable") throw new HTTPError({
		status: 416,
		headers: {
			...noCacheHeaders,
			"Content-Range": `bytes */${asset.size}`
		}
	});
	if (asset.size > 0 && !event.res.headers.has("Content-Length")) event.res.headers.set("Content-Length", asset.size.toString());
	const toBody = (data) => {
		assertAssetData(data);
		if (event.req.method === "HEAD" && data instanceof ReadableStream) data.cancel().catch(() => {});
		if (!range) return data;
		const length = range.end - range.start + 1;
		event.res.status = 206;
		event.res.headers.set("Content-Range", `bytes ${range.start}-${range.end}/${asset.size}`);
		event.res.headers.set("Content-Length", length.toString());
		return data instanceof Uint8Array && data.byteLength > length ? data.subarray(range.start, range.end + 1) : data;
	};
	const data = range ? readAsset(id, range) : readAsset(id);
	return typeof data?.then === "function" ? data.then(toBody) : toBody(data);
});
function assertAssetData(data) {
	if (data === null || data === void 0) throw new HTTPError({
		status: 404,
		headers: noCacheHeaders
	});
	return data;
}
function evaluatePreconditions(headers, asset) {
	const ifMatch = headers.get("if-match");
	if (ifMatch === null ? isModifiedSince(asset.mtime, headers.get("if-unmodified-since")) : !matchesETag(ifMatch, asset.etag, true)) return 412;
	const ifNoneMatch = headers.get("if-none-match");
	if (ifNoneMatch === null ? isModifiedSince(asset.mtime, headers.get("if-modified-since")) === false : matchesETag(ifNoneMatch, asset.etag, false)) return 304;
}
function matchesETag(header, etag, strong) {
	if (header.trim() === "*") return true;
	if (!etag || strong && etag.startsWith("W/")) return false;
	const opaque = etag.replace(/^W\//, "");
	return header.split(",").some((candidate) => {
		candidate = candidate.trim();
		return strong ? candidate === etag : candidate.replace(/^W\//, "") === opaque;
	});
}
function isModifiedSince(mtime, header) {
	if (!header) return;
	const since = Date.parse(header);
	const modified = Date.parse(mtime);
	if (Number.isNaN(since) || Number.isNaN(modified)) return;
	return Math.floor(modified / 1e3) * 1e3 > since;
}
function getEncodings(header) {
	let encodings = encodingsCache.get(header);
	if (!encodings) {
		encodings = parseAcceptEncoding(header);
		if (header.length > 256) return encodings;
		if (encodingsCache.size >= 64) encodingsCache.delete(encodingsCache.keys().next().value);
		encodingsCache.set(header, encodings);
	}
	return encodings;
}
function parseAcceptEncoding(header) {
	const weights = /* @__PURE__ */ new Map();
	for (const entry of header.split(",")) {
		const [name, ...parameters] = entry.split(";");
		const quality = parameters.map((parameter) => parameter.trim().split("=")).find(([key]) => key.trim().toLowerCase() === "q")?.[1];
		const weight = quality === void 0 ? 1 : Number.parseFloat(quality);
		const token = name.trim().toLowerCase();
		weights.set(token, Math.max(weights.get(token) ?? 0, Number.isNaN(weight) ? 1 : weight));
	}
	const encodings = Object.entries(Encodings).map(([name, ext]) => ({
		ext,
		weight: weights.get(name) ?? weights.get("*") ?? 0
	})).filter((entry) => entry.weight > 0).sort((a, b) => b.weight - a.weight).map((entry) => entry.ext);
	return encodings.includes("") ? encodings : [...encodings, ""];
}
function parseRange(header, size) {
	const match = RANGE_RE.exec(header);
	if (!match || size === 0) return;
	const [, startStr, endStr] = match;
	if (!startStr) {
		if (!endStr) return;
		const suffix = Number(endStr);
		if (suffix === 0) return "unsatisfiable";
		return {
			start: Math.max(size - suffix, 0),
			end: size - 1
		};
	}
	const start = Number(startStr);
	if (endStr && Number(endStr) < start) return;
	if (start >= size) return "unsatisfiable";
	return {
		start,
		end: endStr ? Math.min(Number(endStr), size - 1) : size - 1
	};
}
// #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = {
		route: "/assets/**",
		rank: 0,
		rules: [{
			name: "headers",
			route: "/assets/**",
			handler: headers,
			options: { "cache-control": "public, max-age=31536000, immutable" }
		}]
	};
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1);
		let s = p.split("/");
		let l = s.length;
		let _w;
		if (l > 1) {
			if (s[1] === "assets") r.push(l > 2 ? {
				data: $0,
				params: {
					"0": _w = p.slice(8),
					_: _w
				}
			} : {
				data: $0,
				params: {}
			});
		}
		return r.reverse();
	};
})();
var _lazy_fd96573c06b25146 = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_fd96573c06b25146
	};
	return ((_m, p) => {
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1);
		const w = p.slice(1);
		return {
			data,
			params: w ? {
				"0": w,
				_: w
			} : {}
		};
	});
})();
var globalMiddleware = [toEventHandler(static_default)].filter(Boolean);
// node_modules/.pnpm/nitro@3.0.261211-rc/node_modules/nitro/dist/runtime/internal/error/utils.mjs
function createErrorHeaders(error, event, unhandled) {
	const headers = new Headers(unhandled ? {} : error.headers);
	const errHeaders = event.res?.errHeaders;
	if (errHeaders) for (const [name, value] of errHeaders) if (name === "set-cookie") headers.append(name, value);
	else headers.set(name, value);
	return headers;
}
// node_modules/.pnpm/nitro@3.0.261211-rc/node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new NodeResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) {
			const path = url.pathname === baseURL.slice(0, -1) ? "" : url.pathname.slice(1);
			return {
				status: 302,
				headers: new Headers({ location: `${baseURL}${path}${url.search}` })
			};
		}
	}
	const headers = createErrorHeaders(error, event, unhandled);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
// #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
// #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => {
		event.context.routeRules = getRouteRules(event.req.method, event.url.pathname).routeRules;
		return findRoute(event.req.method, event.url.pathname);
	};
	h3App["~middleware"].push(createRouteRulesMiddleware());
	h3App["~middleware"].push(...globalMiddleware);
	h3App["~middleware"].push(createCacheRuleMiddleware());
	return h3App;
}
// node_modules/.pnpm/nitro@3.0.261211-rc/node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new t$1();
}
function getRouteRules(method, pathname) {
	return matchRouteRules(method, pathname);
}
function createRouteRulesMiddleware() {
	const middleware = (event, next) => {
		const { rules, cache } = resolveRouteRuleChains(event.req.method, event.url.pathname);
		if (cache) event[kCacheRule] = cache;
		return rules ? rules(event, next) : next();
	};
	return markUntraced(middleware);
}
function createCacheRuleMiddleware() {
	const middleware = (event, next) => {
		const cache = event[kCacheRule];
		return cache ? cache(event, next) : next();
	};
	return markUntraced(middleware);
}
var _matchRouteRules;
function matchRouteRules(method, pathname) {
	return (_matchRouteRules ??= memoizeRouteRulesMatcher(createMatcherFromFind(findRouteRules)))(method, pathname);
}
var kCacheRule = /* @__PURE__ */ Symbol("nitro.cacheRule");
var _routeRuleChains = /* @__PURE__ */ new WeakMap();
function resolveRouteRuleChains(method, pathname) {
	const { matchedRules, routeRuleMiddleware } = matchRouteRules(method, pathname);
	if (routeRuleMiddleware.length === 0) return {};
	let chains = _routeRuleChains.get(routeRuleMiddleware);
	if (!chains) {
		const hasCache = !!matchedRules.cache?.handler;
		const rules = hasCache ? routeRuleMiddleware.slice(0, -1) : routeRuleMiddleware;
		chains = {
			rules: rules.length > 0 ? composeMiddleware(rules) : void 0,
			cache: hasCache ? routeRuleMiddleware.at(-1) : void 0
		};
		_routeRuleChains.set(routeRuleMiddleware, chains);
	}
	return chains;
}
function markUntraced(middleware) {
	middleware.__traced__ = true;
	return middleware;
}
// node_modules/.pnpm/nitro@3.0.261211-rc/node_modules/nitro/dist/runtime/_libs/croner.mjs
function e(e, t, n, r = 0, i = 0, a = 0, o = 0) {
	let s = e >= 0 && e < 100, c = Date.UTC(s ? e + 400 : e, t, n, r, i, a, o);
	return s ? c - 0xb7af85d9c00 : c;
}
e(1, 0, 1);
var D = (e) => (e < 10 ? `0` : ``) + e;
({
	everyMinute: `Every minute`,
	everySecond: `Every second`,
	everyXMinutes: (e) => `every ${e} minutes`,
	everyXSeconds: (e) => `every ${e} seconds`,
	everyXHours: (e) => `of every ${e} hours`,
	everyXMonths: (e) => `every ${e} months`,
	everyXYears: (e) => `every ${e} years`,
	timeOfDay: (e, t, n) => `${D(e)}:${D(t)}` + (n === void 0 ? `` : `:${D(n)}`),
	atTime: (e) => `At ${e}`,
	atTimeAndEveryXSeconds: (e, t) => `At ${e}, every ${t} seconds`,
	atTimeAtSecond: (e, t) => `At ${e}, at second ${t}`,
	atPhrase: (e) => `At ${e}`,
	onPhrase: (e) => `on ${e}`,
	inPhrase: (e) => `in ${e}`,
	secondPhrase: (e) => `second ${e}`,
	minutePhrase: (e) => `minute ${e}`,
	minutePastEveryHourPhrase: (e) => `${e} past every hour`,
	hourPhrase: (e) => `of hour ${e}`,
	everyPastPhrase: (e, t) => `${e} past ${t}`,
	pastHourPhrase: (e) => `hour ${e}`,
	yearPhrase: (e) => `year ${e}`,
	dayPhrase: (e) => `day ${e}`,
	lastDayOfMonth: `the last day of the month`,
	lastWeekdayOfMonth: `the last weekday of the month`,
	weekdayNearestDay: (e) => `the weekday nearest day ${e}`,
	lastDayOfWeekOfMonth: (e) => `the last ${e} of the month`,
	nthDayOfWeekOfMonth: (e, t) => `the ${e}${[
		`st`,
		`nd`,
		`rd`
	][e - 1] ?? `th`} ${t} of the month`,
	ifAlso: (e) => `(if it is also ${e})`,
	ifAlsoOneOf: (e) => `(if it is also one of: ${e})`,
	and: `and`,
	serialAnd: `, and`,
	or: `or`,
	dayNames: [
		`Sunday`,
		`Monday`,
		`Tuesday`,
		`Wednesday`,
		`Thursday`,
		`Friday`,
		`Saturday`
	],
	monthNames: [
		`January`,
		`February`,
		`March`,
		`April`,
		`May`,
		`June`,
		`July`,
		`August`,
		`September`,
		`October`,
		`November`,
		`December`
	]
}).timeOfDay;
// node_modules/.pnpm/nitro@3.0.261211-rc/node_modules/nitro/dist/runtime/internal/error/hooks.mjs
function _captureError(error, type) {
	console.error(`[${type}]`, error);
	useNitroApp().captureError?.(error, { tags: [type] });
}
function trapUnhandledErrors() {
	process.on("unhandledRejection", (error) => _captureError(error, "unhandledRejection"));
	process.on("uncaughtException", (error) => _captureError(error, "uncaughtException"));
}
// #nitro/virtual/server-entry
var serverEntryOptions = {};
// #nitro/virtual/tracing
var tracingSrvxPlugins = [];
// node_modules/.pnpm/nitro@3.0.261211-rc/node_modules/nitro/dist/runtime/internal/serve.mjs
function resolveServeOptions(opts) {
	const { port, hostname, tls, ...entryOptions } = serverEntryOptions;
	const env = globalThis.process?.env || {};
	const _parsedPort = Number.parseInt(env.NITRO_PORT || env.PORT || "");
	const cert = env.NITRO_SSL_CERT;
	const key = env.NITRO_SSL_KEY;
	const socketPath = env.NITRO_UNIX_SOCKET;
	const resolved = {
		...entryOptions,
		port: Number.isNaN(_parsedPort) ? port ?? 3e3 : _parsedPort,
		hostname: env.NITRO_HOST || env.HOST || hostname,
		tls: cert && key ? {
			cert,
			key
		} : tls,
		...opts,
		plugins: [...tracingSrvxPlugins, ...opts.plugins || []]
	};
	for (const runtime of [
		"node",
		"bun",
		"deno"
	]) if (entryOptions[runtime] && opts[runtime]) resolved[runtime] = {
		...entryOptions[runtime],
		...opts[runtime]
	};
	if (socketPath) {
		resolved.node = {
			...resolved.node,
			path: socketPath
		};
		resolved.bun = {
			...resolved.bun,
			unix: socketPath
		};
		resolved.deno = {
			...resolved.deno,
			path: socketPath
		};
	}
	return resolved;
}
// node_modules/.pnpm/nitro@3.0.261211-rc/node_modules/nitro/dist/runtime/internal/shutdown.mjs
function setupCloseHooks(server) {
	const closeServer = server.close.bind(server);
	let shutdown;
	let closeHooks;
	server.close = (closeActiveConnections) => {
		const closing = closeServer(closeActiveConnections);
		shutdown ??= callShutdownHooks({
			timeout: resolveShutdownTimeout(server),
			closing
		});
		return closing.finally(() => closeHooks ??= shutdown.then(callCloseHooks));
	};
}
async function callCloseHooks() {
	try {
		await useNitroHooks().callHook("close");
	} catch (error) {
		console.error("[nitro] Error while calling `close` hooks:", error);
	}
}
async function callShutdownHooks({ timeout, closing }) {
	const controller = new AbortController();
	let pending = 0;
	let timer;
	await new Promise((resolve) => {
		timer = setTimeout(() => {
			console.warn(`[nitro] Shutdown did not finish within ${timeout}ms.`);
			controller.abort();
			resolve();
		}, timeout);
		const waitUntil = (promise) => {
			pending++;
			Promise.resolve(promise).catch((error) => console.error("[nitro] Error while shutting down:", error)).finally(() => --pending || resolve());
		};
		waitUntil(closing.catch(() => {}));
		waitUntil(Promise.resolve(useNitroHooks().callHook("shutdown", {
			waitUntil,
			signal: controller.signal
		})));
	});
	clearTimeout(timer);
}
function resolveShutdownTimeout(server) {
	const config = server.options?.gracefulShutdown;
	return (typeof config === "object" && config.gracefulTimeout || Number.parseInt(globalThis.process?.env?.SERVER_SHUTDOWN_TIMEOUT || "") || 5) * 1e3;
}
// node_modules/.pnpm/nitro@3.0.261211-rc/node_modules/nitro/dist/presets/node/runtime/node-server.mjs
var nitroApp = useNitroApp();
var server = serve(resolveServeOptions({ fetch: nitroApp.fetch }));
server.ready().catch((error) => {
	console.error("[nitro] Failed to start server:", error);
	process.exit(1);
});
setupCloseHooks(server);
trapUnhandledErrors();
var node_server_default = {};
export { node_server_default as default };
