import type { CaseStudy } from "../data/types";

/**
 * Authentic Figma Male Hero Illustration (Boy — node 181:1069)
 * Assembled from the locally downloaded Figma SVG layers in proportional coordinates.
 * Intentionally kept LTR so the illustration is never mechanically mirrored in Arabic mode.
 */
export function HeroBoyIllustration({ alt }: { alt: string }) {
  return (
    <div class="sk-hero-art-wrap" role="img" aria-label={alt}>
      <div class="sk-hero-art-stage">
        <img
          src="/assets/figma/hero/19331f856efb76a2.svg"
          alt=""
          loading="eager"
          style={{ left: "38.75%", top: "66.43%", width: "46.63%", height: "91.46%" }}
        />
        <div class="sk-hero-baseline" aria-hidden="true" />
        <img
          src="/assets/figma/hero/03ba84d0f181afee.svg"
          alt=""
          loading="eager"
          style={{ left: "56.43%", top: "0%", width: "27.6%", height: "70.91%", transform: "rotate(180deg) scaleY(-1)" }}
        />
        <img
          src="/assets/figma/hero/fca8c4ae860b9a4a.svg"
          alt=""
          loading="eager"
          style={{ left: "59.16%", top: "18.56%", width: "32.05%", height: "57.59%", transform: "rotate(180deg) scaleY(-1)" }}
        />
        <img
          src="/assets/figma/hero/9d036a6303744612.svg"
          alt=""
          loading="eager"
          style={{ left: "33.51%", top: "46.89%", width: "45.9%", height: "26.21%", transform: "rotate(180deg) scaleY(-1)" }}
        />
      </div>
    </div>
  );
}

/**
 * Authentic Figma Male About Portrait Illustration (node 203:202)
 * Assembled from the locally downloaded Figma SVG layers in proportional coordinates.
 */
export function AboutBoyIllustration({ alt }: { alt: string }) {
  return (
    <div class="sk-about-art-wrap" role="img" aria-label={alt}>
      <div class="sk-about-art-stage">
        <img src="/assets/figma/about/3f6244d81e26d7e0.svg" alt="" loading="lazy" style={{ left: "0%", top: "0%", width: "100%", height: "91.86%" }} />
        <img src="/assets/figma/about/88bc4cd6067beeee.svg" alt="" loading="lazy" style={{ left: "21.11%", top: "37.33%", width: "52.28%", height: "54.69%" }} />
        <img src="/assets/figma/about/1ebe54e0e56c6987.svg" alt="" loading="lazy" style={{ left: "39.77%", top: "39.94%", width: "50.79%", height: "57.16%" }} />
        <img src="/assets/figma/about/dbbd7df695c41522.svg" alt="" loading="lazy" style={{ left: "42.29%", top: "39.12%", width: "49.16%", height: "58.72%" }} />
        <img src="/assets/figma/about/54f2097623be48db.svg" alt="" loading="lazy" style={{ left: "9.68%", top: "41.01%", width: "67.14%", height: "57.79%" }} />
        <img src="/assets/figma/about/a6e8115a012c8455.svg" alt="" loading="lazy" style={{ left: "8.54%", top: "39.08%", width: "49.81%", height: "60.92%" }} />
        <img src="/assets/figma/about/74c8cb53ea53e23f.svg" alt="" loading="lazy" style={{ left: "22.99%", top: "62.24%", width: "28.23%", height: "15.47%" }} />
        <img src="/assets/figma/about/8ab9c8903b8fdeae.svg" alt="" loading="lazy" style={{ left: "44.08%", top: "30.54%", width: "13.03%", height: "17.00%" }} />
        <img src="/assets/figma/about/0bceee9f82fe3e01.svg" alt="" loading="lazy" style={{ left: "38.81%", top: "10.33%", width: "22.87%", height: "27.47%" }} />
        <img src="/assets/figma/about/c8684913807a7102.svg" alt="" loading="lazy" style={{ left: "48.87%", top: "22.79%", width: "2.14%", height: "2.85%" }} />
        <img src="/assets/figma/about/22a5eeb5699c25e0.svg" alt="" loading="lazy" style={{ left: "55.69%", top: "20.92%", width: "2.07%", height: "2.85%" }} />
        <img src="/assets/figma/about/80c3c26103bfb357.svg" alt="" loading="lazy" style={{ left: "47.20%", top: "19.84%", width: "2.75%", height: "2.20%" }} />
        <img src="/assets/figma/about/0791044980450589.svg" alt="" loading="lazy" style={{ left: "54.28%", top: "18.02%", width: "3.12%", height: "1.46%" }} />
        <img src="/assets/figma/about/1be43aab2d6f9449.svg" alt="" loading="lazy" style={{ left: "52.47%", top: "30.33%", width: "1.81%", height: "0.74%" }} />
        <img src="/assets/figma/about/4e697366db0800ac.svg" alt="" loading="lazy" style={{ left: "52.66%", top: "18.65%", width: "4.76%", height: "9.99%" }} />
        <img src="/assets/figma/about/829fd236c809467f.svg" alt="" loading="lazy" style={{ left: "36.38%", top: "6.64%", width: "24.67%", height: "19.60%" }} />
        <img src="/assets/figma/about/28ec2815edc0a9ca.svg" alt="" loading="lazy" style={{ left: "42.00%", top: "38.35%", width: "17.05%", height: "15.95%" }} />
        <img src="/assets/figma/about/5b382dbd8c31d4c1.svg" alt="" loading="lazy" style={{ left: "37.42%", top: "25.03%", width: "6.97%", height: "7.02%" }} />
      </div>
    </div>
  );
}

