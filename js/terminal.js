/* ==========================================================
   PROJECT BLADE/RUNNER: TERMINAL & SYSTEM LOGS
   ========================================================== */

console.log(
    "%c [TYRELL-NET v4.09] %c INITIALIZING SYNTH-ORGANIC TELEMETRY...",
    "background: #121417; color: #d48806; padding: 4px 8px; font-family: monospace; font-weight: bold;",
    "color: #8b9bb4; font-family: monospace;"
);

const additionalSignals = [
    {
        loc: "SECTOR: NEW-LA-09",
        time: "T-3 HR",
        title: "Queda acentuada na pureza do ar atmosférico registrada nos distritos industriais de periferia."
    },
    {
        loc: "SECTOR: BIOMETRIC-GRID",
        time: "T-5 HR",
        title: "Expansão de sensores ópticos preditivos em terminais de transporte público sem aviso prévio."
    },
    {
        loc: "SECTOR: WALLACE-AGRI",
        time: "T-8 HR",
        title: "Novas patentes de sementes sintéticas resistentes à acidez do solo aprovadas em regime de emergência."
    }
];

let signalIndex = 0;

function injectSignal() {
    const feedList = document.getElementById("signal-feed");
    if (!feedList) return;

    const signal = additionalSignals[signalIndex];
    signalIndex = (signalIndex + 1) % additionalSignals.length;

    const li = document.createElement("li");
    li.className = "signal-item";
    li.style.opacity = "0";
    li.style.transition = "opacity 0.8s ease";

    li.innerHTML = `
        <div class="signal-meta">
            <span class="signal-loc">${signal.loc}</span>
            <span class="signal-time">${signal.time}</span>
        </div>
        <p class="signal-title">${signal.title}</p>
    `;

    feedList.prepend(li);
    
    // Fade in
    setTimeout(() => {
        li.style.opacity = "1";
    }, 50);

    // Remove excess items if too many
    if (feedList.children.length > 5) {
        feedList.removeChild(feedList.lastChild);
    }
}

// Terminal inicializado. (Sinais periódicos desativados para preservar a integridade das notícias reais no feed).
