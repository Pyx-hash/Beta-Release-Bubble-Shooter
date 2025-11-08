// =============================
// ✅ Real-Time FPS & Ping Display
// =============================
(function () {
    const monitor = document.createElement("div");
    monitor.style.position = "absolute";
    monitor.style.top = "10px";
    monitor.style.right = "10px";
    monitor.style.padding = "6px 10px";
    monitor.style.background = "rgba(0,0,0,0.5)";
    monitor.style.color = "#00FFAA";
    monitor.style.fontFamily = "monospace";
    monitor.style.fontSize = "14px";
    monitor.style.borderRadius = "6px";
    monitor.style.zIndex = "9999";
    monitor.textContent = "FPS: 0 | Ping: ... ms";
    document.body.appendChild(monitor);

    // --- FPS Measurement ---
    let frameCount = 0;
    let lastTime = performance.now();
    let fps = 0;

    function fpsLoop(now) {
        frameCount++;
        if (now - lastTime >= 1000) {
            fps = frameCount;
            frameCount = 0;
            lastTime = now;
        }
        monitor.textContent = `FPS: ${fps} | Ping: ${currentPing} ms`;
        requestAnimationFrame(fpsLoop);
    }
    requestAnimationFrame(fpsLoop);

    // --- Ping Measurement ---
    let currentPing = 0;
    async function checkPing() {
        const start = performance.now();
        try {
            // lightweight request (Google DNS ping)
            await fetch("https://www.google.com/favicon.ico", { method: "HEAD", cache: "no-store" });
            const end = performance.now();
            currentPing = Math.round(end - start);
        } catch (err) {
            currentPing = "Offline";
        }
    }

    // Repeat every 500ms
    setInterval(checkPing, 500);
})();
