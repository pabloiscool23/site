import { useState, useMemo } from "react";

const NAVY = "#0B1628";
const ORANGE = "#FF4D00";
const CARD = "#13213A";
const ACCENT = "#1E3354";
const LIGHT = "#E8EDF5";

// ── BOM DATA ─────────────────────────────────────────────────────────────────
const bom = [
  // ESTRUTURA
  { id:1,  grupo:"Estrutura",  item:"Chapa Aço Inox 304 — 2mm",                   esp:"1200×3000mm / ~56kg por chapa", qtd:3,  un:"chapa",   pu:1980,  fornecedor:"Metalnac / ZF Aços",       ref:"Painéis laterais, superior, porta de acesso e gabinete" },
  { id:2,  grupo:"Estrutura",  item:"Tubo Inox 304 — quadrado 40×40×3mm",          esp:"barra 6m",                      qtd:4,  un:"barra",   pu:420,   fornecedor:"Aço Cearense / distribuidoras", ref:"Longarinas do frame principal" },
  { id:3,  grupo:"Estrutura",  item:"Tubo Inox 304 — redondo 25×2mm",              esp:"barra 6m",                      qtd:2,  un:"barra",   pu:310,   fornecedor:"Aço Cearense",             ref:"Braço HMI e suportes de roletes" },
  { id:4,  grupo:"Estrutura",  item:"Pé Nivelador Inox M12 c/ porca",              esp:"curso 80mm, cap. 500kg",        qtd:4,  un:"pç",      pu:68,    fornecedor:"Mercado Livre / Maurer",    ref:"Nivelamento da base" },
  { id:5,  grupo:"Estrutura",  item:"Rodízio Industrial Poliuretano c/ trava",     esp:"Ø100mm, cap. 150kg",            qtd:4,  un:"pç",      pu:95,    fornecedor:"Marcon / Rodimil",          ref:"Mobilidade da máquina" },
  { id:6,  grupo:"Estrutura",  item:"Dobradiça Piano Inox 304",                    esp:"1200mm comprimento",            qtd:1,  un:"pç",      pu:85,    fornecedor:"Hercules / Hettich",        ref:"Porta de acesso frontal" },
  { id:7,  grupo:"Estrutura",  item:"Manípulo Quarto-de-Volta Inox",               esp:"Ø30mm, encaixe M8",             qtd:2,  un:"pç",      pu:55,    fornecedor:"Elesa+Ganter Brasil",       ref:"Trava da porta de acesso" },
  { id:8,  grupo:"Estrutura",  item:"Grade Ventilação Inox 304 c/ malha",          esp:"300×150mm",                     qtd:1,  un:"pç",      pu:65,    fornecedor:"Distribuidoras inox",       ref:"Painel traseiro — ventilação gabinete" },
  { id:9,  grupo:"Estrutura",  item:"Parafusos Inox M6/M8 + Porcas + Arruelas",   esp:"kit sortido inox 304",          qtd:1,  un:"kit",     pu:120,   fornecedor:"Parafuso Net / Nutifixação", ref:"Fixação geral da estrutura" },

  // TERMOFORMAGEM
  { id:10, grupo:"Termoformagem", item:"Cilindro Pneumático Dupla Ação Ø80mm",    esp:"ISO 15552 · curso 100mm",       qtd:1,  un:"pç",      pu:780,   fornecedor:"MTI Brasil / Klein",        ref:"Acionamento da prensa de termoformagem" },
  { id:11, grupo:"Termoformagem", item:"Placa Aquecedora Alumínio 250×200×20mm",  esp:"usinada c/ furos p/ cartucho",  qtd:1,  un:"pç",      pu:450,   fornecedor:"Usinagem local / Marcofer",  ref:"Termoformagem inferior — aquecimento do filme" },
  { id:12, grupo:"Termoformagem", item:"Resistência Cartucho 220V 1000W Ø10mm",   esp:"L=100mm, inox",                 qtd:4,  un:"pç",      pu:110,   fornecedor:"Coel / Novus / Alibaba BR", ref:"Aquecimento das placas (2 na termoform + 2 na selagem)" },
  { id:13, grupo:"Termoformagem", item:"Termopar Tipo K Ø6mm",                    esp:"L=150mm, conector miniatura",   qtd:4,  un:"pç",      pu:48,    fornecedor:"Coel / Ecil",               ref:"Medição de temperatura em cada zona" },
  { id:14, grupo:"Termoformagem", item:"Controlador PID de Temperatura",           esp:"48×48mm, saída SSR, Novus N480", qtd:4, un:"pç",      pu:320,   fornecedor:"Novus Automation",          ref:"1 controlador por zona de aquecimento" },
  { id:15, grupo:"Termoformagem", item:"Relé de Estado Sólido SSR-40A",           esp:"3~32VDC → 24~380VAC 40A",       qtd:4,  un:"pç",      pu:48,    fornecedor:"Arducore / Usinainfo",      ref:"1 SSR por zona de aquecimento" },
  { id:16, grupo:"Termoformagem", item:"Pino Guia Aço Temperado Ø12mm",           esp:"L=150mm, retificado",           qtd:4,  un:"pç",      pu:32,    fornecedor:"Marcofer / Ferramentaria",  ref:"Guia de alinhamento da prensa" },
  { id:17, grupo:"Termoformagem", item:"Molde Intercambiável Inox 316L (set 3)",  esp:"Dovetail 45°, punções 6~21.5mm", qtd:1, un:"set",     pu:3800,  fornecedor:"Ferramentaria local (Goiânia/SP)", ref:"Conjunto de 3 moldes: pequeno, médio, grande" },

  // CABEÇOTE DE SELAGEM
  { id:18, grupo:"Selagem", item:"Cilindro Pneumático Dupla Ação Ø80mm",          esp:"ISO 15552 · curso 80mm",        qtd:1,  un:"pç",      pu:780,   fornecedor:"MTI Brasil / Klein",        ref:"Acionamento do cabeçote de selagem" },
  { id:19, grupo:"Selagem", item:"Cabeçote Selagem Inox 316L PVC (usinado)",      esp:"200×180×120mm, dovetail 45°",   qtd:1,  un:"pç",      pu:2800,  fornecedor:"Usinagem industrial local",  ref:"Selagem PVC · T° 160-180°C" },
  { id:20, grupo:"Selagem", item:"Cabeçote Selagem Inox 316L PVDC (usinado)",     esp:"200×180×120mm, dovetail 45°",   qtd:1,  un:"pç",      pu:2800,  fornecedor:"Usinagem industrial local",  ref:"Selagem PVDC · T° 190-210°C" },
  { id:21, grupo:"Selagem", item:"Cabeçote Selagem Inox 316L Alu-Alu (usinado)",  esp:"200×180×120mm, dovetail 45°",   qtd:1,  un:"pç",      pu:2800,  fornecedor:"Usinagem industrial local",  ref:"Selagem Alu-Alu · T° 240-270°C" },
  { id:22, grupo:"Selagem", item:"Alavanca Trava Excêntrica (came) Inox",         esp:"L=100mm, trava 1/4 de volta",   qtd:3,  un:"pç",      pu:75,    fornecedor:"Elesa+Ganter / Metalsil",   ref:"1 por cabeçote — troca rápida s/ ferramentas" },
  { id:23, grupo:"Selagem", item:"Resistência Cartucho 220V 1500W Ø10mm",         esp:"L=100mm, inox — alta T°",       qtd:3,  un:"pç",      pu:130,   fornecedor:"Coel / Tubcal",             ref:"1 por cabeçote — núcleo de selagem" },
  { id:24, grupo:"Selagem", item:"Sensor de Pressão 0-10 bar 4-20mA",             esp:"G1/4, inox, industrial",        qtd:1,  un:"pç",      pu:280,   fornecedor:"Balluff / Wika Brasil",     ref:"Monitoramento de pressão de selagem" },

  // ALIMENTAÇÃO E AVANÇO
  { id:25, grupo:"Alimentação & Avanço", item:"Funil Policarbonato Cristal Ø200mm top", esp:"tronco cônico, topo 200→40mm saída, L=180mm", qtd:1, un:"pç", pu:220, fornecedor:"Loja do Poli / CNC local", ref:"Funil de carga dos comprimidos" },
  { id:26, grupo:"Alimentação & Avanço", item:"Vibrador Linear 12V 30W c/ isoladores",  esp:"60×40×30mm, amplitude ajust.",  qtd:1,  un:"pç",      pu:185,   fornecedor:"Vibramec / Mercado Livre",  ref:"Alimentação vibratória do canal" },
  { id:27, grupo:"Alimentação & Avanço", item:"Motor de Passo NEMA 23 — 30kgf.cm",      esp:"4 fios, 3A, 1,8°/passo",        qtd:2,  un:"pç",      pu:190,   fornecedor:"Forseti / Casa do Mecânico", ref:"Avanço do filme (1 motor) + reserva (1)" },
  { id:28, grupo:"Alimentação & Avanço", item:"Driver Motor de Passo DM542T",            esp:"4.2A 50V, microstepping",       qtd:2,  un:"pç",      pu:145,   fornecedor:"Forseti / Robótica BR",     ref:"1 driver por motor de passo" },
  { id:29, grupo:"Alimentação & Avanço", item:"Encoder Incremental 600ppr",              esp:"eixo 6mm, 5-24V",               qtd:1,  un:"pç",      pu:135,   fornecedor:"Datalogic / ML",            ref:"Controle de passo do avanço do filme" },
  { id:30, grupo:"Alimentação & Avanço", item:"Rolete Guia Inox Ø25mm PTFE L=200mm",    esp:"rolamento 608ZZ embutido",      qtd:6,  un:"pç",      pu:55,    fornecedor:"Metalúrgica local / ML",    ref:"Guia e tensionamento do filme nas estações" },
  { id:31, grupo:"Alimentação & Avanço", item:"Guia Lateral PTFE 40×25mm",               esp:"barra maquinada, antiad. BPF",  qtd:4,  un:"pç",      pu:45,    fornecedor:"TF Polímeros / Isolasul",   ref:"Guia lateral do filme (antiadere)" },

  // CORTE E EJEÇÃO
  { id:32, grupo:"Corte & Ejeção", item:"Cilindro Pneumático Dupla Ação Ø50mm",   esp:"ISO 15552 · curso 60mm",        qtd:1,  un:"pç",      pu:420,   fornecedor:"MTI Brasil / Klein",        ref:"Acionamento da guilhotina de corte" },
  { id:33, grupo:"Corte & Ejeção", item:"Lâmina de Corte Aço Inox D2 250mm",      esp:"250×30×3mm, têmpera HRC58",     qtd:2,  un:"pç",      pu:180,   fornecedor:"Ferramentaria / Aço Vila Rica", ref:"1 fixa + 1 móvel (+ 1 sobressalente)" },
  { id:34, grupo:"Corte & Ejeção", item:"Rampa Ejeção Inox 304 45° 250×200mm",    esp:"chapa 1.5mm dobrada",           qtd:1,  un:"pç",      pu:120,   fornecedor:"Fabricação local",           ref:"Guia das cartelas cortadas até a bandeja" },
  { id:35, grupo:"Corte & Ejeção", item:"Bandeja Coletora Inox 304 c/ alça",      esp:"300×220×60mm, desmontável",     qtd:2,  un:"pç",      pu:145,   fornecedor:"Fabricação local / Caldeiraria", ref:"Coleta das cartelas prontas (2 para rotatividade)" },
  { id:36, grupo:"Corte & Ejeção", item:"Trilho Guia Nylon PA6 p/ bandeja",       esp:"L=250mm, pista 20×15mm",        qtd:1,  un:"par",     pu:65,    fornecedor:"TF Polímeros",              ref:"Deslizamento da bandeja no frame" },

  // CODIFICAÇÃO DE LOTE
  { id:37, grupo:"Codificação de Lote", item:"Unidade Hot Stamping completa",      esp:"c/ aquecedor 150W, prato 80×30mm, bobina foil", qtd:1, un:"pç", pu:2650, fornecedor:"Datamex / Videojet Brasil", ref:"Impressão de lote, validade e código na cartela" },
  { id:38, grupo:"Codificação de Lote", item:"Fita Foil Hot Stamping Dourada",     esp:"rolo 30mm × 100m, metálico",   qtd:3,  un:"rolo",    pu:155,   fornecedor:"Datamex / Videojet",        ref:"Consumível de impressão (estoque inicial: 3 rolos)" },
  { id:39, grupo:"Codificação de Lote", item:"Trilho Linear XY (ajuste manual)",   esp:"80mm×50mm, alumínio c/ parafuso M6", qtd:1, un:"pç",   pu:195,   fornecedor:"Forseti / CNC BR",          ref:"Posicionamento XY da cabeça de hot stamping" },

  // PNEUMÁTICA
  { id:40, grupo:"Pneumática", item:"Válvula Solenoide 5/2 vias 220VAC",           esp:"G1/4, 6bar, ISO 5599",          qtd:3,  un:"pç",      pu:195,   fornecedor:"SMC / Festo (BR)",          ref:"1 válvula por cilindro (termoform, selagem, corte)" },
  { id:41, grupo:"Pneumática", item:"Unidade FRL (filtro+regulador+lubr.) G1/4",   esp:"0-10bar, manômetro incluso",    qtd:1,  un:"pç",      pu:320,   fornecedor:"SMC / Werk Schott",         ref:"Tratamento do ar comprimido de entrada" },
  { id:42, grupo:"Pneumática", item:"Mangueira Poliuretano 6×4mm (rolo 10m)",      esp:"azul, resistente a óleos",      qtd:1,  un:"rolo",    pu:95,    fornecedor:"SMC / ML",                  ref:"Distribuição de ar entre válvulas e cilindros" },
  { id:43, grupo:"Pneumática", item:"Conexão Push-In 6mm (kit 20 pçs)",            esp:"rosca G1/8 e G1/4 mistas",      qtd:1,  un:"kit",     pu:85,    fornecedor:"SMC / Brader",              ref:"Conexões rápidas de ar" },

  // ELÉTRICA E AUTOMAÇÃO
  { id:44, grupo:"Elétrica & Automação", item:"CLP Industrial Arduino Mega shield", esp:"Industrial Shields M-Duino Ethernet I/O 42+", qtd:1, un:"pç", pu:1350, fornecedor:"CLP Industrial BR",       ref:"Controlador principal da máquina" },
  { id:45, grupo:"Elétrica & Automação", item:"IHM Touchscreen 10\" Weintek",       esp:"MT8071iP · 800×480 · Ethernet",  qtd:1,  un:"pç",     pu:3800,  fornecedor:"Weintek BR / Altus",        ref:"Interface do operador — telas de controle" },
  { id:46, grupo:"Elétrica & Automação", item:"Fonte 24VDC 10A DIN",                esp:"240W, trilho DIN, IP20",         qtd:1,  un:"pç",     pu:280,   fornecedor:"Mean Well / Intelbras Ind.", ref:"Alimentação CLP, sensores e válvulas" },
  { id:47, grupo:"Elétrica & Automação", item:"Disjuntor Motor 3P 20A c/ diferencial", esp:"DIN, IP20, curva C",          qtd:1,  un:"pç",     pu:190,   fornecedor:"Schneider / WEG",           ref:"Proteção geral da entrada de força" },
  { id:48, grupo:"Elétrica & Automação", item:"Botão de Emergência Cogumelo c/ trava", esp:"Ø40mm, NC 2 contacts, IP65",  qtd:2,  un:"pç",     pu:88,    fornecedor:"WEG / Schneider",           ref:"NR-12: parada de emergência (front + lateral)" },
  { id:49, grupo:"Elétrica & Automação", item:"Sensor Indutivo Proximidade M8",      esp:"PNP, NO, 3mm, IP67",            qtd:6,  un:"pç",     pu:62,    fornecedor:"Balluff / Pepperl+Fuchs",   ref:"Detecção de posição (film, molde, bandeja...)" },
  { id:50, grupo:"Elétrica & Automação", item:"Relé de Interface DIN 24VDC 10A",     esp:"finder 55.34, 4 contatos",      qtd:6,  un:"pç",     pu:48,    fornecedor:"Finder / Phoenix Contact",  ref:"Interface CLP → atuadores" },
  { id:51, grupo:"Elétrica & Automação", item:"Cabo Flexível 2,5mm² (rolo 50m)",     esp:"450/750V, preto e vermelho",    qtd:1,  un:"rolo",   pu:265,   fornecedor:"Prysmian / Nexans BR",      ref:"Cabos de força dos aquecedores e motor" },
  { id:52, grupo:"Elétrica & Automação", item:"Cabo Flexível 1,5mm² (rolo 50m)",     esp:"450/750V, multicolor",          qtd:1,  un:"rolo",   pu:185,   fornecedor:"Prysmian / Nexans BR",      ref:"Cabos de sinal e controle" },
  { id:53, grupo:"Elétrica & Automação", item:"Calha Eletrocalha + Tampa DIN 35mm",  esp:"kit: 2m calha 60×40 + trilho",  qtd:1,  un:"kit",    pu:145,   fornecedor:"Schneider / Metalúrgica",   ref:"Organização interna do gabinete" },
  { id:54, grupo:"Elétrica & Automação", item:"Plugue Industrial 3P+T 32A 220V",     esp:"IP44, engate rápido",           qtd:1,  un:"pç",     pu:95,    fornecedor:"Intelbras / Steck Ind.",    ref:"Entrada de energia da máquina" },

  // VEDAÇÃO, BPF E ACABAMENTO
  { id:55, grupo:"BPF & Acabamento", item:"Chapa Policarbonato Cristal 3mm",       esp:"1220×2440mm por chapa",         qtd:1,  un:"chapa",   pu:610,   fornecedor:"Loja do Poli / RM Policarbonatos", ref:"Proteções transparentes das estações" },
  { id:56, grupo:"BPF & Acabamento", item:"Perfil Alumínio Estrutural T-slot 40×40mm", esp:"barra 3m, furo central M8",  qtd:6,  un:"barra",   pu:125,   fornecedor:"Forseti Soluções",          ref:"Suporte das proteções e estações" },
  { id:57, grupo:"BPF & Acabamento", item:"Borracha Silicone Vedação 20×3mm",      esp:"rolo 5m, FDA/food-grade",       qtd:1,  un:"rolo",    pu:120,   fornecedor:"Borrachas Paulista",        ref:"Vedação porta de acesso e painéis (BPF)" },
  { id:58, grupo:"BPF & Acabamento", item:"Tinta Epóxi Inox/Alumínio (pintura)",   esp:"kit primer + acabamento",       qtd:1,  un:"kit",     pu:180,   fornecedor:"Sherwin-Williams / Suvinil Ind.", ref:"Proteção anti-corrosão no frame interno" },
  { id:59, grupo:"BPF & Acabamento", item:"Plaqueta Identificação Alumínio Anodizado", esp:"50×30mm, gravada a laser, set 10 pçs", qtd:1, un:"set", pu:95,  fornecedor:"Laser Print local",         ref:"Identificação de módulos, zonas, pontos de limpeza" },

  // MÃO DE OBRA E ENGENHARIA
  { id:60, grupo:"Engenharia & MO", item:"Projeto CAD + Documentação Técnica",     esp:"CAD 3D Fusion 360 + DWG + BPF", qtd:1,  un:"serv",    pu:4500,  fornecedor:"Equipe SENAI + eng. externo", ref:"Desenhos, fluxograma, documentação ANVISA" },
  { id:61, grupo:"Engenharia & MO", item:"Usinagem das Peças (cabeçotes + moldes)", esp:"setup + hora-máquina CNC",     qtd:1,  un:"serv",    pu:6500,  fornecedor:"Ferramentaria parceira Goiânia", ref:"Cabeçotes inox 316L + 3 moldes intercambiáveis" },
  { id:62, grupo:"Engenharia & MO", item:"Caldeiraria / Dobramento Inox 304",      esp:"corte a laser + dobra + solda TIG", qtd:1, un:"serv",   pu:4800,  fornecedor:"Metalúrgica parceira",      ref:"Carcaça, frame, painéis, bandeja" },
  { id:63, grupo:"Engenharia & MO", item:"Montagem Eletro-Eletrônica + CLP",       esp:"cabagem, montagem gabinete, prog.", qtd:1, un:"serv",   pu:3200,  fornecedor:"Técnico eletricista parceiro", ref:"Instalação elétrica + programação CLP básica" },
  { id:64, grupo:"Engenharia & MO", item:"Desenvolvimento HMI (telas wizard)",     esp:"programação IHM Weintek",       qtd:1,  un:"serv",    pu:2500,  fornecedor:"Equipe ADS SENAI",          ref:"Telas de operação, receitas, logs, alarmes" },
  { id:65, grupo:"Engenharia & MO", item:"Testes, Validação e Ajustes Finais",     esp:"incl. teste azul de metileno",  qtd:1,  un:"serv",    pu:1800,  fornecedor:"Equipe + Vitamedic",        ref:"Qualificação inicial (IQ/OQ) e entrega" },
];

