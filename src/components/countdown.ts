

function updateCountdown(weddingDate: string) {
    const target = new Date(weddingDate).getTime();
    const now = Date.now();

    const difference = Math.max(0, target - now);

    const days = Math.floor(difference / 86400000);
    const hours = Math.floor(difference / 3600000) % 24;
    const minutes = Math.floor(difference / 60000) % 60;
    const seconds = Math.floor(difference / 1000) % 60;

    document.getElementById("days")!.textContent =
        String(days).padStart(3, "0");

    document.getElementById("hours")!.textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes")!.textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds")!.textContent =
        String(seconds).padStart(2, "0");
}

export function initCountdown(weddingDate: string): void {
    updateCountdown(weddingDate);

    setInterval(() => {
        updateCountdown(weddingDate);
    }, 1000);
}
