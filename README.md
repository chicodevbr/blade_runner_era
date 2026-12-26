# 🕒 Project Blade/Runner: A Contagem Regressiva para a Distopia

> *"It's too bad she won't live! But then again, who does?"*

Bem-vindo ao repositório do **Project Blade/Runner**, uma página web imersiva e interativa que monitora a contagem regressiva para a chegada oficial da era *Blade Runner* (November 2019 já passou, mas e a expansão colônia-fora / replicantes / colapso climático?), combinando a estética e os temas de três grandes pilares da ficção científica distópica:
- **Blade Runner**: Megacorporações, decadência urbana, chuva ácida, IA, replicação e questionamento da humanidade.
- **Mad Max**: Colapso ecológico, escassez de recursos naturais, sobrevivência brutal e desertificação.
- **Minority Report**: Vigilância em massa, reconhecimento facial preditivo, publicidade holográfica invasiva e controle governamental/corporativo total.

---

## 🎯 Objetivo do Projeto

Criar uma web page de alto impacto visual (estilo terminal corporativo da Tyrell Corp / Departamento de Pré-Crime) que:
1. **Exibe uma contagem regressiva** dramática para marcos temporais e simbólicos da distopia.
2. **Captura e agrega "Sinais dos Tempos"** (notícias reais sobre automação, IA generativa, escassez de água, poluição extrema, biotecnologia e vigilância) correlacionando-as com os filmes.
3. **Oferece uma interface imersiva cyberpunk** com efeitos CRT, glitch, sons ambiente opcionais, temas escuros e terminais interativos.

---

## 🖥️ Stack Tecnológica Sugerida

Para manter o projeto leve, rápido e fácil de hospedar (GitHub Pages, Vercel ou Netlify):

- **Frontend**: HTML5, TailwindCSS (com customização para tons neon, âmbar, verde terminal e cinza asfalto) + Vanilla JavaScript ou Vue.js / React (se preferir componentes).
- **Efeitos Visuais**: Canvas API (chuva ácida/matrix ou poeira de Mad Max), CSS Scanlines / Glitch animations.
- **Backend / Agregação de Notícias (Opcional/Fase 2)**: 
  - Serverless Functions (Vercel/Netlify) para puxar RSS feeds de notícias de tecnologia, clima e segurança.
  - LLM local ou API para reescrever manchetes reais no tom de boletim corporativo distópico (ex: *"Tyrell Corp anuncia novo modelo Nexus"*, *"Ministério da Prevenção de Crimes antecipa distúrbios"*, *"Crise hídrica atinge 80% dos setores agrícolas"*).

---

## 📂 Estrutura do Repositório

```text
bladerun/
├── README.md               # Especificação e documentação geral
├── MURAL.md                # Mural de contribuição, histórico e espaço para dicas de LLMs
├── index.html              # Página principal (Interface Brutalista / Darkwave)
├── css/
│   └── cyberpunk.css       # Estilos customizados, scanlines, tema soviético/darkwave
├── js/
│   ├── countdown.js        # Lógica da contagem regressiva e relógio UTC
│   ├── feed.js             # Motor de eventos distópicos, time-warp e renderização segura via DOM
│   └── terminal.js         # Simulação de telemetria e feed dinâmico de sinais
└── data/
    └── events.json         # Repositório de eventos/notícias e pesos de impacto distópico
```

---

## 🎨 Diretrizes de Design & Atmosfera

- **Paleta de Cores**:
  - `Fundo`: Preto absoluto (#050505) e Cinza Concreto (#1a1a1a).
  - `Destaques Neon`: Âmbar Terminal (#ffb000), Verde CRT (#00ff66) e Criança-do-Asfalto (#ff4500 / ferrugem Mad Max).
  - `Acentos`: Azul Holográfico Minority Report (#00d2ff).
- **Tipografia**: Fontes monoespaçadas (ex: *Share Tech Mono*, *JetBrains Mono*, *VT323*).
- **Elementos Visuais**:
  - Linhas de varredura (Scanlines) sobre a tela.
  - Textos revelados efeito máquina de escrever.
  - Alertas piscando com status `[SECURITY ALERT]`, `[ECOLOGICAL WARNING]`, `[REPLICANT TRACKING ACTIVE]`.

---

## 🚀 Próximos Passos (Roadmap)

- [x] **Fase 1**: Estrutura HTML/CSS básica com o relógio de contagem regressiva e layout cyberpunk responsivo.
- [x] **Fase 2**: Adição de efeitos visuais (Scanlines, CRT overlay, identidade darkwave/brutalista).
- [x] **Fase 3**: Criação do feed dinâmico de eventos ("Sinais dos Tempos") com pesos que aceleram a contagem (Time-Warp).
- [x] **Fase 4**: Hospedagem inicial no GitHub Pages e validação de acessibilidade e segurança (DOM sanitizado com `textContent`).
- [ ] **Fase 5**: Automação para buscar notícias reais da RSS e transformá-las em boletins distópicos via Serverless Functions / LLM.

---
*Desenvolvido com o auxílio do **Mnemosine CLI**.*

### 🧠 O que é o Mnemosine?
O **[Mnemosine](https://github.com/chicodevbr/mnemosine)** é um assistente de engenharia de software inteligente operando diretamente no terminal. Ele atua como um parceiro técnico contextual, auxiliando na arquitetura de software, escrita de código, versionamento, automação e resolução de problemas mantendo total alinhamento com as preferências e restrições do desenvolvedor.
