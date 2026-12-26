/* ==========================================================
   PROJECT BLADE/RUNNER: DYNAMIC FEED & TIME-WARP ENGINE
   ========================================================== */

let dynamicTimeOffset = 0;

async function loadRealityFeed() {
    try {
        const response = await fetch('data/events.json');
        if (!response.ok) throw new Error('Falha ao carregar eventos da realidade.');
        
        const events = await response.json();
        renderFeedAndCalculateImpact(events);
    } catch (error) {
        console.warn('Carregamento via fetch falhou (provavelmente executando via file://). Carregando fallback via fetch de data/events.json ou arquivo local.', error);
        // Tenta buscar o events.json mesmo com file:// se houver suporte, ou define fallback correto
        loadFallbackEvents();
    }
}

async function loadFallbackEvents() {
    try {
        const response = await fetch('data/events.json');
        const events = await response.json();
        renderFeedAndCalculateImpact(events);
    } catch (e) {
        // Fallback robusto com sintaxe correta (sem erros de aspas)
        const fallbackEvents = [
            {
                id: 1,
                category: "AI_SYNTH",
                title: "Adoção corporativa em massa de força de trabalho sintética e modelos generativos autônomos",
                source: "Tech Nexus Report",
                impactScore: -14400, // 10 dias em minutos
                timeDeltaDesc: "-10 dias na contagem (Aproximação da era Replicante)"
            },
            {
                id: 2,
                category: "ECOLOGICAL",
                title: "Crise hídrica e restrições severas de uso industrial em zonas agrícolas globais",
                source: "Global Climate Wire",
                impactScore: -10080, // 7 dias em minutos
                timeDeltaDesc: "-7 dias na contagem (Aceleração do colapso Mad Max)"
            }
        ];
        renderFeedAndCalculateImpact(fallbackEvents);
    }
}

function renderFeedAndCalculateImpact(events) {
    const feedList = document.getElementById("signal-feed");
    if (!feedList) return;

    feedList.innerHTML = "";
    let totalOffsetMinutes = 0;

    events.forEach(event => {
        // Usa o sinal real do impactScore (permite acelerar ou atrasar o relógio)
        totalOffsetMinutes += event.impactScore;

        const li = document.createElement("li");
        li.className = "signal-item";
        
        // Uso de nós DOM e textContent para segurança contra XSS
        const metaDiv = document.createElement("div");
        metaDiv.className = "signal-meta";
        
        const locSpan = document.createElement("span");
        locSpan.className = "signal-loc";
        locSpan.textContent = `SOURCE: ${event.source}`;
        
        const timeSpan = document.createElement("span");
        timeSpan.className = "signal-time";
        timeSpan.textContent = `[${event.category}]`;
        
        metaDiv.appendChild(locSpan);
        metaDiv.appendChild(timeSpan);

        const titleP = document.createElement("p");
        titleP.className = "signal-title";
        
        if (event.link && event.link.startsWith("http")) {
            const titleLink = document.createElement("a");
            titleLink.href = event.link;
            titleLink.target = "_blank";
            titleLink.rel = "noopener noreferrer";
            titleLink.textContent = event.title;
            titleLink.style.color = "inherit";
            titleLink.style.textDecoration = "underline";
            titleLink.style.textDecorationStyle = "dotted";
            titleLink.style.textUnderlineOffset = "4px";
            titleP.appendChild(titleLink);
        } else {
            titleP.textContent = event.title;
        }

        const impactDiv = document.createElement("div");
        impactDiv.className = "signal-impact";
        impactDiv.textContent = `⚡ IMPACTO DISTÓPICO: ${event.timeDeltaDesc}`;

        li.appendChild(metaDiv);
        li.appendChild(titleP);
        li.appendChild(impactDiv);

        feedList.appendChild(li);
    });

    // Converte minutos de impacto em milissegundos para o time-warp (mantendo o sinal correto e evitando fator exagerado)
    dynamicTimeOffset = -totalOffsetMinutes * 60 * 1000;
    
    // Atualiza o índice de colapso e a largura da barra de progresso
    const collapseProgress = Math.min(99.9, 80 + (events.length * 4.5));
    const progressFill = document.getElementById("collapse-progress");
    const progressText = document.getElementById("collapse-index-text");

    if (progressFill) {
        progressFill.style.width = `${collapseProgress}%`;
    }
    if (progressText) {
        progressText.textContent = `ÍNDICE DE COLAPSO: ${collapseProgress.toFixed(1)}%`;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    loadRealityFeed();
});
