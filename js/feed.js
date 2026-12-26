/* ==========================================================
   PROJECT BLADE/RUNNER: DYNAMIC FEED & TIME-WARP ENGINE
   ========================================================== */

// Armazenamento local do tempo ajustado (em milissegundos)
// Cada evento com impacto negativo aproxima a data alvo (diminui o tempo restante)
let dynamicTimeOffset = 0;

async function loadRealityFeed() {
    try {
        const response = await fetch('data/events.json');
        if (!response.ok) throw new Error('Falha ao carregar eventos da realidade.');
        
        const events = await response.json();
        renderFeedAndCalculateImpact(events);
    } catch (error) {
        console.warn('Usando dados de fallback locais devido a restrição de CORS em arquivo estático:', error);
        // Fallback caso abra via file:// direto no browser sem servidor local
        const fallbackEvents = [
            {
                id: 1,
                category: "AI_SYNTH",
                title": "Adoção corporativa em massa de força de trabalho sintética e modelos generativos autônomos",
                source": "Tech Nexus Report",
                impactScore": -180,
                timeDeltaDesc": "-3 horas na contagem"
            },
            {
                id: 2,
                category: "ECOLOGICAL",
                title": "Crise hídrica e restrições severas de uso industrial em zonas agrícolas globais",
                source": "Global Climate Wire",
                impactScore": -120,
                timeDeltaDesc": "-2 horas na contagem"
            },
            {
                id: 3,
                category: "SURVEILLANCE",
                title": "Expansão de redes preditivas de segurança urbana com reconhecimento biométrico contínuo",
                source": "Urban Security Gazette",
                impactScore": -90,
                timeDeltaDesc": "-1.5 horas na contagem"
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
        // Acumula o impacto em minutos (convertendo para ms no contador)
        totalOffsetMinutes += Math.abs(event.impactScore);

        const li = document.createElement("li");
        li.className = "signal-item";
        
        li.innerHTML = `
            <div class="signal-meta">
                <span class="signal-loc">SOURCE: ${event.source}</span>
                <span class="signal-time">[${event.category}]</span>
            </div>
            <p class="signal-title">${event.title}</p>
            <div class="signal-impact" style="font-size: 0.75rem; color: var(--accent-rust); margin-top: 4px;">
                ⚡ IMPACTO DISTÓPICO: ${event.timeDeltaDesc}
            </div>
        `;
        feedList.appendChild(li);
    });

    // Aplica o deslocamento temporal no contador global (cada minuto de impacto = 1 minuto a menos para o fim)
    dynamicTimeOffset = totalOffsetMinutes * 60 * 1000;
    
    // Atualiza o indicador de índice de colapso baseado nos eventos
    const progressFill = document.getElementById("collapse-progress");
    if (progressFill) {
        // Exemplo: base 80% + 1% por evento carregado
        const calculatedProgress = Math.min(99.9, 80 + (events.length * 3.5));
        progressFill.style.width = `${calculatedProgress}%`;
    }
}

// Inicializa o carregamento ao carregar a página
document.addEventListener("DOMContentLoaded", () => {
    loadRealityFeed();
});
