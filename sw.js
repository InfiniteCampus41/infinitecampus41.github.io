const WORKER_URL = "https://test1.hacker41.workers.dev/";
self.addEventListener("fetch", event => {
    const url = new URL(event.request.url);
    if (
        url.pathname.startsWith("/.well-known") ||
        url.pathname === "/sw.js"
    ) {
        return;
    }
    if (
        url.protocol === "https:" ||
        url.protocol === "http:"
    ) {
        const currentOrigin = self.location.origin;
        if (url.origin !== currentOrigin) {
            return;
        }
    }
    const normalizedPathname = url.pathname.replace(/\/{2,}/g, "/");
    event.respondWith(
        fetch(`${WORKER_URL.replace(/\/$/, "")}${normalizedPathname}${url.search}`, {
            method: event.request.method,
            headers: event.request.headers
        }).catch(() => fetch(event.request))
    );
});
