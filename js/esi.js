// ESI client shared by index.html and stream.html.
// ESI allows cross-origin requests, so the browser talks to it directly.
var ESI_URL = "https://esi.evetech.net";
var ESI_COMPATIBILITY_DATE = "2026-11-19";
var POLL_INTERVAL = 15000;
var NAMES_PER_REQUEST = 1000; // limit set by ESI

var names = {}; // id -> name, for solar systems and alliances

async function esi(path, options) {
    var response = await fetch(ESI_URL + path, Object.assign({
        signal: AbortSignal.timeout(10000)
    }, options, {
        headers: Object.assign({"X-Compatibility-Date": ESI_COMPATIBILITY_DATE}, options && options.headers)
    }));
    if (!response.ok) {
        var error = new Error("ESI returned " + response.status + " for " + path);
        error.retryAfter = Number(response.headers.get("Retry-After")) || 0;
        throw error;
    }
    return response.json();
}

async function loadNames(ids) {
    var missing = Array.from(new Set(ids)).filter(function(id) {return id && !(id in names)});
    for (var i = 0; i < missing.length; i += NAMES_PER_REQUEST) {
        var resolved = await esi("/universe/names", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(missing.slice(i, i + NAMES_PER_REQUEST))
        });
        resolved.forEach(function(entry) {names[entry.id] = entry.name});
    }
}
