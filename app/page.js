import Nav from '@/components/Nav';
import ScrollReveal from '@/components/ScrollReveal';
import {
  Logo,
  LogoMark,
  DiscordIcon,
  ArrowRightIcon,
  CheckIcon,
  BoltIcon,
  HudIcon,
  CrosshairIcon,
  GaugeIcon,
  RefreshIcon,
  KeyIcon,
  ChatIcon,
  SparkIcon,
  ShieldIcon,
} from '@/components/Icons';
import { SITE } from '@/lib/site';

const FEATURES = [
  {
    icon: <HudIcon />,
    title: 'HUD personalizável',
    text: 'Ajuste posições, escala e cores dos elementos na tela e deixe a interface com a sua cara.',
  },
  {
    icon: <CrosshairIcon />,
    title: 'Foco total em PvP',
    text: 'Recursos pensados para dar mais leitura de jogo em duelos, partidas competitivas e 1v1.',
  },
  {
    icon: <GaugeIcon />,
    title: 'Performance otimizada',
    text: 'Design leve para manter a fluidez do jogo mesmo nos momentos mais intensos da partida.',
  },
  {
    icon: <RefreshIcon />,
    title: 'Atualizações incluídas',
    text: 'Updates contínuos durante a vigência do seu plano, sem custo adicional.',
  },
  {
    icon: <KeyIcon />,
    title: 'Ativação simples',
    text: 'Receba sua key no Discord e ative em poucos cliques pelo launcher do Aryes.',
  },
  {
    icon: <ChatIcon />,
    title: 'Suporte dedicado',
    text: 'Equipe presente no Discord para ajudar com ativação, dúvidas e renovações.',
  },
];

const STEPS = [
  {
    n: '01',
    title: 'Entre no Discord',
    text: 'Acesse o servidor oficial do Aryes. É por lá que ficam o atendimento, a entrega das licenças e o suporte.',
  },
  {
    n: '02',
    title: 'Adquira seu plano',
    text: 'Escolha o Plano Mensal e finalize o pagamento com segurança. Seu pedido fica registrado na hora.',
  },
  {
    n: '03',
    title: 'Ative e jogue',
    text: 'Sua key chega automaticamente no privado do Discord. Ative no launcher, receba o cargo de cliente e comece a usar.',
  },
];

const PLAN_FEATURES = [
  'Acesso ao Aryes Client por 30 dias',
  'Todos os recursos e updates do período',
  'Licença vinculada à sua conta do Discord',
  'Entrega automática via mensagem privada',
  'Suporte direto no servidor do Discord',
  'Renovação simples para mais 30 dias',
];

const SIDE_PERKS = [
  {
    icon: <BoltIcon />,
    title: 'Entrega automática',
    text: 'Após a confirmação do pagamento, a key chega no seu privado do Discord.',
  },
  {
    icon: <KeyIcon />,
    title: 'Licença vinculada',
    text: 'Seu acesso fica atrelado à sua conta do Discord e ao seu HWID.',
  },
  {
    icon: <RefreshIcon />,
    title: 'Renovação descomplicada',
    text: 'Estenda o acesso por mais 30 dias sempre que precisar.',
  },
  {
    icon: <ChatIcon />,
    title: 'Suporte por ticket',
    text: 'Abra um ticket no Discord e converse direto com a equipe.',
  },
];

