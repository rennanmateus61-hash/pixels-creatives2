import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDown, ArrowRight, ArrowUpRight, Camera, Check, ChevronDown, CircleDot, Copy, Mail, Menu, MessageCircle, MoveUpRight, X } from 'lucide-react'
import { contact, niches, metrics, services, steps } from './data/content'
import { cases } from './data/cases'
import './styles.css'

const nav = [
  ['Início', 'inicio'], ['Sobre nós', 'sobre'], ['Soluções', 'solucoes'],
  ['Nichos', 'nichos'], ['Cases', 'cases'], ['Contato', 'contato'],
]

function whatsappLink(message = "Olá, Pixels Creatives! Gostaria de conversar sobre uma parceria.") {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`
}

function Brand({ footer = false }: { footer?: boolean }) {
  return <a href="#inicio" className={`brand ${footer ? 'brand-footer' : ''}`} aria-label="Pixels Creatives, início">
    <img src="/mark.png" alt="" width="43" height="47" />
    <span>Pixels<br />Creatives<span className="brand-dot">.</span></span>
  </a>
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return <header className={`header ${scrolled ? 'scrolled' : ''}`}>
    <div className="header-inner shell">
      <Brand />
      <nav aria-label="Navegação principal" className={open ? 'nav open' : 'nav'}>
        {nav.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="mobile-contact" href={whatsappLink()} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>Vamos conversar <ArrowUpRight size={16} /></a>
      </nav>
      <a className="header-cta" href={whatsappLink()} target="_blank" rel="noreferrer">Vamos conversar <ArrowUpRight size={17} /></a>
      <button className="menu-toggle" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
  </header>
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <div className={`eyebrow ${light ? 'eyebrow-light' : ''}`}><span className="eyebrow-line" />{children}</div>
}

function Hero() {
  return <section id="inicio" className="hero">
    <div className="hero-grid shell">
      <div className="hero-copy">
        <div className="hero-kicker"><span className="pulse-dot" /> Agência de marketing de influência</div>
        <h1>Conectamos<br />marcas às<br /><em>pessoas certas.</em></h1>
        <p>Transformamos influência em estratégia, aproximando marcas e criadores de conteúdo para gerar conexões, visibilidade e resultados.</p>
        <div className="hero-actions">
          <a className="button button-pink" href="#sobre">Conheça a Pixels <ArrowDown size={18} /></a>
          <a className="button button-outline" href={whatsappLink()} target="_blank" rel="noreferrer">Quero trabalhar com vocês <ArrowUpRight size={18} /></a>
        </div>
      </div>
      <div className="hero-art" aria-label="Ilustração de uma lente fotográfica sobre fundo rosa">
        <img src="/lens.svg" alt="" fetchPriority="high" />
        <div className="art-top"><span>PIXELS / ESTÚDIO</span><CircleDot size={19} /></div>
        <div className="art-bottom"><span>FIG. 01</span><span className="art-bars" aria-hidden="true"><i /><i /><i /></span><span>FOCO EM CONEXÕES</span></div>
      </div>
    </div>
    <div className="hero-strip shell">
      <a href="#proposta" className="scroll-link"><span className="down-circle"><ArrowDown size={16} /></span> Explore a Pixels</a>
      <span className="strip-right">ESTRATÉGIA <b>✳</b> CONEXÃO <b>✳</b> RESULTADO</span>
    </div>
  </section>
}

function Counter({ value }: { value: number | null }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (value === null) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setCount(value); return }
    let frame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const tick = (now: number) => {
        const progress = Math.min((now - start) / 900, 1)
        setCount(Math.round(value * (1 - Math.pow(1 - progress, 3))))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    })
    if (ref.current) observer.observe(ref.current)
    return () => { observer.disconnect(); cancelAnimationFrame(frame) }
  }, [value])
  return <span ref={ref}>{value === null ? '—' : count.toLocaleString('pt-BR')}</span>
}

function Metrics() {
  return <section className="metrics light" aria-label="Indicadores da agência">
    <div className="shell">
      <div className="metrics-heading"><Eyebrow>Em números</Eyebrow>{metrics.some(m => m.value === null) && <span>Indicadores aguardando dados oficiais</span>}</div>
      <div className="metrics-grid">{metrics.map(m => <div className="metric" key={m.label}><strong><Counter value={m.value} /></strong><span>{m.label}</span></div>)}</div>
    </div>
  </section>
}

function Proposal() {
  const pillars = [
    ['Estratégia', 'Planejamento de campanhas alinhadas aos objetivos da marca.'],
    ['Conexão', 'Aproximação entre empresas e influenciadores compatíveis.'],
    ['Resultado', 'Acompanhamento e análise do desempenho das campanhas.'],
  ]
  return <section id="proposta" className="section light">
    <div className="shell proposal-grid">
      <div><Eyebrow>Nossa proposta</Eyebrow><h2>Influência vai muito além de <em>números.</em></h2></div>
      <div className="proposal-right">
        <p className="lead">Acreditamos que uma campanha eficiente começa com a conexão certa. Mais do que encontrar perfis com grandes audiências, buscamos criadores que compartilham valores, possuem credibilidade e conseguem gerar identificação com o público.</p>
        <div className="pillars">{pillars.map(([title, text], i) => <div className="pillar" key={title}><span>0{i + 1}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div>
      </div>
    </div>
  </section>
}

function Modal({ title, children, close }: { title: string; children: React.ReactNode; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => { dialog.current?.showModal() }, [])
  return <dialog ref={dialog} className="modal" onClose={close} onClick={e => { if (e.target === e.currentTarget) dialog.current?.close() }}>
    <div className="modal-inner"><button className="close-modal" aria-label="Fechar" onClick={() => dialog.current?.close()}><X size={20} /></button>
      <h3>{title}</h3>{children}
    </div>
  </dialog>
}

function Niches() {
  return <section id="nichos" className="section casting"><div className="shell">
    <Eyebrow light>Universos de atuação</Eyebrow>
    <h2>Conexões em diferentes <em>nichos.</em></h2>
    <p className="niche-intro">Cada marca tem um público. Exploramos diferentes universos de conteúdo para encontrar a conversa certa para sua campanha.</p>
    <div className="niche-grid">{niches.map(({ title, text, icon: Icon }, i) => <article className="niche-card" key={title}>
      <div className="niche-top"><Icon size={30} strokeWidth={1.5} /><span>0{i + 1}</span></div>
      <h3>{title}</h3><p>{text}</p>
    </article>)}</div>
    <a className="button button-pink niche-cta" href={whatsappLink("Olá, Pixels Creatives! Quero conversar sobre os nichos para minha campanha.")} target="_blank" rel="noreferrer">Planejar uma campanha <ArrowUpRight size={17} /></a>
  </div></section>
}

function Solutions() {
  return <section id="solucoes" className="section light"><div className="shell">
    <Eyebrow>Soluções</Eyebrow><h2>O que fazemos <em>por sua marca?</em></h2>
    <div className="service-grid">{services.map(({ title, text, icon: Icon }, i) => <article className="service-card" key={title}>
      <div className="service-top"><Icon size={29} strokeWidth={1.6} /><span>0{i + 1}</span></div><h3>{title}</h3><p>{text}</p>
    </article>)}</div>
  </div></section>
}

function Process() {
  return <section className="section process light"><div className="shell">
    <Eyebrow>Como funciona</Eyebrow><h2>Da estratégia à conexão.<br /><em>Tudo começa aqui.</em></h2>
    <div className="steps">{steps.map(([title, text], i) => <article key={title}><span className="step-number">0{i + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
  </div></section>
}

function Cases() {
  const [selected, setSelected] = useState<number | null>(null)
  return <section id="cases" className="section cases"><div className="shell">
    <Eyebrow light>Cases e projetos</Eyebrow><h2>Influência que se transforma <em>em resultado.</em></h2>
    <div className="case-grid">{cases.map((item, i) => <article className="case-card" key={item.title}>
      <div className={`case-art case-art-${i}`}><span className="case-art-label">PIXELS / PROJETO 0{i + 1}</span><div className="case-shape" /><span className="case-art-index">0{i + 1}</span></div>
      <div className="case-body"><span className="creator-meta">{item.type}</span><h3>{item.title}</h3><button className="text-button" onClick={() => setSelected(i)}>Ver projeto <ArrowUpRight size={16} /></button></div>
    </article>)}</div>
  </div>
    {selected !== null && <Modal title={cases[selected].title} close={() => setSelected(null)}>
      <p>Projeto demonstrativo</p>{Object.entries({ 'Marca parceira': cases[selected].brand, 'Influenciadores': cases[selected].creators, 'Objetivo': cases[selected].objective, 'Estratégia': cases[selected].strategy, 'Resultados': cases[selected].results, 'Indicadores': cases[selected].metrics }).map(([key, val]) => <p key={key}><strong>{key}</strong> · {val}</p>)}
    </Modal>}
  </section>
}

function About() {
  return <section id="sobre" className="section light"><div className="shell about-grid">
    <div className="about-logo"><img src="/logo.png" alt="Logo original Pixels Creatives" loading="lazy" /></div>
    <div><Eyebrow>Sobre nós</Eyebrow><h2>Somos a conexão por trás <em>da influência.</em></h2>
      <p className="lead">A Pixels Creatives nasceu com o propósito de aproximar marcas e criadores de conteúdo, desenvolvendo estratégias que transformam presença digital em oportunidades reais.</p>
      <p>Acreditamos no poder das pessoas, na força das comunidades e na capacidade da influência de transformar a maneira como marcas se comunicam com seus públicos.</p>
      <p><strong>Mais do que conectar perfis, construímos parcerias com propósito.</strong></p>
    </div>
  </div></section>
}

function Contact() {
  const [kind, setKind] = useState('Quero anunciar minha marca')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [ready, setReady] = useState(false)
  const [copied, setCopied] = useState(false)
  const body = `${kind}\nNome: ${name}\nE-mail: ${email}\n\n${message}`
  function submit(e: React.FormEvent) {
    e.preventDefault()
    window.open(whatsappLink(body), "_blank", "noopener,noreferrer")
    setReady(true)
  }
  async function copy() {
    try { await navigator.clipboard.writeText(body); setCopied(true) } catch { setCopied(false) }
  }
  return <section id="contato" className="section contact"><div className="shell contact-grid">
    <div><Eyebrow light>Contato</Eyebrow><h2>Sua marca merece estar nas <em>conversas certas.</em></h2>
      <p className="lead">Vamos transformar sua próxima campanha em uma conexão que faz a diferença?</p>
      <div className="contact-choices"><a className="button button-pink" href={whatsappLink('Olá, Pixels Creatives! Quero anunciar minha marca.')} target="_blank" rel="noreferrer">Quero anunciar minha marca <ArrowUpRight size={17} /></a>
      <a className="button button-outline" href={whatsappLink('Olá, Pixels Creatives! Sou influenciador e quero fazer parte.')} target="_blank" rel="noreferrer">Sou influenciador e quero fazer parte <ArrowUpRight size={17} /></a></div>
      <div className="contact-links">
        {contact.whatsapp && <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer"><MessageCircle size={17} /> WhatsApp</a>}
        {contact.email && <a href={`mailto:${contact.email}`}><Mail size={17} /> E-mail</a>}
        {contact.instagram && <a href={`https://instagram.com/${contact.instagram}`} target="_blank" rel="noreferrer"><Camera size={17} /> Instagram</a>}
      </div>
    </div>
    <form className="contact-form" onSubmit={submit}>
      <h3>Conte sobre seu projeto</h3>
      <label>Tenho interesse em <span className="select-wrap"><select value={kind} onChange={e => { setKind(e.target.value); setReady(false) }}><option>Quero anunciar minha marca</option><option>Sou influenciador e quero fazer parte</option><option>Outro assunto</option></select><ChevronDown size={16} /></span></label>
      <label>Seu nome<input required value={name} onChange={e => { setName(e.target.value); setReady(false) }} placeholder="Como podemos chamar você?" /></label>
      <label>Seu e-mail<input required type="email" value={email} onChange={e => { setEmail(e.target.value); setReady(false) }} placeholder="voce@exemplo.com" /></label>
      <label>Mensagem<textarea required rows={3} value={message} onChange={e => { setMessage(e.target.value); setReady(false) }} placeholder="Conte um pouco sobre sua ideia" /></label>
      <button className="button button-pink" type="submit">Enviar pelo WhatsApp <ArrowRight size={17} /></button>
      {ready && <div className="form-status" role="status">Mensagem preparada no WhatsApp. Confirme o envio no aplicativo.
        <button type="button" className="text-button" onClick={copy}>{copied ? <Check size={15} /> : <Copy size={15} />} {copied ? 'Copiada' : 'Copiar mensagem'}</button>
      </div>}
    </form>
  </div></section>
}

