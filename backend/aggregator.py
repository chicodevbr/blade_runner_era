#!/usr/bin/env python3
"""
PROJECT BLADE/RUNNER: REALITY AGGREGATOR & GROQ DISTOPIAN SYNTHESIS ENGINE
Busca notícias reais de RSS e utiliza o modelo Groq disponível (`openai/gpt-oss-120b` ou similar)
para transformar manchetes reais em boletins distópicos autênticos.
"""

import json
import os
import ssl
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime
from groq import Groq

SSL_CONTEXT = ssl.create_default_context()
SSL_CONTEXT.check_hostname = False
SSL_CONTEXT.verify_mode = ssl.CERT_NONE

RSS_SOURCES = [
    {"name": "TechCrunch AI", "url": "https://techcrunch.com/category/artificial-intelligence/feed/"},
    {"name": "Wired Science", "url": "https://www.wired.com/feed/category/science/rss"},
    {"name": "MIT Tech Review", "url": "https://www.technologyreview.com/feed/"},
    {"name": "BBC Climate", "url": "https://feeds.bbci.co.uk/news/science_and_environment/rss.xml"},
]

def fetch_rss_feed(source):
    items = []
    try:
        req = urllib.request.Request(
            source["url"],
            headers={"User-Agent": "Mozilla/5.0 (BladeRunnerAgent/1.0)"}
        )
        with urllib.request.urlopen(req, timeout=10, context=SSL_CONTEXT) as response:
            xml_data = response.read()
            root = ET.fromstring(xml_data)
            
            channel = root.find("channel")
            if channel is not None:
                for elem in channel.findall("item")[:4]:
                    title = elem.find("title")
                    link = elem.find("link")
                    if title is not None and title.text:
                        items.append({
                            "title": title.text.strip(),
                            "link": link.text.strip() if link is not None and link.text else source["url"],
                            "source": source["name"]
                        })
            else:
                for elem in root.findall("{http://www.w3.org/2005/Atom}entry")[:4]:
                    title = elem.find("{http://www.w3.org/2005/Atom}title")
                    link = elem.find("{http://www.w3.org/2005/Atom}link")
                    link_url = link.attrib.get("href") if link is not None else source["url"]
                    if title is not None and title.text:
                        items.append({
                            "title": title.text.strip(),
                            "link": link_url if link_url else source["url"],
                            "source": source["name"]
                        })
    except Exception as e:
        print(f"[!] Erro ao buscar feed {source['name']}: {e}")
    return items

def synthesize_with_groq(raw_items):
    api_key = os.environ.get("GROQ_API_KEY")
    if not api_key:
        print("[!] GROQ_API_KEY não encontrada no ambiente.")
        return None

    client = Groq(api_key=api_key)
    
    prompt = f"""
Você é o motor de telemetria da Tyrell Corp no Project Blade/Runner.
Abaixo estão manchetes de notícias reais recentes (com seus links e fontes originais):
{json.dumps(raw_items, ensure_ascii=False, indent=2)}

Regra absoluta: NÃO reescreva, exagere ou invente manchetes. O título exibido deve ser estritamente fiel ao original (permitida apenas tradução direta e sóbria para o português do Brasil se necessário, sem floreios distópicos artificiais).
Para cada item, retorne APENAS um array JSON válido contendo objetos com os seguintes campos:
- "id": número sequencial (1, 2, 3...)
- "category": uma entre ["AI_SYNTH", "ECOLOGICAL", "SURVEILLANCE", "CORPORATE"]
- "title": o título original da notícia traduzido com sobriedade
- "source": o nome da fonte original
- "link": o link original fornecido no item de entrada
- "impactScore": número inteiro negativo (-14400, -10080, -7200 ou -5760)
- "timeDeltaDesc": descrição do impacto (ex: "-10 dias na contagem (Aproximação da era Replicante)")
"""

    try:
        completion = client.chat.completions.create(
            model="openai/gpt-oss-120b",
            messages=[
                {"role": "system", "content": "Você é um gerador JSON estrito. Responda apenas com o JSON bruto, sem markdown em volta."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.7,
            max_tokens=2000
        )
        content = completion.choices[0].message.content.strip()
        if content.startswith("```json"):
            content = content[7:]
        if content.endswith("```"):
            content = content[:-3]
        return json.loads(content.strip())
    except Exception as e:
        print(f"[!] Erro ao invocar API Groq: {e}")
        return None

def fallback_classify(item, idx):
    title = item["title"]
    source_name = item["source"]
    link_url = item.get("link", "#")
    lower = title.lower()
    if any(k in lower for k in ["ai", "robot", "model", "algorithm", "synthetic", "gpt", "agent"]):
        category = "AI_SYNTH"
        impact_score = -14400
        desc = "-10 dias na contagem (Aproximação da era Replicante)"
    elif any(k in lower for k in ["climate", "water", "heat", "carbon", "warming", "desert", "weather", "energy"]):
        category = "ECOLOGICAL"
        impact_score = -10080
        desc = "-7 dias na contagem (Aceleração do colapso Mad Max)"
    elif any(k in lower for k in ["surveillance", "privacy", "police", "security", "facial", "tracking", "hack"]):
        category = "SURVEILLANCE"
        impact_score = -7200
        desc = "-5 dias na contagem (Vigilância algorítmica total)"
    else:
        category = "CORPORATE"
        impact_score = -5760
        desc = "-4 dias na contagem (Expansão da hegemonia corporativa)"
        
    return {
        "id": idx,
        "category": category,
        "title": title,
        "source": source_name,
        "link": link_url,
        "impactScore": impact_score,
        "timeDeltaDesc": desc
    }

def main():
    print("[*] Iniciando varredura de Sinais dos Tempos reais...")
    all_raw_news = []
    for source in RSS_SOURCES:
        print(f"    -> Coletando de {source['name']}...")
        news = fetch_rss_feed(source)
        all_raw_news.extend(news)
        
    if not all_raw_news:
        print("[!] Nenhum item coletado via RSS.")
        return

    print(f"[*] Coletadas {len(all_raw_news)} manchetes brutas. Tentando síntese via Groq (openai/gpt-oss-120b)...")
    events = synthesize_with_groq(all_raw_news[:6])
    
    if not events:
        print("[*] Usando classificador fallback local...")
        events = [fallback_classify(item, idx) for idx, item in enumerate(all_raw_news[:6], start=1)]
    else:
        # Garante que o link original seja preservado caso o modelo não retorne o campo
        for idx, ev in enumerate(events):
            if idx < len(all_raw_news) and "link" not in ev:
                ev["link"] = all_raw_news[idx].get("link", "#")

    os.makedirs("data", exist_ok=True)
    output_path = "data/events.json"
    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(events, f, ensure_ascii=False, indent=2)
        
    print(f"[+] Sucesso! {len(events)} eventos gerados e salvos em {output_path}.")

if __name__ == "__main__":
    main()
