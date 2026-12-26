/* ==========================================================
   PROJECT BLADE/RUNNER: COUNTDOWN & UTC CLOCK LOGIC
   ========================================================== */

// Data alvo fictícia da consolidação da Era (Ex: 01 de Novembro de 2049, 00:00:00 UTC)
const TARGET_DATE = new Date("2049-11-01T00:00:00Z").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    // Subtrai o offset calculado dos eventos do feed (cada notícia acelera a contagem)
    const offset = typeof dynamicTimeOffset !== 'undefined' ? dynamicTimeOffset : 0;
    const adjustedTarget = TARGET_DATE - offset;
    const distance = adjustedTarget - now;

    if (distance < 0) {
        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = String(days).padStart(3, '0');
    document.getElementById("hours").innerText = String(hours).padStart(2, '0');
    document.getElementById("minutes").innerText = String(minutes).padStart(2, '0');
    document.getElementById("seconds").innerText = String(seconds).padStart(2, '0');
}

function updateClock() {
    const now = new Date();
    const utcString = now.toUTCString().split(" ")[4] + " UTC";
    const clockElement = document.getElementById("utc-clock");
    if (clockElement) {
        clockElement.innerText = utcString;
    }
}

// Inicialização
setInterval(updateCountdown, 1000);
setInterval(updateClock, 1000);

updateCountdown();
updateClock();