function Footer() {
  const [legal, setLegal] = useState<'privacy' | 'terms' | null>(null)
  return <footer className="footer"><div className="shell">
    <div className="footer-grid"><div><Brand footer /><p>Agência de marketing de influência que conecta marcas e criadores de conteúdo.</p></div>
      <div><h4>Navegação</h4>{nav.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</div>
      <div><h4>Serviços</h4>{services.map(s => <a key={s.title} href="#solucoes">{s.title}</a>)}</div>
      <div><h4>Contato</h4><a href={whatsappLink()} target="_blank" rel="noreferrer">Fale com a Pixels <MoveUpRight size={14} /></a>
        {contact.email && <a href={`mailto:${contact.email}`}>E-mail</a>}
        {contact.instagram && <a href={`https://instagram.com/${contact.instagram}`}>Instagram</a>}
        {contact.whatsapp && <a href={`https://wa.me/${contact.whatsapp}`}>WhatsApp</a>}
      </div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Pixels Creatives</span><span>Pixels Creatives — Presente em tudo. Conectado ao que importa.</span>
      <div><button onClick={() => setLegal('privacy')}>Privacidade</button><button onClick={() => setLegal('terms')}>Termos de uso</button></div>
    </div>
  </div>
    {legal && <Modal title={legal === 'privacy' ? 'Política de privacidade' : 'Termos de uso'} close={() => setLegal(null)}>
      <p>{legal === 'privacy' ? 'Os dados inseridos no formulário são usados para preparar sua mensagem. Este site não armazena os dados do formulário em um servidor. Ao enviar por e-mail, o tratamento segue o canal escolhido.' : 'Este site apresenta os serviços da Pixels Creatives. Os perfis e projetos identificados como demonstrativos são exemplos. O conteúdo institucional e a identidade visual pertencem aos seus respectivos titulares.'}</p>
    </Modal>}
  </footer>
}

function App() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('entered')
          observer.unobserve(entry.target)
        }
      }
    }, { threshold: 0.08 })
    document.querySelectorAll('.section > .shell').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  return <><a className="skip" href="#conteudo">Pular para conteúdo</a><Header /><main id="conteudo"><Hero /><Metrics /><Proposal /><Niches /><Solutions /><Process /><Cases /><About /><Contact /></main><Footer /></>
}

createRoot(document.getElementById('root')!).render(<App />)