// Color per group
const groupColors = {
  "Estrutura":               "#3B82F6",
  "Termoformagem":           "#EF4444",
  "Selagem":                 "#FF4D00",
  "Alimentação & Avanço":    "#F59E0B",
  "Corte & Ejeção":          "#10B981",
  "Codificação de Lote":     "#8B5CF6",
  "Pneumática":              "#06B6D4",
  "Elétrica & Automação":    "#EC4899",
  "BPF & Acabamento":        "#84CC16",
  "Engenharia & MO":         "#A78BFA",
};

const grupos = ["Todos", ...Object.keys(groupColors)];

const fmt = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 2 });

export default function App() {
  const [filtro, setFiltro] = useState("Todos");
  const [busca, setBusca] = useState("");
  const [sortCol, setSortCol] = useState(null);
  const [sortDir, setSortDir] = useState("asc");
  const [view, setView] = useState("tabela"); // "tabela" | "resumo"

  const handleSort = (col) => {
    if (sortCol === col) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortCol(col); setSortDir("asc"); }
  };

  const filtered = useMemo(() => {
    let r = bom;
    if (filtro !== "Todos") r = r.filter(i => i.grupo === filtro);
    if (busca) r = r.filter(i => i.item.toLowerCase().includes(busca.toLowerCase()) || i.ref.toLowerCase().includes(busca.toLowerCase()));
    if (sortCol) {
      r = [...r].sort((a, b) => {
        let va = a[sortCol], vb = b[sortCol];
        if (sortDir === "asc") return va > vb ? 1 : -1;
        return va < vb ? 1 : -1;
      });
    }
    return r;
  }, [filtro, busca, sortCol, sortDir]);

  const totalGeral = bom.reduce((s, i) => s + i.pu * i.qtd, 0);
  const totalFiltrado = filtered.reduce((s, i) => s + i.pu * i.qtd, 0);

  const resumo = Object.entries(groupColors).map(([grupo, cor]) => {
    const items = bom.filter(i => i.grupo === grupo);
    const total = items.reduce((s, i) => s + i.pu * i.qtd, 0);
    return { grupo, cor, qtdItens: items.length, total };
  }).sort((a, b) => b.total - a.total);

  const Th = ({ col, label, align = "left" }) => (
    <th
      onClick={() => col && handleSort(col)}
      style={{
        padding: "10px 12px", textAlign: align, color: "#7A9CC0",
        fontSize: 11, fontWeight: 800, letterSpacing: 1,
        cursor: col ? "pointer" : "default",
        whiteSpace: "nowrap", background: "#0D1826",
        borderBottom: "2px solid #1E3354",
        userSelect: "none",
      }}
    >
      {label} {sortCol === col ? (sortDir === "asc" ? "▲" : "▼") : col ? "⇅" : ""}
    </th>
  );

  return (
    <div style={{ background: NAVY, minHeight: "100vh", fontFamily: "'Segoe UI', system-ui, sans-serif", color: LIGHT }}>
      {/* Header */}
      <div style={{ background: `linear-gradient(90deg, #0B1628, #13213A)`, borderBottom: `2px solid ${ORANGE}`, padding: "16px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
            <div style={{ background: ORANGE, borderRadius: 10, padding: "8px 14px", fontWeight: 900, fontSize: 12, letterSpacing: 1 }}>BOM · LISTA DE MATERIAIS</div>
            <div>
              <div style={{ color: "#fff", fontWeight: 900, fontSize: 17 }}>BlisterLab — Bill of Materials Completo</div>
              <div style={{ color: "#7A9CC0", fontSize: 12 }}>65 itens · 10 categorias · Preços mercado BR 2025/2026</div>
            </div>
            <div style={{ marginLeft: "auto", display: "flex", gap: 12 }}>
              <div style={{ textAlign: "right" }}>
                <div style={{ color: "#7A9CC0", fontSize: 11 }}>TOTAL ESTIMADO</div>
                <div style={{ color: ORANGE, fontWeight: 900, fontSize: 22 }}>{fmt(totalGeral)}</div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div style={{ display: "flex", gap: 8 }}>
            {["tabela", "resumo"].map(v => (
              <button key={v} onClick={() => setView(v)} style={{
                background: view === v ? ORANGE : "transparent",
                color: "#fff", border: `1px solid ${view === v ? ORANGE : ACCENT}`,
                borderRadius: "10px 10px 0 0", padding: "7px 18px",
                cursor: "pointer", fontWeight: 700, fontSize: 13,
              }}>{v === "tabela" ? "📋 Tabela Completa" : "📊 Resumo por Categoria"}</button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "20px 24px 48px" }}>

        {view === "resumo" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 20 }}>
              {resumo.map(r => (
                <div key={r.grupo} style={{ background: CARD, borderRadius: 14, border: `1px solid ${ACCENT}`, borderLeft: `4px solid ${r.cor}`, padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ color: r.cor, fontWeight: 800, fontSize: 14 }}>{r.grupo}</div>
                    <div style={{ color: "#7A9CC0", fontSize: 12, marginTop: 2 }}>{r.qtdItens} itens</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ color: "#fff", fontWeight: 900, fontSize: 18 }}>{fmt(r.total)}</div>
                    <div style={{ color: "#7A9CC0", fontSize: 12 }}>{((r.total / totalGeral) * 100).toFixed(1)}% do total</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Stacked bar */}
            <div style={{ background: CARD, borderRadius: 14, border: `1px solid ${ACCENT}`, padding: "20px 24px" }}>
              <p style={{ color: "#7A9CC0", fontSize: 12, fontWeight: 800, letterSpacing: 1, margin: "0 0 16px" }}>DISTRIBUIÇÃO DE CUSTOS</p>
              <div style={{ display: "flex", height: 28, borderRadius: 8, overflow: "hidden", marginBottom: 16 }}>
                {resumo.map(r => (
                  <div key={r.grupo} style={{ width: `${(r.total / totalGeral) * 100}%`, background: r.cor, transition: "width 0.3s" }} title={`${r.grupo}: ${fmt(r.total)}`} />
                ))}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 16px" }}>
                {resumo.map(r => (
                  <div key={r.grupo} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <div style={{ width: 10, height: 10, borderRadius: 2, background: r.cor }} />
                    <span style={{ color: "#7A9CC0", fontSize: 11 }}>{r.grupo} ({((r.total / totalGeral) * 100).toFixed(1)}%)</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginTop: 16, background: `${ORANGE}18`, border: `1px solid ${ORANGE}44`, borderRadius: 14, padding: "16px 20px", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
              {[
                { label: "Total Materiais & Componentes", val: bom.filter(i => i.grupo !== "Engenharia & MO").reduce((s, i) => s + i.pu * i.qtd, 0) },
                { label: "Total Engenharia & Mão de Obra", val: bom.filter(i => i.grupo === "Engenharia & MO").reduce((s, i) => s + i.pu * i.qtd, 0) },
                { label: "Reserva Contingência (+10%)", val: totalGeral * 0.10 },
                { label: "TOTAL GERAL COM CONTINGÊNCIA", val: totalGeral * 1.10 },
              ].map((item, i) => (
                <div key={i} style={{ textAlign: "center" }}>
                  <div style={{ color: "#7A9CC0", fontSize: 11, marginBottom: 4 }}>{item.label}</div>
                  <div style={{ color: i === 3 ? ORANGE : "#fff", fontWeight: 900, fontSize: i === 3 ? 18 : 15 }}>{fmt(item.val)}</div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 14, background: CARD, borderRadius: 12, border: `1px solid #2d5a2d`, padding: "14px 18px" }}>
              <p style={{ color: "#4ADE80", fontWeight: 800, fontSize: 13, margin: "0 0 6px" }}>⚠️ Observações sobre os preços</p>
              <div style={{ color: "#7A9CC0", fontSize: 12, lineHeight: 1.8 }}>
                • Preços com base em cotações de mercado BR (maio 2026) — podem variar ±15% conforme fornecedor e volume.<br />
                • Cabeçotes usinados (inox 316L) e moldes intercambiáveis são os itens de maior variação — recomenda-se cotação local em Goiânia ou SP.<br />
                • Mão de obra estimada para região Centro-Oeste/SP — verifique com ferramentarias e caldeirarias parceiras.<br />
                • IHM Weintek pode ser substituída por solução open-source (Raspberry Pi + HDMI touch) reduzindo ~R$ 2.000.<br />
                • Contingência de 10% cobre variação cambial (componentes importados) e imprevistos de usinagem.
              </div>
            </div>
          </div>
        )}

        {view === "tabela" && (
          <div>
            {/* Filters */}
            <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap", alignItems: "center" }}>
              <input
                placeholder="🔍 Buscar item ou descrição..."
                value={busca}
                onChange={e => setBusca(e.target.value)}
                style={{
                  background: CARD, border: `1px solid ${ACCENT}`, borderRadius: 8,
                  padding: "8px 14px", color: LIGHT, fontSize: 13, width: 280,
                  outline: "none"
                }}
              />
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {grupos.map(g => (
                  <button key={g} onClick={() => setFiltro(g)} style={{
                    background: filtro === g ? (groupColors[g] || ORANGE) : CARD,
                    color: "#fff",
                    border: `1px solid ${filtro === g ? (groupColors[g] || ORANGE) : ACCENT}`,
                    borderRadius: 20, padding: "5px 12px", cursor: "pointer",
                    fontSize: 11, fontWeight: 700,
                  }}>{g}</button>
                ))}
              </div>
              <div style={{ marginLeft: "auto", color: "#7A9CC0", fontSize: 13 }}>
                {filtered.length} itens · <span style={{ color: ORANGE, fontWeight: 800 }}>{fmt(totalFiltrado)}</span>
              </div>
            </div>

            {/* Table */}
            <div style={{ borderRadius: 14, overflow: "hidden", border: `1px solid ${ACCENT}` }}>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                  <thead>
                    <tr>
                      <Th label="#" />
                      <Th label="CATEGORIA" />
                      <Th col="item" label="ITEM / ESPECIFICAÇÃO" />
                      <Th label="ESPECIFICAÇÃO TÉCNICA" />
                      <Th col="qtd" label="QTD" align="center" />
                      <Th label="UN" align="center" />
                      <Th col="pu" label="PREÇO UNIT." align="right" />
                      <Th label="TOTAL" align="right" />
                      <Th label="FORNECEDOR SUGERIDO" />
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((row, idx) => {
                      const total = row.pu * row.qtd;
                      const cor = groupColors[row.grupo] || "#7A9CC0";
                      return (
                        <tr key={row.id} style={{ background: idx % 2 === 0 ? CARD : "#0F1D30", borderBottom: `1px solid ${ACCENT}` }}>
                          <td style={{ padding: "10px 12px", color: "#4a6080", fontSize: 12, fontWeight: 700 }}>{row.id}</td>
                          <td style={{ padding: "10px 12px" }}>
                            <span style={{ background: `${cor}22`, color: cor, borderRadius: 12, padding: "2px 8px", fontSize: 10, fontWeight: 800, whiteSpace: "nowrap" }}>{row.grupo}</span>
                          </td>
                          <td style={{ padding: "10px 12px" }}>
                            <div style={{ color: "#fff", fontWeight: 600, fontSize: 13 }}>{row.item}</div>
                            <div style={{ color: "#7A9CC0", fontSize: 11, marginTop: 2 }}>{row.ref}</div>
                          </td>
                          <td style={{ padding: "10px 12px", color: "#7A9CC0", fontSize: 12, maxWidth: 200 }}>{row.esp}</td>
                          <td style={{ padding: "10px 12px", textAlign: "center", color: "#fff", fontWeight: 800 }}>{row.qtd}</td>
                          <td style={{ padding: "10px 12px", textAlign: "center", color: "#7A9CC0", fontSize: 12 }}>{row.un}</td>
                          <td style={{ padding: "10px 12px", textAlign: "right", color: LIGHT, fontWeight: 600, whiteSpace: "nowrap" }}>{fmt(row.pu)}</td>
                          <td style={{ padding: "10px 12px", textAlign: "right", color: total > 3000 ? ORANGE : "#4ADE80", fontWeight: 800, whiteSpace: "nowrap" }}>{fmt(total)}</td>
                          <td style={{ padding: "10px 12px", color: "#7A9CC0", fontSize: 11 }}>{row.fornecedor}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot>
                    <tr style={{ background: "#060E1A", borderTop: `2px solid ${ORANGE}` }}>
                      <td colSpan={6} style={{ padding: "12px 16px", color: ORANGE, fontWeight: 900, fontSize: 14 }}>
                        TOTAL {filtro !== "Todos" ? `— ${filtro}` : "GERAL"} ({filtered.length} itens)
                      </td>
                      <td />
                      <td style={{ padding: "12px 16px", textAlign: "right", color: ORANGE, fontWeight: 900, fontSize: 18, whiteSpace: "nowrap" }}>
                        {fmt(totalFiltrado)}
                      </td>
                      <td />
                    </tr>
                    {filtro === "Todos" && (
                      <tr style={{ background: "#060E1A" }}>
                        <td colSpan={6} style={{ padding: "10px 16px", color: "#4ADE80", fontWeight: 800, fontSize: 13 }}>
                          COM CONTINGÊNCIA DE 10%
                        </td>
                        <td />
                        <td style={{ padding: "10px 16px", textAlign: "right", color: "#4ADE80", fontWeight: 900, fontSize: 16, whiteSpace: "nowrap" }}>
                          {fmt(totalGeral * 1.10)}
                        </td>
                        <td />
                      </tr>
                    )}
                  </tfoot>
                </table>
              </div>
            </div>

            <div style={{ marginTop: 12, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
              {[
                { label: "Limite do desafio (Vitamedic)", val: 100000, color: "#EF4444" },
                { label: "Total estimado (sem contingência)", val: totalGeral, color: ORANGE },
                { label: "Com contingência 10%", val: totalGeral * 1.10, color: "#4ADE80" },
              ].map((item, i) => (
                <div key={i} style={{ background: CARD, borderRadius: 12, border: `1px solid ${item.color}44`, padding: "12px 16px", textAlign: "center" }}>
                  <div style={{ color: "#7A9CC0", fontSize: 11, marginBottom: 4 }}>{item.label}</div>
                  <div style={{ color: item.color, fontWeight: 900, fontSize: 18 }}>{fmt(item.val)}</div>
                  {i > 0 && <div style={{ color: item.val <= 100000 ? "#4ADE80" : "#EF4444", fontSize: 11, marginTop: 4 }}>
                    {item.val <= 100000 ? "✓ Dentro do limite" : `⚠ R$ ${fmt(item.val - 100000)} acima`}
                  </div>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
