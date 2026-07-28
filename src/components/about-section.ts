import { LitElement, html, css } from "lit";
import { customElement } from "lit/decorators.js";

@customElement("about-section")
export class AboutSection extends LitElement {
  static styles = css`
    :host {
      display: block;
    }

    section {
      max-width: 800px;
      margin: 0 auto;
      padding: 4rem 1.5rem;
    }

    .label {
      font-family: var(--font-mono);
      font-size: 0.8125rem;
      color: var(--color-muted);
      margin-bottom: 1.5rem;
    }

    .role {
      font-family: var(--font-display);
      font-size: 1.5rem;
      font-weight: 600;
      color: var(--color-bone);
      margin-bottom: 1rem;
    }

    .experience {
      margin-bottom: 2rem;
    }

    .exp-header {
      font-family: var(--font-body);
      font-size: 1.1rem;
      font-weight: 600;
      color: var(--color-bone);
      margin-bottom: 0.25rem;
    }

    .exp-meta {
      font-family: var(--font-mono);
      font-size: 0.8rem;
      color: var(--color-purple-secondary);
      margin-bottom: 0.75rem;
    }

    p {
      font-family: var(--font-body);
      font-size: 1rem;
      line-height: 1.7;
      color: var(--color-bone);
      margin-bottom: 1rem;
    }

    ul {
      font-family: var(--font-body);
      font-size: 1rem;
      line-height: 1.7;
      color: var(--color-bone);
      padding-left: 1.5rem;
      margin-bottom: 1.5rem;
    }

    li {
      margin-bottom: 0.25rem;
    }
  `;

  render() {
    return html`
      <section>
        <div class="label">// sobre</div>
        <div class="role">Software Engineer & Automation Engineer</div>

        <div class="experience">
          <div class="exp-header">ParlorHarpia · Meio período</div>
          <div class="exp-meta">nov/2025 - jan/2026 · 3 meses · Remoto</div>
          <p>
            Responsável pelo desenvolvimento e implementação de soluções de
            automação aplicadas ao WhatsApp, integrando modelos de Inteligência
            Artificial para otimizar comunicação, atendimento e processos
            operacionais. Atuação direta no design, construção e manutenção de
            fluxos automatizados, garantindo alta disponibilidade, escalabilidade
            e eficiência nas interações entre usuários e sistemas internos.
          </p>
        </div>

        <div class="experience">
          <div class="exp-header">Moontain.tech · Autônomo</div>
          <div class="exp-meta">jul/2025 - dez/2025 · 6 meses · Remoto</div>
          <p>ToolSeller — plataforma de automação comercial:</p>
          <ul>
            <li>Construção de fluxo inteligente com agentes autônomos (IA conversacional)</li>
            <li>Integrações com APIs e sistemas de mensageria</li>
            <li>Painel de observabilidade e acompanhamento de leads em tempo real</li>
            <li>Técnicas de prompt engineering e personalização de respostas</li>
            <li>Pipelines de dados e validações automatizadas</li>
          </ul>
        </div>
      </section>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "about-section": AboutSection;
  }
}
