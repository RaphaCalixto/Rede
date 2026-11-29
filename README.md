# Trama — Rede Viva de Dados

Landing page interativa com motor **3D WebGL** contínuo em **Three.js**, onde uma nuvem de **4.200 partículas luminosas** sofre morfogênese suave controlada pela rolagem da página (`Hero` → `Núcleo` → `Terreno` → `Escudo` → `Globo` → `Raízes`).

![Trama — Hero](docs/preview-hero.png)

---

## Prévia das Seções

### 1. Conectar — Núcleo de Partículas & Fontes ao Vivo
Esfera energética central com tiles orbitais conectados por fibras luminosas e tabela interativa de `Fontes` com busca e seleção de janela (`30s`, `1m`, `5m`).

![Trama — Conectar](docs/preview-conectar.png)

### 2. Entender — Terreno Topográfico 3D & Descobertas
Malha topográfica ondulante sincronizada com o feed de `Descobertas`, filtragem entre `Todas` e `Riscos`, seletor de período e cartões expansíveis.

![Trama — Entender](docs/preview-entender.png)

### 3. Proteger — Escudo Orbital & Governança
Núcleo protegido por anéis orbitais inclinados e painel interativo de `Regras` com switches funcionais e registro em tempo real no log de `Atividade`.

![Trama — Proteger](docs/preview-proteger.png)

### 4. Crescer — Globo Neural, KPIs & Marquee Duplo
Globo de filamentos entrelaçados, métricas com animação numérica (`2,4B`, `180+`, `99,99%`) e marquee duplo infinito de integrações.

![Trama — Crescer](docs/preview-crescer.png)

### 5. Planos & CTA Final (`Deixe crescer.`)
Alternância dinâmica entre cobrança **Mensal** e **Anual (economize 20%)**, selos de conformidade e explosão radial de fibras 3D na chamada final.

| Planos | Deixe crescer. |
| :---: | :---: |
| ![Trama — Planos](docs/preview-planos.png) | ![Trama — Deixe crescer](docs/preview-cta.png) |

---

## Stack Tecnológica

- **React 19** + **TypeScript** + **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Three.js** com `ShaderMaterial` GLSL customizado (blending aditivo e interpolação contínua de estados por scroll)
- **GSAP** + **ScrollTrigger** + **`@gsap/react`** (`useGSAP`)
- **Lucide React** para iconografia

---

## Como Executar Localmente

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar servidor de desenvolvimento
npm run dev

# 3. Gerar build de produção
npm run build
```

Consulte [`.env.example`](.env.example) caso queira configurar variáveis de ambiente locais (não há chaves secretas necessárias no frontend).