const FAQS = [
  {
    q: 'O que é o Aryes Client?',
    a: 'É um client para Minecraft Java focado em PvP, com HUD personalizável, recursos de combate e desempenho otimizado para melhorar sua experiência nas partidas.',
  },
  {
    q: 'Preciso de qual versão do Minecraft?',
    a: 'Minecraft Java Edition para PC. A compatibilidade é revisada e atualizada periodicamente — se tiver dúvida sobre a versão atual, fale com a equipe no Discord.',
  },
  {
    q: 'Como recebo minha licença?',
    a: 'Assim que o pagamento é confirmado, o bot do Aryes envia sua key automaticamente no seu privado do Discord e libera o cargo de cliente no servidor.',
  },
  {
    q: 'Como funciona a ativação?',
    a: 'Abra o launcher do Aryes, insira a key que você recebeu e confirme. A licença é vinculada à sua conta e ao HWID da máquina.',
  },
  {
    q: 'Posso renovar o meu plano?',
    a: 'Sim. A renovação adiciona mais 30 dias ao seu acesso e você continua com a mesma key, mantendo todo o histórico.',
  },
  {
    q: 'Como falo com o suporte?',
    a: 'Entre no nosso Discord e abra um ticket na categoria de atendimento. A equipe responde por lá, com histórico e transcrição do atendimento.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Product',
      name: 'Aryes Client — Plano Mensal',
      description: SITE.description,
      brand: { '@type': 'Brand', name: 'Aryes' },
      offers: {
        '@type': 'Offer',
        price: '97.00',
        priceCurrency: 'BRL',
        availability: 'https://schema.org/InStock',
        url: SITE.url,
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

function HudMock() {
  return (
    <div className="hud-wrap" aria-hidden="true">
      <div className="hud-window">
        <div className="hud-titlebar">
          <div className="hud-dots">
            <span />
            <span />
            <span />
          </div>
          <div className="hud-title">
            Aryes Client <span>· Minecraft Java</span>
          </div>
          <div className="hud-status">
            <span className="pulse-dot" /> Em partida
          </div>
        </div>

        <div className="game">
          <div className="moon" />
          <div className="ridge r1" />
          <div className="ridge r2" />
          <div className="ground" />
          <div className="crosshair" />

          <div className="hud-panel hud-stats">
            <div className="stat">
              <span>FPS</span>
              <b>240</b>
            </div>
            <div className="stat">
              <span>Ping</span>
              <b>18 ms</b>
            </div>
            <div className="coords">XYZ -128 / 64 / 312</div>
          </div>

          <div className="hud-panel hud-target">
            <div className="t-head">
              <span className="t-avatar" />
              <div>
                <b>Enemy</b>
                <small>Distância 3.2 m</small>
              </div>
            </div>
            <div className="t-bar">
              <i style={{ width: '68%' }} />
            </div>
            <div className="t-meta">
              <span>HP 14.0</span>
              <span>ARM 6.5</span>
            </div>
          </div>

          <div className="hud-panel hud-keys">
            <div className="keys-grid">
              <span className="k k-w active">W</span>
              <span className="k k-a">A</span>
              <span className="k k-s">S</span>
              <span className="k k-d active">D</span>
              <span className="k k-lmb">LMB</span>
              <span className="k k-rmb">RMB</span>
            </div>
          </div>

          <div className="hud-panel hud-mods">
            <div className="mod">
              <i className="d v" /> HUD
            </div>
            <div className="mod">
              <i className="d c" /> Keystrokes
            </div>
            <div className="mod">
              <i className="d m" /> Target HUD
            </div>
            <div className="mod">
              <i className="d v" /> CPS
            </div>
          </div>

          <div className="hotbar">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <span key={i} className={`slot ${i === 0 ? 'active' : ''}`}>
                <i className={`hb-item hb-${i}`} />
              </span>
            ))}
          </div>

          <div className="vignette" />
        </div>

        <div className="hud-footer">
          <div className="hud-foot-item">
            <span className="dot-green" /> Licença ativa
          </div>
          <div className="hud-foot-item">
            Key <code>ARY-••••-••••-••••</code>
          </div>
          <div className="hud-foot-item hud-foot-extra">30 dias de acesso</div>
        </div>
      </div>

      <div className="float-card fc-1">
        <span className="fc-icon violet">
          <BoltIcon size={18} />
        </span>
        <div>
          <b>Performance otimizada</b>
          <small>Mais fluidez no jogo</small>
        </div>
      </div>
      <div className="float-card fc-2">
        <span className="fc-icon cyan">
          <KeyIcon size={18} />
        </span>
        <div>
          <b>Entrega automática</b>
          <small>Key no seu privado</small>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Nav />

      <main>
        {/* HERO */}
        <section className="hero" id="inicio">
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                Minecraft Java Edition · PvP Client
              </span>
              <h1>
                Transforme seu <span className="grad">PvP</span> em <span className="grad">vitória.</span>
              </h1>
              <p className="lead">
                HUD personalizável, recursos focados em combate e desempenho de sobra para partidas
                acirradas — tudo em um client leve, ativado com uma key e com suporte direto no
                Discord.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary btn-lg" href="#planos">
                  Garantir meu acesso <ArrowRightIcon />
                </a>
                <a className="btn btn-ghost btn-lg" href={SITE.discord} target="_blank" rel="noreferrer">
                  <DiscordIcon /> Entrar no Discord
                </a>
              </div>
              <ul className="hero-checks">
                <li>
                  <CheckIcon /> Entrega automática
                </li>
                <li>
                  <CheckIcon /> Licença por 30 dias
                </li>
                <li>
                  <CheckIcon /> Updates inclusos
                </li>
              </ul>
            </div>

            <div className="hero-visual">
              <HudMock />
            </div>
          </div>
        </section>

        {/* STRIP */}
        <section className="strip" aria-label="Destaques do plano">
          <div className="container strip-inner">
            <div className="strip-item">
              <b>30 dias</b>
              <span>de acesso por plano</span>
            </div>
            <div className="strip-item">
              <b>R$ {SITE.price}/mês</b>
              <span>investimento mensal</span>
            </div>
            <div className="strip-item">
              <b>Automático</b>
              <span>entrega da licença</span>
            </div>
            <div className="strip-item">
              <b>Updates</b>
              <span>incluídos no período</span>
            </div>
          </div>
        </section>

        {/* RECURSOS */}
        <section className="section" id="recursos">
          <div className="container">
            <div className="section-head" data-reveal>
              <span className="kicker">Recursos</span>
              <h2>Feito para quem quer evoluir no PvP</h2>
              <p className="section-sub">
                Cada detalhe do Aryes Client foi pensado para deixar sua interface mais limpa e sua
                tomada de decisão mais rápida durante o combate.
              </p>
            </div>

            <div className="features-grid">
              {FEATURES.map((f, i) => (
                <div key={f.title} className="feature-cell" data-reveal style={{ '--d': `${i * 70}ms` }}>
                  <article className="feature-card">
                    <span className="feature-icon">{f.icon}</span>
                    <h3>{f.title}</h3>
                    <p>{f.text}</p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* COMO FUNCIONA */}
        <section className="section section-alt" id="como-funciona">
          <div className="container">
            <div className="section-head" data-reveal>
              <span className="kicker">Como funciona</span>
              <h2>Do checkout ao primeiro hit em minutos</h2>
              <p className="section-sub">
                Todo o processo acontece pelo Discord, de forma automática e acompanhada pela nossa
                equipe.
              </p>
            </div>

            <div className="steps-grid">
              {STEPS.map((s, i) => (
                <div key={s.n} className="step-cell" data-reveal style={{ '--d': `${i * 90}ms` }}>
                  <article className="step-card">
                    <div className="step-top">
                      <span className="step-num">{s.n}</span>
                      <span className="step-icon">
                        {i === 0 ? <DiscordIcon size={20} /> : i === 1 ? <ShieldIcon size={20} /> : <SparkIcon size={20} />}
                      </span>
                    </div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PLANOS */}
        <section className="section" id="planos">
          <div className="container">
            <div className="section-head" data-reveal>
              <span className="kicker">Planos</span>
              <h2>Um único plano, acesso completo</h2>
              <p className="section-sub">
                Sem letras miúdas: você paga um valor mensal e recebe o client completo, com suporte
                e atualizações inclusos.
              </p>
            </div>

            <div className="pricing-grid">
              <div className="price-card" data-reveal>
                <span className="price-badge">
                  <SparkIcon size={13} /> Plano Mensal
                </span>
                <h3 className="price-title">Aryes — Plano Mensal</h3>
                <p className="price-desc">Acesso completo ao Aryes Client por 30 dias.</p>

                <div className="price-row">
                  <span className="price-currency">R$</span>
                  <span className="price-amount">{SITE.price}</span>
                  <span className="price-cents">,{SITE.priceCents}</span>
                  <span className="price-period">/mês</span>
                </div>
                <p className="price-note">Renovação opcional ao final de cada ciclo de 30 dias.</p>

                <ul className="price-list">
                  {PLAN_FEATURES.map((item) => (
                    <li key={item}>
                      <span className="check-badge">
                        <CheckIcon size={13} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <a className="btn btn-primary btn-lg price-cta" href={SITE.discord} target="_blank" rel="noreferrer">
                  <DiscordIcon /> Comprar no Discord
                </a>
                <p className="price-secure">
                  <ShieldIcon size={14} /> Pagamento seguro · Entrega automática · Suporte incluso
                </p>
              </div>

              <div className="pricing-side" data-reveal style={{ '--d': '120ms' }}>
                <span className="kicker">Sem complicação</span>
                <h3>Tudo pronto para você começar a jogar</h3>
                <p>
                  O Aryes Bot cuidou de cada etapa para que você não perca tempo: pagamento
                  confirmado, licença entregue e acesso liberado no mesmo instante.
                </p>
                <ul className="side-list">
                  {SIDE_PERKS.map((p) => (
                    <li key={p.title}>
                      <span className="side-icon">{p.icon}</span>
                      <div>
                        <b>{p.title}</b>
                        <p>{p.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section section-alt" id="faq">
          <div className="container">
            <div className="section-head" data-reveal>
              <span className="kicker">Dúvidas frequentes</span>
              <h2>Perguntas que todo mundo faz</h2>
              <p className="section-sub">
                Não encontrou sua resposta? Entre no Discord e fale com a equipe.
              </p>
            </div>

            <div className="faq-list">
              {FAQS.map((f, i) => (
                <details key={f.q} className="faq-item" data-reveal style={{ '--d': `${i * 50}ms` }}>
                  <summary>
                    <span>{f.q}</span>
                    <span className="faq-icon" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <div className="faq-answer">
                    <p>{f.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="final-cta">
          <div className="container">
            <div className="cta-panel" data-reveal>
              <span className="eyebrow">
                <span className="eyebrow-dot" /> Vagas abertas para o Plano Mensal
              </span>
              <h2>
                Pronto para subir de <span className="grad">nível</span>?
              </h2>
              <p>
                Entre no nosso Discord, adquira o seu plano e receba sua key em segundos.
              </p>
              <div className="cta-actions">
                <a className="btn btn-primary btn-lg" href={SITE.discord} target="_blank" rel="noreferrer">
                  <DiscordIcon /> Comprar agora — R$ {SITE.price}/mês
                </a>
                <a className="btn btn-ghost btn-lg" href="#faq">
                  Ver dúvidas frequentes
                </a>
              </div>
              <ul className="cta-mini">
                <li>
                  <CheckIcon /> Ativação por key
                </li>
                <li>
                  <CheckIcon /> Suporte no Discord
                </li>
                <li>
                  <CheckIcon /> Updates inclusos
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <Logo />
              <p>
                Aryes Client é um client para Minecraft Java focado em PvP, com interface
                personalizável, desempenho otimizado e suporte direto no Discord.
              </p>
              <a className="footer-discord" href={SITE.discord} target="_blank" rel="noreferrer">
                <DiscordIcon size={16} /> Entrar no servidor do Discord
              </a>
            </div>

            <div className="footer-col">
              <h4>Navegação</h4>
              <a href="#inicio">Início</a>
              <a href="#recursos">Recursos</a>
              <a href="#como-funciona">Como funciona</a>
              <a href="#planos">Planos</a>
              <a href="#faq">FAQ</a>
            </div>

            <div className="footer-col">
              <h4>Produto</h4>
              <a href="#planos">Plano Mensal — R$ {SITE.price}/mês</a>
              <a href={SITE.discord} target="_blank" rel="noreferrer">
                Comprar no Discord
              </a>
              <a href={SITE.discord} target="_blank" rel="noreferrer">
                Suporte por ticket
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Aryes. Todos os direitos reservados.</span>
            <span className="footer-legal">
              Não afiliado à Mojang Studios ou Microsoft. Minecraft é marca registrada de seus
              respectivos donos. Use por sua conta e risco, respeitando as regras de cada servidor.
            </span>
          </div>
        </div>
      </footer>

      <ScrollReveal />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