/**
 * Clean monochrome architecture diagrams for each of the 8 featured case studies.
 * Replaces template screenshots with authentic, lightweight inline SVG diagrams.
 */
export function CaseStudyDiagram({ getKey }: { getKey: () => CaseStudy["diagramKey"] }) {
  const diagramKey = getKey();
  if (diagramKey === "zaakiyjs") {
    return (
      <svg viewBox="0 0 520 300" width="520" height="300" fill="none" aria-hidden="true">
        <rect x="20" y="28" width="130" height="58" stroke="#FFFFFF" stroke-width="1.8" />
        <text x="85" y="54" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="13" font-weight="700">TSX Views</text>
        <text x="85" y="72" text-anchor="middle" fill="#A1A1AA" font-family="JetBrains Mono, monospace" font-size="10">signal() · computed()</text>

        <path d="M150 57h42" stroke="#D4D4D8" stroke-width="1.6" />
        <path d="M186 52l6 5-6 5" stroke="#D4D4D8" stroke-width="1.6" />

        <rect x="195" y="28" width="130" height="58" stroke="#FFFFFF" stroke-width="1.8" fill="#18181B" />
        <text x="260" y="54" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="13" font-weight="700">Compiler IR</text>
        <text x="260" y="72" text-anchor="middle" fill="#A1A1AA" font-family="JetBrains Mono, monospace" font-size="10">AST → Static/Dynamic</text>

        <path d="M325 57h42" stroke="#D4D4D8" stroke-width="1.6" />
        <path d="M361 52l6 5-6 5" stroke="#D4D4D8" stroke-width="1.6" />

        <rect x="370" y="28" width="130" height="58" stroke="#FFFFFF" stroke-width="1.8" />
        <text x="435" y="54" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="13" font-weight="700">Native DOM</text>
        <text x="435" y="72" text-anchor="middle" fill="#A1A1AA" font-family="JetBrains Mono, monospace" font-size="10">Targeted updates</text>

        <path d="M260 86v24H142v22M260 110H377v22" stroke="#71717A" stroke-width="1.5" stroke-dasharray="4 4" />

        <rect x="40" y="132" width="205" height="64" stroke="#71717A" stroke-width="1.5" fill="#18181B" />
        <text x="142" y="159" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="12" font-weight="700">Hierarchical Ownership</text>
        <text x="142" y="179" text-anchor="middle" fill="#A1A1AA" font-family="JetBrains Mono, monospace" font-size="10">App → Route → Component</text>

        <rect x="275" y="132" width="205" height="64" stroke="#71717A" stroke-width="1.5" fill="#18181B" />
        <text x="377" y="159" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="12" font-weight="700">SSR + Static Styles</text>
        <text x="377" y="179" text-anchor="middle" fill="#A1A1AA" font-family="JetBrains Mono, monospace" font-size="10">Compact-v3 · Brand CSS</text>

        <rect x="40" y="224" width="440" height="46" stroke="#3F3F46" stroke-width="1.4" />
        <text x="260" y="242" text-anchor="middle" fill="#D4D4D8" font-family="JetBrains Mono, monospace" font-size="11">@zaakiyjs/signals · core · dom · compiler</text>
        <text x="260" y="264" text-anchor="middle" fill="#D4D4D8" font-family="JetBrains Mono, monospace" font-size="10">vite-plugin · seo · motion</text>
      </svg>
    );
  }

  if (diagramKey === "zaakiyverse") {
    return (
      <svg viewBox="0 0 520 300" width="520" height="300" fill="none" aria-hidden="true">
        <rect x="24" y="34" width="144" height="52" stroke="#FFFFFF" stroke-width="1.6" />
        <text x="96" y="64" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="12" font-weight="700">Business Systems</text>

        <path d="M168 60h24" stroke="#A1A1AA" stroke-width="1.5" />
        <rect x="192" y="34" width="136" height="52" stroke="#FFFFFF" stroke-width="1.6" />
        <text x="260" y="64" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="12" font-weight="700">Operational Events</text>

        <path d="M328 60h24" stroke="#A1A1AA" stroke-width="1.5" />
        <rect x="352" y="34" width="144" height="52" stroke="#FFFFFF" stroke-width="1.6" />
        <text x="424" y="52" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="12" font-weight="700">Context &amp;</text>
        <text x="424" y="76" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="12" font-weight="700">Knowledge</text>

        <path d="M424 86v34H260v16" stroke="#A1A1AA" stroke-width="1.5" />

        <rect x="135" y="136" width="250" height="56" stroke="#FFFFFF" stroke-width="2" fill="#27272A" />
        <text x="260" y="160" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="13" font-weight="700">Intelligence &amp; Diagnosis Layer</text>
        <text x="260" y="179" text-anchor="middle" fill="#D4D4D8" font-family="JetBrains Mono, monospace" font-size="10">Correlation · Anomaly · Prediction</text>

        <path d="M260 192v14H134v14" stroke="#A1A1AA" stroke-width="1.5" />

        <rect x="36" y="220" width="196" height="50" stroke="#FFFFFF" stroke-width="1.6" />
        <text x="134" y="249" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="12" font-weight="700">Human Approval Gate</text>

        <path d="M232 245h56" stroke="#FFFFFF" stroke-width="1.6" />
        <path d="M282 240l6 5-6 5" stroke="#FFFFFF" stroke-width="1.6" />

        <rect x="290" y="220" width="194" height="50" stroke="#FFFFFF" stroke-width="1.6" fill="#18181B" />
        <text x="387" y="249" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="12" font-weight="700">Controlled Outcomes</text>
      </svg>
    );
  }

  if (diagramKey === "realestate") {
    return (
      <svg viewBox="0 0 520 300" width="520" height="300" fill="none" aria-hidden="true">
        <rect x="145" y="24" width="230" height="60" stroke="#FFFFFF" stroke-width="2" fill="#27272A" />
        <text x="260" y="50" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="13" font-weight="700">Property &amp; Units (Master)</text>
        <text x="260" y="69" text-anchor="middle" fill="#D4D4D8" font-family="JetBrains Mono, monospace" font-size="10">Branch-scoped authority</text>

        <path d="M260 84v24M92 108h336M92 108v22M260 108v22M428 108v22" stroke="#A1A1AA" stroke-width="1.6" />

        <rect x="26" y="130" width="132" height="58" stroke="#FFFFFF" stroke-width="1.5" />
        <text x="92" y="156" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="12" font-weight="700">Owners</text>
        <text x="92" y="174" text-anchor="middle" fill="#A1A1AA" font-family="JetBrains Mono, monospace" font-size="10">Owner Agreements</text>

        <rect x="194" y="130" width="132" height="58" stroke="#FFFFFF" stroke-width="1.5" />
        <text x="260" y="156" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="12" font-weight="700">Tenants</text>
        <text x="260" y="174" text-anchor="middle" fill="#A1A1AA" font-family="JetBrains Mono, monospace" font-size="10">Leases &amp; Cheques</text>

        <rect x="362" y="130" width="132" height="58" stroke="#FFFFFF" stroke-width="1.5" />
        <text x="428" y="156" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="12" font-weight="700">Operations</text>
        <text x="428" y="174" text-anchor="middle" fill="#A1A1AA" font-family="JetBrains Mono, monospace" font-size="10">Accounts &amp; Maint.</text>

        <rect x="26" y="220" width="468" height="52" stroke="#71717A" stroke-width="1.5" stroke-dasharray="5 4" />
        <text x="260" y="244" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="12" font-weight="700">AI-Ops Copilot &amp; Intelligent Reporting</text>
        <text x="260" y="261" text-anchor="middle" fill="#A1A1AA" font-family="JetBrains Mono, monospace" font-size="10">RBAC-scoped tools · PDF insights · Human-confirmed proposals</text>
      </svg>
    );
  }

  if (diagramKey === "rag") {
    return (
      <svg viewBox="0 0 520 300" width="520" height="300" fill="none" aria-hidden="true">
        <rect x="20" y="34" width="138" height="54" stroke="#FFFFFF" stroke-width="1.6" />
        <text x="89" y="58" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="12" font-weight="700">Hybrid Retrieval</text>
        <text x="89" y="75" text-anchor="middle" fill="#A1A1AA" font-family="JetBrains Mono, monospace" font-size="10">pgvector + keyword</text>

        <path d="M158 61h30" stroke="#D4D4D8" stroke-width="1.6" />
        <rect x="188" y="34" width="144" height="54" stroke="#FFFFFF" stroke-width="1.8" fill="#27272A" />
        <text x="260" y="58" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="12" font-weight="700">Grounded Reasoning</text>
        <text x="260" y="75" text-anchor="middle" fill="#D4D4D8" font-family="JetBrains Mono, monospace" font-size="10">Tenant-scoped docs</text>

        <path d="M332 61h30" stroke="#D4D4D8" stroke-width="1.6" />
        <rect x="362" y="34" width="138" height="54" stroke="#FFFFFF" stroke-width="1.6" />
        <text x="431" y="58" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="12" font-weight="700">Policy Gate</text>
        <text x="431" y="75" text-anchor="middle" fill="#A1A1AA" font-family="JetBrains Mono, monospace" font-size="10">Schema + Approval</text>

        <path d="M431 88v24H127v24M431 112H382v24" stroke="#A1A1AA" stroke-width="1.6" />

        <rect x="20" y="136" width="215" height="60" stroke="#71717A" stroke-width="1.5" />
        <text x="127" y="162" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="12" font-weight="700">Read-Only Q&amp;A Path</text>
        <text x="127" y="180" text-anchor="middle" fill="#A1A1AA" font-family="JetBrains Mono, monospace" font-size="10">Cited sources · No side effects</text>

        <rect x="265" y="136" width="235" height="60" stroke="#FFFFFF" stroke-width="1.8" fill="#18181B" />
        <text x="382" y="162" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="12" font-weight="700">n8n Workflow Execution</text>
        <text x="382" y="180" text-anchor="middle" fill="#D4D4D8" font-family="JetBrains Mono, monospace" font-size="10">Authorized APIs · Audit trail</text>

        <rect x="20" y="224" width="480" height="44" stroke="#3F3F46" stroke-width="1.4" />
        <text x="260" y="250" text-anchor="middle" fill="#D4D4D8" font-family="JetBrains Mono, monospace" font-size="11">Node.js Authority · PostgreSQL + pgvector · Redis · n8n</text>
      </svg>
    );
  }

  if (diagramKey === "airport") {
    return (
      <svg viewBox="0 0 520 300" width="520" height="300" fill="none" aria-hidden="true">
        <rect x="24" y="28" width="216" height="54" stroke="#FFFFFF" stroke-width="1.8" />
        <text x="132" y="52" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="12" font-weight="700">Next.js Storefront</text>
        <text x="132" y="70" text-anchor="middle" fill="#A1A1AA" font-family="JetBrains Mono, monospace" font-size="10">Retail Pickup + Services</text>

        <rect x="280" y="28" width="216" height="54" stroke="#FFFFFF" stroke-width="1.8" />
        <text x="388" y="52" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="12" font-weight="700">Angular Ops Portal</text>
        <text x="388" y="70" text-anchor="middle" fill="#A1A1AA" font-family="JetBrains Mono, monospace" font-size="10">Vendors · Fleet · Admin</text>

        <path d="M132 82v20H260v20M388 82v20H260" stroke="#A1A1AA" stroke-width="1.6" />

        <rect x="85" y="122" width="350" height="56" stroke="#FFFFFF" stroke-width="2" fill="#27272A" />
        <text x="260" y="147" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="13" font-weight="700">WordPress + WooCommerce Modular Core</text>
        <text x="260" y="165" text-anchor="middle" fill="#D4D4D8" font-family="JetBrains Mono, monospace" font-size="10">Centralised Checkout · REST APIs · MySQL/MariaDB</text>

        <path d="M260 178v18H96v18M260 196v18M260 196H424v18" stroke="#71717A" stroke-width="1.5" />

        <rect x="24" y="214" width="144" height="54" stroke="#71717A" stroke-width="1.5" />
        <text x="96" y="245" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="11" font-weight="700">Retail Pickup</text>

        <rect x="188" y="214" width="144" height="54" stroke="#71717A" stroke-width="1.5" />
        <text x="260" y="245" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="11" font-weight="700">Lounges &amp; Slots</text>

        <rect x="352" y="214" width="144" height="54" stroke="#71717A" stroke-width="1.5" />
        <text x="424" y="245" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="11" font-weight="700">Shuttle &amp; Limo</text>
      </svg>
    );
  }

  if (diagramKey === "retail") {
    return (
      <svg viewBox="0 0 520 300" width="520" height="300" fill="none" aria-hidden="true">
        <rect x="20" y="42" width="110" height="56" stroke="#FFFFFF" stroke-width="1.6" />
        <text x="75" y="74" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="12" font-weight="700">SAP ERP</text>

        <rect x="20" y="130" width="110" height="56" stroke="#FFFFFF" stroke-width="1.6" />
        <text x="75" y="162" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="12" font-weight="700">PIM Master</text>

        <path d="M130 70h42v44h20M130 158h42v-44h20" stroke="#D4D4D8" stroke-width="1.6" />

        <rect x="192" y="64" width="136" height="100" stroke="#FFFFFF" stroke-width="2" fill="#27272A" />
        <text x="260" y="96" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="12" font-weight="700">Event Fabric</text>
        <text x="260" y="116" text-anchor="middle" fill="#D4D4D8" font-family="JetBrains Mono, monospace" font-size="10">Event Hubs · Kafka</text>
        <text x="260" y="134" text-anchor="middle" fill="#D4D4D8" font-family="JetBrains Mono, monospace" font-size="10">RabbitMQ · Azure Fx</text>
        <text x="260" y="152" text-anchor="middle" fill="#A1A1AA" font-family="JetBrains Mono, monospace" font-size="10">Node.js · Cosmos DB</text>

        <path d="M328 114h32V70h26M328 114h32v44h26" stroke="#D4D4D8" stroke-width="1.6" />

        <rect x="386" y="42" width="114" height="56" stroke="#FFFFFF" stroke-width="1.6" />
        <text x="443" y="74" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="12" font-weight="700">Shopify / Kibo</text>

        <rect x="386" y="130" width="114" height="56" stroke="#FFFFFF" stroke-width="1.6" />
        <text x="443" y="162" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="12" font-weight="700">OMS / Fulfil</text>

        <rect x="20" y="220" width="480" height="46" stroke="#3F3F46" stroke-width="1.4" />
        <text x="260" y="248" text-anchor="middle" fill="#D4D4D8" font-family="JetBrains Mono, monospace" font-size="11">Catalogue · Pricing · Inventory · Post-Sales Order Routing</text>
      </svg>
    );
  }

  if (diagramKey === "assistant") {
    return (
      <svg viewBox="0 0 520 300" width="520" height="300" fill="none" aria-hidden="true">
        <rect x="24" y="34" width="212" height="72" stroke="#FFFFFF" stroke-width="1.6" />
        <text x="130" y="64" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="12" font-weight="700">Conversation State</text>
        <text x="130" y="84" text-anchor="middle" fill="#A1A1AA" font-family="JetBrains Mono, monospace" font-size="10">Intake · Clarifications · Drafts</text>

        <rect x="284" y="34" width="212" height="72" stroke="#FFFFFF" stroke-width="2" fill="#27272A" />
        <text x="390" y="64" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="12" font-weight="700">Transaction State</text>
        <text x="390" y="84" text-anchor="middle" fill="#D4D4D8" font-family="JetBrains Mono, monospace" font-size="10">Idempotency · Approvals · IDs</text>

        <path d="M236 70h48" stroke="#FFFFFF" stroke-width="1.6" stroke-dasharray="4 3" />

        <path d="M390 106v16H260v16" stroke="#D4D4D8" stroke-width="1.6" />
        <rect x="80" y="138" width="360" height="54" stroke="#FFFFFF" stroke-width="1.6" />
        <text x="260" y="162" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="12" font-weight="700">Explicit Confirmation + Duplicate Guard</text>
        <text x="260" y="180" text-anchor="middle" fill="#A1A1AA" font-family="JetBrains Mono, monospace" font-size="10">Verify external CRM state before any retry</text>

        <path d="M260 192v28" stroke="#D4D4D8" stroke-width="1.6" />
        <rect x="80" y="220" width="360" height="48" stroke="#71717A" stroke-width="1.5" fill="#18181B" />
        <text x="260" y="249" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="12" font-weight="700">CRM Leads · Quotations · Applications · Renewals</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 520 300" width="520" height="300" fill="none" aria-hidden="true">
      <rect x="24" y="36" width="144" height="58" stroke="#FFFFFF" stroke-width="1.6" />
      <text x="96" y="62" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="12" font-weight="700">Zoho Recruit</text>
      <text x="96" y="80" text-anchor="middle" fill="#A1A1AA" font-family="JetBrains Mono, monospace" font-size="10">Delta changes only</text>

      <path d="M168 65h24" stroke="#D4D4D8" stroke-width="1.6" />
      <rect x="192" y="36" width="136" height="58" stroke="#FFFFFF" stroke-width="1.8" fill="#27272A" />
      <text x="260" y="62" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="12" font-weight="700">Power Automate</text>
      <text x="260" y="80" text-anchor="middle" fill="#D4D4D8" font-family="JetBrains Mono, monospace" font-size="10">Sync &amp; Approvals</text>

      <path d="M328 65h24" stroke="#D4D4D8" stroke-width="1.6" />
      <rect x="352" y="36" width="144" height="58" stroke="#FFFFFF" stroke-width="1.6" />
      <text x="424" y="62" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="12" font-weight="700">SharePoint Lists</text>
      <text x="424" y="80" text-anchor="middle" fill="#A1A1AA" font-family="JetBrains Mono, monospace" font-size="10">Published cache</text>

      <path d="M424 94v44H260v14" stroke="#A1A1AA" stroke-width="1.6" />

      <rect x="64" y="152" width="392" height="60" stroke="#FFFFFF" stroke-width="1.8" fill="#18181B" />
      <text x="260" y="178" text-anchor="middle" fill="#FFFFFF" font-family="Sora, sans-serif" font-size="13" font-weight="700">SPFx Enterprise Intranet &amp; Microsoft Graph</text>
      <text x="260" y="197" text-anchor="middle" fill="#D4D4D8" font-family="JetBrains Mono, monospace" font-size="10">Permission-aware documents · Job alerts · Employee UX</text>

      <rect x="64" y="232" width="392" height="38" stroke="#3F3F46" stroke-width="1.3" stroke-dasharray="4 4" />
      <text x="260" y="255" text-anchor="middle" fill="#A1A1AA" font-family="JetBrains Mono, monospace" font-size="10">Planned: My Space discovery &amp; self-service referrals</text>
    </svg>
  );
}
