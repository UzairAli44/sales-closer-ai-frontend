import { Component } from '@angular/core';
import { ChatWidgetComponent } from './chat/chat-widget.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ChatWidgetComponent],
  template: `
    <!-- Ambient background blobs -->
    <div class="ambient-bg">
      <div class="blob blob-1"></div>
      <div class="blob blob-2"></div>
      <div class="blob blob-3"></div>
    </div>

    <!-- Navbar -->
    <nav class="navbar">
      <div class="nav-container">
        <a class="nav-brand" href="#">
          <span class="brand-icon">⚡</span>
          <span class="brand-text">Sales<span class="brand-highlight">Closer</span></span>
        </a>
        <div class="nav-links">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
          <a href="#demo">Demo</a>
          <a href="#tech">Tech Stack</a>
        </div>
      </div>
    </nav>

    <!-- Hero -->
    <section class="hero">
      <div class="hero-content">
        <div class="hero-badge">AI-Powered Lead Qualification</div>
        <h1 class="hero-title">
          Qualify Leads with
          <span class="gradient-text">Intelligent Conversations</span>
        </h1>
        <p class="hero-subtitle">
          Replace static contact forms with an AI chatbot that engages visitors,
          collects key information, evaluates intent, and books meetings — automatically.
        </p>
        <div class="hero-actions">
          <a href="#demo" class="btn-primary">Try Live Demo</a>
          <a href="#how-it-works" class="btn-secondary">Learn More</a>
        </div>
        <div class="hero-stats">
          <div class="stat">
            <span class="stat-value">4</span>
            <span class="stat-label">Data Points Collected</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat">
            <span class="stat-value">AI</span>
            <span class="stat-label">Function Calling</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat">
            <span class="stat-value">Auto</span>
            <span class="stat-label">Calendly Booking</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section class="features" id="features">
      <div class="section-container">
        <div class="section-header">
          <span class="section-tag">Features</span>
          <h2 class="section-title">Everything You Need to Close Leads</h2>
          <p class="section-subtitle">Built with modern AI capabilities for seamless lead qualification</p>
        </div>
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">💬</div>
            <h3>Natural Conversations</h3>
            <p>The AI chatbot asks for name, company, budget, and timeline in a natural, conversational way — no boring forms.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">🧠</div>
            <h3>AI Function Calling</h3>
            <p>Uses Gemini API function calling to evaluate leads in real-time based on budget signals and timeline commitment.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">📅</div>
            <h3>Calendly Integration</h3>
            <p>Hot leads are instantly offered a Calendly embed to book a meeting — zero friction from interest to action.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">🔥</div>
            <h3>Hot Lead Detection</h3>
            <p>Intelligent scoring evaluates budget readiness and timeline urgency to identify high-intent prospects automatically.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">⚡</div>
            <h3>Real-Time Processing</h3>
            <p>Express.js backend handles chat requests instantly with streaming-ready architecture for fast responses.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">🛡️</div>
            <h3>Graceful Fallback</h3>
            <p>Non-qualified leads get a polite follow-up message instead of a dead end — every visitor gets a great experience.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- How it Works -->
    <section class="how-it-works" id="how-it-works">
      <div class="section-container">
        <div class="section-header">
          <span class="section-tag">How It Works</span>
          <h2 class="section-title">From Visitor to Booked Meeting</h2>
          <p class="section-subtitle">A streamlined 4-step qualification flow powered by AI</p>
        </div>
        <div class="steps">
          <div class="step">
            <div class="step-number">01</div>
            <div class="step-content">
              <h3>Visitor Starts Chatting</h3>
              <p>The chat widget greets visitors and begins a friendly conversation to understand their needs.</p>
            </div>
          </div>
          <div class="step-connector"></div>
          <div class="step">
            <div class="step-number">02</div>
            <div class="step-content">
              <h3>AI Collects Key Data</h3>
              <p>The bot naturally asks for Name, Company, Budget, and Timeline — one at a time, keeping it conversational.</p>
            </div>
          </div>
          <div class="step-connector"></div>
          <div class="step">
            <div class="step-number">03</div>
            <div class="step-content">
              <h3>Lead Gets Evaluated</h3>
              <p>Once all data is collected, the AI calls <code>evaluateLead()</code> to score budget and timeline signals.</p>
            </div>
          </div>
          <div class="step-connector"></div>
          <div class="step">
            <div class="step-number">04</div>
            <div class="step-content">
              <h3>Meeting Gets Booked</h3>
              <p>Hot leads see a Calendly embed instantly. Cold leads receive a polite follow-up promise.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Demo -->
    <section class="demo-section" id="demo">
      <div class="section-container">
        <div class="section-header">
          <span class="section-tag">Live Demo</span>
          <h2 class="section-title">Try It Yourself</h2>
          <p class="section-subtitle">Chat with the AI bot below — it will qualify you as a lead in real time</p>
        </div>
        <div class="demo-wrapper">
          <app-chat-widget />
        </div>
        <p class="demo-hint">
          Tip: Tell the bot your name, company, a budget like "$10k", and a timeline like "next month" to see the full qualification flow.
        </p>
      </div>
    </section>

    <!-- Tech Stack -->
    <section class="tech-stack" id="tech">
      <div class="section-container">
        <div class="section-header">
          <span class="section-tag">Tech Stack</span>
          <h2 class="section-title">Built With Modern Tools</h2>
        </div>
        <div class="tech-grid">
          <div class="tech-card">
            <div class="tech-name">Angular 17+</div>
            <div class="tech-desc">Frontend framework with signals</div>
          </div>
          <div class="tech-card">
            <div class="tech-name">Node.js + Express</div>
            <div class="tech-desc">Backend API server</div>
          </div>
          <div class="tech-card">
            <div class="tech-name">Gemini API</div>
            <div class="tech-desc">AI with function calling</div>
          </div>
          <div class="tech-card">
            <div class="tech-name">Bootstrap 5</div>
            <div class="tech-desc">Responsive UI components</div>
          </div>
          <div class="tech-card">
            <div class="tech-name">Calendly</div>
            <div class="tech-desc">Meeting scheduling embed</div>
          </div>
          <div class="tech-card">
            <div class="tech-name">TypeScript</div>
            <div class="tech-desc">Type-safe development</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="footer-content">
        <span class="footer-brand">⚡ Sales<span class="brand-highlight">Closer</span></span>
        <span class="footer-text">AI Lead Qualification Agent — Portfolio Project</span>
      </div>
    </footer>
  `,
  styles: [`
    /* ===== Ambient Background ===== */
    .ambient-bg {
      position: fixed;
      inset: 0;
      z-index: -1;
      overflow: hidden;
      pointer-events: none;
    }

    .blob {
      position: absolute;
      border-radius: 50%;
      filter: blur(100px);
      opacity: 0.4;
    }

    .blob-1 {
      width: 500px;
      height: 500px;
      background: var(--accent);
      top: -150px;
      right: -100px;
      opacity: 0.15;
    }

    .blob-2 {
      width: 400px;
      height: 400px;
      background: #a29bfe;
      bottom: 30%;
      left: -100px;
      opacity: 0.1;
    }

    .blob-3 {
      width: 300px;
      height: 300px;
      background: var(--success);
      bottom: -50px;
      right: 20%;
      opacity: 0.08;
    }

    /* ===== Navbar ===== */
    .navbar {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 100;
      padding: 16px 0;
      background: rgba(10, 10, 15, 0.8);
      backdrop-filter: blur(20px);
      border-bottom: 1px solid var(--border-color);
    }

    .nav-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .nav-brand {
      display: flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
      color: var(--text-primary);
      font-weight: 700;
      font-size: 1.25rem;
    }

    .brand-icon {
      font-size: 1.5rem;
    }

    .brand-highlight {
      color: var(--accent-light);
    }

    .nav-links {
      display: flex;
      gap: 32px;
    }

    .nav-links a {
      color: var(--text-secondary);
      text-decoration: none;
      font-size: 0.9rem;
      font-weight: 500;
      transition: color 0.2s;
    }

    .nav-links a:hover {
      color: var(--text-primary);
    }

    /* ===== Hero ===== */
    .hero {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 120px 24px 80px;
      text-align: center;
    }

    .hero-content {
      max-width: 800px;
      animation: fadeInUp 0.8s ease-out;
    }

    .hero-badge {
      display: inline-block;
      padding: 6px 16px;
      background: rgba(108, 92, 231, 0.15);
      border: 1px solid var(--border-accent);
      border-radius: 100px;
      color: var(--accent-light);
      font-size: 0.85rem;
      font-weight: 500;
      margin-bottom: 24px;
      letter-spacing: 0.5px;
    }

    .hero-title {
      font-size: clamp(2.5rem, 6vw, 4rem);
      font-weight: 800;
      line-height: 1.1;
      margin: 0 0 24px;
      color: var(--text-primary);
    }

    .gradient-text {
      background: var(--accent-gradient);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .hero-subtitle {
      font-size: 1.15rem;
      color: var(--text-secondary);
      line-height: 1.7;
      margin: 0 0 40px;
      max-width: 600px;
      margin-left: auto;
      margin-right: auto;
    }

    .hero-actions {
      display: flex;
      gap: 16px;
      justify-content: center;
      flex-wrap: wrap;
      margin-bottom: 60px;
    }

    .btn-primary {
      display: inline-flex;
      align-items: center;
      padding: 14px 32px;
      background: var(--accent-gradient);
      color: white;
      border: none;
      border-radius: var(--radius-md);
      font-size: 1rem;
      font-weight: 600;
      text-decoration: none;
      cursor: pointer;
      transition: transform 0.2s, box-shadow 0.2s;
      box-shadow: var(--shadow-glow);
    }

    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 0 50px var(--accent-glow);
    }

    .btn-secondary {
      display: inline-flex;
      align-items: center;
      padding: 14px 32px;
      background: transparent;
      color: var(--text-secondary);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-md);
      font-size: 1rem;
      font-weight: 500;
      text-decoration: none;
      cursor: pointer;
      transition: all 0.2s;
    }

    .btn-secondary:hover {
      border-color: var(--text-muted);
      color: var(--text-primary);
      background: rgba(255, 255, 255, 0.03);
    }

    .hero-stats {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 32px;
      flex-wrap: wrap;
    }

    .stat {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
    }

    .stat-value {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--accent-light);
      font-family: var(--font-mono);
    }

    .stat-label {
      font-size: 0.8rem;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .stat-divider {
      width: 1px;
      height: 40px;
      background: var(--border-color);
    }

    /* ===== Sections ===== */
    .section-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 24px;
    }

    .section-header {
      text-align: center;
      margin-bottom: 64px;
    }

    .section-tag {
      display: inline-block;
      padding: 4px 14px;
      background: rgba(108, 92, 231, 0.1);
      border: 1px solid var(--border-accent);
      border-radius: 100px;
      color: var(--accent-light);
      font-size: 0.8rem;
      font-weight: 500;
      letter-spacing: 1px;
      text-transform: uppercase;
      margin-bottom: 16px;
    }

    .section-title {
      font-size: clamp(1.8rem, 4vw, 2.5rem);
      font-weight: 700;
      margin: 0 0 12px;
      color: var(--text-primary);
    }

    .section-subtitle {
      font-size: 1.05rem;
      color: var(--text-secondary);
      margin: 0;
    }

    /* ===== Features ===== */
    .features {
      padding: 100px 0;
    }

    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 24px;
    }

    .feature-card {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-lg);
      padding: 32px;
      transition: all 0.3s ease;
    }

    .feature-card:hover {
      border-color: var(--border-accent);
      background: var(--bg-card-hover);
      transform: translateY(-4px);
      box-shadow: var(--shadow-md);
    }

    .feature-icon {
      font-size: 2rem;
      margin-bottom: 16px;
    }

    .feature-card h3 {
      font-size: 1.15rem;
      font-weight: 600;
      margin: 0 0 10px;
      color: var(--text-primary);
    }

    .feature-card p {
      font-size: 0.92rem;
      color: var(--text-secondary);
      margin: 0;
      line-height: 1.6;
    }

    /* ===== How it Works ===== */
    .how-it-works {
      padding: 100px 0;
    }

    .steps {
      max-width: 650px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      align-items: stretch;
    }

    .step {
      display: flex;
      gap: 24px;
      align-items: flex-start;
      padding: 28px;
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-lg);
      transition: all 0.3s ease;
    }

    .step:hover {
      border-color: var(--border-accent);
      background: var(--bg-card-hover);
    }

    .step-number {
      font-size: 2rem;
      font-weight: 800;
      color: var(--accent);
      font-family: var(--font-mono);
      line-height: 1;
      min-width: 50px;
      opacity: 0.6;
    }

    .step-content h3 {
      font-size: 1.1rem;
      font-weight: 600;
      margin: 0 0 8px;
      color: var(--text-primary);
    }

    .step-content p {
      font-size: 0.9rem;
      color: var(--text-secondary);
      margin: 0;
      line-height: 1.6;
    }

    .step-content code {
      background: rgba(108, 92, 231, 0.15);
      color: var(--accent-light);
      padding: 2px 8px;
      border-radius: 4px;
      font-family: var(--font-mono);
      font-size: 0.85rem;
    }

    .step-connector {
      width: 2px;
      height: 32px;
      background: var(--border-color);
      margin: 0 auto;
    }

    /* ===== Demo ===== */
    .demo-section {
      padding: 100px 0 60px;
    }

    .demo-wrapper {
      max-width: 520px;
      margin: 0 auto;
    }

    .demo-hint {
      text-align: center;
      color: var(--text-muted);
      font-size: 0.85rem;
      margin-top: 24px;
      font-style: italic;
    }

    /* ===== Tech Stack ===== */
    .tech-stack {
      padding: 80px 0 100px;
    }

    .tech-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 16px;
      max-width: 800px;
      margin: 0 auto;
    }

    .tech-card {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-md);
      padding: 20px;
      text-align: center;
      transition: all 0.3s ease;
    }

    .tech-card:hover {
      border-color: var(--border-accent);
      transform: translateY(-2px);
    }

    .tech-name {
      font-size: 0.95rem;
      font-weight: 600;
      color: var(--text-primary);
      margin-bottom: 4px;
    }

    .tech-desc {
      font-size: 0.8rem;
      color: var(--text-muted);
    }

    /* ===== Footer ===== */
    .footer {
      padding: 32px 24px;
      border-top: 1px solid var(--border-color);
      text-align: center;
    }

    .footer-content {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 16px;
      flex-wrap: wrap;
    }

    .footer-brand {
      font-weight: 700;
      font-size: 1rem;
    }

    .footer-text {
      color: var(--text-muted);
      font-size: 0.85rem;
    }

    /* ===== Responsive ===== */
    @media (max-width: 768px) {
      .nav-links {
        display: none;
      }

      .hero {
        padding: 100px 20px 60px;
      }

      .hero-stats {
        gap: 20px;
      }

      .stat-divider {
        display: none;
      }

      .features-grid {
        grid-template-columns: 1fr;
      }

      .step {
        flex-direction: column;
        gap: 12px;
      }

      .tech-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
  `],
})
export class AppComponent {}
