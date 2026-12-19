"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";

type Project = { name: string; category: string; image: string; description: string; source: string; collection: string; position?: string };
const projects: Project[] = [
  { name: "O encontro entre receber e viver", category: "Cozinhas", image: "affetto", description: "Integração, superfícies contínuas e lugar para os bons encontros.", source: "https://www.sca.com.br/categorias/cozinhas/effetto", collection: "SCA · Affetto" },
  { name: "Tudo no seu lugar", category: "Closets", image: "closet-luz", description: "Uma organização que acompanha seu ritmo e deixa a rotina mais leve.", source: "https://www.sca.com.br/categorias/armarios-e-closets/tilos-55", collection: "SCA · Tilos 55" },
  { name: "Seu momento de desacelerar", category: "Dormitórios", image: "closet-detalhe", description: "Marcenaria integrada para acolher, guardar e aproveitar cada espaço.", source: "https://www.sca.com.br/categorias/armarios-e-closets", collection: "SCA · Armários e closets" },
  { name: "Funcionalidade com personalidade", category: "Cozinhas", image: "attico-0", description: "Cor, textura e soluções que deixam o dia a dia acontecer naturalmente.", source: "https://www.sca.com.br/categorias/cozinhas/attico", collection: "SCA · Attico" },
  { name: "Espaço para novas ideias", category: "Home office", image: "office", description: "Uma composição de trabalho que também faz parte da sua casa.", source: "https://www.sca.com.br/categorias/trabalhar/mesa-convivio", collection: "SCA · Convivio" },
  { name: "Um closet para chamar de seu", category: "Closets", image: "dormitorio-full", description: "Compartimentos, iluminação e uma nova forma de olhar para a organização.", source: "https://www.sca.com.br/categorias/armarios-e-closets/camerino", collection: "SCA · Camerino" },
];
const categories = ["Todos", "Cozinhas", "Closets", "Dormitórios", "Home office"];
const slides = [
  { image: "affetto", caption: "Cozinha Affetto · Referência SCA", position: "center" },
  { image: "closet-luz", caption: "Closet Tilos 55 · Referência SCA", position: "center" },
  { image: "attico-0", caption: "Cozinha Attico · Referência SCA", position: "center" },
];
const palettes = [
  { title: "Amadeirados", text: "Texturas que aquecem o olhar. Madeiras claras ou profundas criam uma base acolhedora para diferentes estilos de morar.", colors: [{ name: "Carvalho", color: "#bfa37e", wood: true }, { name: "Nogueira", color: "#6d4d37", wood: true }, { name: "Freijó", color: "#a77d4c", wood: true }, { name: "Areia", color: "#c6beb1" }], image: "closet-full", source: "SCA · Tilos 55" },
  { title: "Tons suaves", text: "Uma composição leve, que valoriza a luz e permite que os detalhes tenham seu próprio espaço. Neutros para viver por muito tempo.", colors: [{ name: "Off-white", color: "#e9e5dd" }, { name: "Fendi", color: "#b4a693" }, { name: "Sálvia", color: "#9ca68f" }, { name: "Névoa", color: "#b7bdbb" }], image: "dormitorio-full", source: "SCA · Camerino" },
  { title: "Contrastes", text: "Cor e profundidade em equilíbrio. Uma forma de destacar volumes, integrar materiais e imprimir personalidade ao ambiente.", colors: [{ name: "Petróleo", color: "#295260" }, { name: "Grafite", color: "#444542" }, { name: "Cobre", color: "#9f6e4d" }, { name: "Preto", color: "#252927" }], image: "attico-0", source: "SCA · Attico" },
];
const faq = [
  ["Quais ambientes podem ser planejados?", "Cozinhas, dormitórios, closets, salas, lavanderias e espaços de trabalho podem receber soluções planejadas. O primeiro passo é entender o espaço disponível, o que você precisa guardar e como usa cada ambiente."],
  ["Preciso ter um projeto pronto?", "Você pode começar com uma planta, medidas aproximadas ou referências de ambientes que gosta. O projeto deve ser desenvolvido e conferido com as medidas do imóvel antes da aprovação para produção."],
  ["Como é definido o orçamento?", "O valor depende das dimensões, quantidade de módulos, acabamentos, ferragens e complexidade da instalação. Uma conversa inicial ajuda a definir prioridades e preparar uma proposta adequada ao projeto."],
  ["Posso escolher cores e acabamentos?", "O planejamento permite combinar cores, texturas, puxadores e soluções internas. A seleção final precisa considerar a disponibilidade dos materiais e as especificações apresentadas na proposta."],
  ["Qual é o prazo de entrega e montagem?", "O prazo deve ser informado na proposta após a definição do projeto, dos materiais e do escopo. A etapa de montagem também considera as condições do imóvel e a preparação do ambiente."],
];

function Icon({ name, size = 24 }: { name: string; size?: number }) {
  const paths: Record<string, React.ReactNode> = {
    measure: <><path d="m4 16 12-12 4 4L8 20Z" /><path d="m10 10 2 2m2-6 2 2M6 14l2 2" /></>,
    palette: <><path d="M12 3a9 9 0 1 0 0 18h1a2.5 2.5 0 0 0 1.5-4.5 1.5 1.5 0 0 1 1-2.5h2A3.5 3.5 0 0 0 21 11 9 9 0 0 0 12 3Z" /><path d="M7.5 10h.01M11 7h.01M16 8h.01M7 15h.01" strokeWidth="3" /></>,
    cabinet: <><rect x="4" y="3" width="16" height="17" rx="1" /><path d="M12 3v17M9 11v2m6-2v2M6 20v2m12-2v2" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    chat: <><path d="M20 11a8 8 0 0 1-8 8H5l-3 3V11a9 9 0 0 1 18 0Z" /><path d="M7 9h7m-7 4h4" /></>,
    pen: <><path d="m14 4 6 6M4 20l5-1L21 7a2 2 0 0 0-4-4L5 15Z" /></>,
    tool: <><path d="M14 5a5 5 0 0 0-6 6L3 16a3 3 0 0 0 5 5l5-6a5 5 0 0 0 6-6l-4 3-3-3 3-4Z" /></>,
    leaf: <><path d="M20 3C8 3 3 7 4 13c1 7 12 8 15-2 1-3 1-6 1-8Z" /><path d="M3 21 15 9" /></>,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    plus: <path d="M12 5v14M5 12h14" />,
    chevron: <path d="m9 5 7 7-7 7" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] || paths.check}</svg>;
}
function Brand({ light = false }: { light?: boolean }) {
  return <a href="#inicio" className={`brand ${light ? "brand-light" : ""}`} aria-label="Nobile Planejados, início"><svg width="39" height="39" viewBox="0 0 44 44" fill="none" aria-hidden="true"><path d="M5 38V6h32v32H21V22H5M21 6v16h16" stroke="currentColor" strokeWidth="1.4" /></svg><span>NOBILE<small>móveis planejados</small></span></a>;
}

export default function PlannedHome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [slide, setSlide] = useState(0);
  const [filter, setFilter] = useState("Todos");
  const [palette, setPalette] = useState(0);
  const [modal, setModal] = useState<{ kind: "image"; project: Project } | { kind: "credits" } | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [environment, setEnvironment] = useState("");
  const [brief, setBrief] = useState("");
  const [savedForm, setSavedForm] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 25);
    const onEscape = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true }); window.addEventListener("keydown", onEscape);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("keydown", onEscape); };
  }, []);
  useEffect(() => {
    if (modal && dialog.current && !dialog.current.open) dialog.current.showModal();
    if (!modal && dialog.current?.open) dialog.current.close();
    const previous = document.body.style.overflow;
    if (modal) document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [modal]);
  const visible = projects.filter(p => filter === "Todos" || p.category === filter);
  function chooseEnvironment(category: string) {
    const names: Record<string, string> = { Cozinhas: "Cozinha", Closets: "Closet", Dormitórios: "Dormitório", "Home office": "Home office" };
    setEnvironment(names[category] || category); setBrief("");
    document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" });
  }
  function prepareBrief(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); const values = new FormData(event.currentTarget);
    const phone = String(values.get("whatsapp") || "");
    if (phone.replace(/\D/g, "").length < 10) { setError("Informe seu WhatsApp com DDD."); return; }
    setError(""); setCopied(false); setSavedForm(Object.fromEntries(Array.from(values.entries()).map(([k,v]) => [k,String(v)])));
    setBrief(`Olá! Gostaria de conversar sobre um projeto de móveis planejados.\n\nNome: ${values.get("nome")}\nWhatsApp: ${phone}\nAmbiente: ${environment}\nCidade: ${values.get("cidade")}\nMomento do projeto: ${values.get("momento")}\nIdeias e necessidades: ${values.get("mensagem") || "Quero conhecer as possibilidades."}`);
  }
  async function copyBrief() {
    try { await navigator.clipboard.writeText(brief); setCopied(true); }
    catch { setError("Selecione o texto do pedido para copiá-lo."); }
  }

  return <>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <div className="demo-bar">MODELO DEMONSTRATIVO <span>por Desenvolve Tech</span></div>
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="navigation wrap">
        <Brand />
        <nav aria-label="Menu principal" className={menuOpen ? "nav-links is-open" : "nav-links"}>
          {[ ["Ambientes", "ambientes"], ["Nossa essência", "sobre"], ["Acabamentos", "acabamentos"], ["Seu projeto", "processo"] ].map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a href="#contato" className="button button-gold mobile-nav-cta" onClick={() => setMenuOpen(false)}>Solicitar projeto</a>
        </nav>
        <a href="#contato" className="button button-green desktop-nav-cta">Solicitar projeto</a>
        <button className="menu-toggle" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? "close" : "menu"} /></button>
      </div>
    </header>

    <main id="conteudo">
      <section id="inicio" className="hero" aria-label="Móveis planejados para o seu jeito de viver">
        {slides.map((s, i) => <div key={s.image} className={`hero-photo ${slide === i ? "is-active" : ""}`} aria-hidden={slide !== i}><Image src={`/images/${s.image}.webp`} alt={`Ambiente de inspiração ${s.caption}`} fill priority={i === 0} sizes="100vw" style={{ objectFit: "cover", objectPosition: s.position }} /></div>)}
        <div className="hero-shade" />
        <div className="hero-content wrap">
          <p className="eyebrow light"><span /> DESIGN PARA A VIDA REAL</p>
          <h1>Seu espaço.<br />Seu jeito de <em>viver.</em></h1>
          <p className="hero-description">Móveis planejados que traduzem a sua personalidade.<br className="desktop-break" /> Beleza para os olhos. Funcionalidade para todos os dias.</p>
          <div className="hero-actions"><a className="button button-gold" href="#contato">Começar meu projeto</a><a className="text-link light-link" href="#ambientes">Explorar ambientes</a></div>
        </div>
        <div className="hero-bottom wrap"><p>{slides[slide].caption}</p><div className="slide-controls" aria-label="Escolher ambiente em destaque">{slides.map((s, i) => <button key={s.image} onClick={() => setSlide(i)} className={i === slide ? "selected" : ""} aria-label={`Mostrar ${s.caption}`} aria-pressed={slide === i}><span /></button>)}</div><a className="scroll-cue" href="#sobre">Conheça a Nobile <span>⌄</span></a></div>
      </section>

      <section className="benefits" aria-label="O que guia cada projeto"><div className="wrap benefit-grid">{[
        ["measure", "Cada centímetro conta", "Soluções para aproveitar seu espaço."], ["palette", "Seu estilo em cada detalhe", "Cores, texturas e possibilidades."], ["cabinet", "Bonito. E feito para usar.", "Organização que faz parte da rotina."], ["chat", "Uma construção em conjunto", "Do primeiro desejo ao projeto final."],
      ].map(([icon, title, text]) => <article key={title}><Icon name={icon} size={29} /><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></section>

      <section id="sobre" className="section about-section"><div className="wrap about-grid">
        <div className="about-visual"><Image src="/images/closet-detalhe.webp" alt="Dormitório de referência SCA com cama, nichos e armários integrados" fill sizes="(max-width: 760px) 100vw, 48vw" style={{ objectFit: "cover" }} /><div className="about-note"><Icon name="measure" size={32} /><span>Um bom projeto<br /><strong>começa em você.</strong></span></div><small className="photo-credit">Imagem de referência · SCA</small></div>
        <div className="about-copy"><p className="eyebrow">NOSSA ESSÊNCIA</p><h2>Mais espaço para<br />o que <em>importa.</em></h2><p>Uma cozinha onde a conversa continua. Um closet que simplifica a manhã. Um cantinho de trabalho que combina com a casa.</p><p>A Nobile nasce dessa ideia: planejar a partir de quem vai viver o ambiente. O desenho, os materiais e a organização precisam fazer sentido para o seu espaço e para a sua rotina.</p><div className="signature-line"><span />Seu jeito de viver é o nosso ponto de partida.</div><a className="text-link" href="#processo">Conheça o caminho do seu projeto</a></div>
      </div></section>

      <section id="ambientes" className="section gallery-section"><div className="wrap">
        <div className="section-intro"><div><p className="eyebrow">ESPAÇOS QUE INSPIRAM</p><h2>Imagine as <em>possibilidades.</em></h2></div><p>Explore referências para começar a descobrir<br className="desktop-break" /> o que combina com a sua casa.</p></div>
        <div className="filters" role="group" aria-label="Filtrar ambientes">{categories.map(c => <button key={c} className={filter === c ? "active" : ""} aria-pressed={filter === c} onClick={() => setFilter(c)}>{c}</button>)}</div>
        <p className="sr-only" role="status">{visible.length} ambientes exibidos.</p>
        <div className="project-grid">{visible.map(p => <article className="project-card" key={p.name}>
          <button className="project-image" onClick={() => setModal({ kind: "image", project: p })} aria-label={`Ampliar ${p.name}`}><Image src={`/images/${p.image}.webp`} alt={`${p.category}: ${p.description} Referência ${p.collection}.`} fill sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" style={{ objectFit: "cover", objectPosition: p.position || "center" }} /><span className="project-image-tag">{p.category}</span><span className="zoom-mark"><Icon name="plus" /></span></button>
          <div className="project-info"><p className="project-source">{p.collection} · Imagem de referência</p><h3>{p.name}</h3><p>{p.description}</p><button className="text-link" onClick={() => chooseEnvironment(p.category)}>Quero um ambiente assim</button></div>
        </article>)}</div>
        <p className="gallery-caption">Uma curadoria de referências. O seu projeto começa com a sua história.</p>
      </div></section>

      <section id="acabamentos" className="section materials-section"><div className="wrap materials-grid">
        <div className="materials-copy"><p className="eyebrow">TOQUE, TEXTURA E IDENTIDADE</p><h2>O detalhe que faz<br />o ambiente ser <em>seu.</em></h2><div className="material-tabs" role="group" aria-label="Paletas de inspiração">{palettes.map((p, i) => <button key={p.title} onClick={() => setPalette(i)} className={palette === i ? "active" : ""} aria-pressed={palette === i}>{p.title}</button>)}</div><p className="palette-text" aria-live="polite">{palettes[palette].text}</p><div className="swatches">{palettes[palette].colors.map(c => <div key={c.name}><span className={`swatch ${"wood" in c ? "wood" : ""}`} style={{ backgroundColor: c.color }} /><span>{c.name}</span></div>)}</div><p className="material-note">Paletas ilustrativas. Materiais e combinações são definidos no desenvolvimento do projeto.</p><a href="#contato" className="button button-green">Encontrar minha combinação</a></div>
        <figure className="materials-visual"><Image src={`/images/${palettes[palette].image}.webp`} alt={`Ambiente de referência ${palettes[palette].source} para explorar materiais e acabamentos`} fill sizes="(max-width: 760px) 100vw, 50vw" style={{ objectFit: "cover" }} /><figcaption>{palettes[palette].source} · Imagem de referência</figcaption><span className="visual-outline" /></figure>
      </div></section>

      <section id="processo" className="section process-section"><div className="wrap"><div className="process-heading"><p className="eyebrow">DO PRIMEIRO OLÁ AO ÚLTIMO DETALHE</p><h2>Um projeto tranquilo.<br />Um resultado com <em>sentido.</em></h2><p>Clareza em cada etapa, espaço para suas escolhas.</p></div><div className="process-grid">{[
        ["chat", "A gente conversa", "Você conta sobre sua rotina, o ambiente e o que gostaria de transformar."], ["measure", "Seu espaço ganha forma", "As medidas e as necessidades orientam o desenho das primeiras soluções."], ["palette", "Cada escolha é sua", "Layout, materiais e detalhes são alinhados antes da aprovação do projeto."], ["tool", "Tudo encontra seu lugar", "Produção e montagem seguem o escopo e o cronograma definidos na proposta."],
      ].map(([icon, title, text]) => <article key={title}><span className="process-icon"><Icon name={icon} size={30} /></span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

      <section className="statement-section"><div className="statement-photo"><Image src="/images/attico-1.webp" alt="Cozinha Attico da SCA, referência de ambiente integrado" fill sizes="100vw" style={{ objectFit: "cover" }} /></div><div className="statement-shade" /><div className="wrap statement-content"><p className="eyebrow light">DA SUA IDEIA PARA A SUA CASA</p><h2>Não é só sobre caber.<br />É sobre <em>pertencer.</em></h2><a href="#contato" className="button button-gold">Vamos planejar juntos</a><p className="statement-credit">Cozinha Attico · Imagem de referência SCA</p></div></section>

      <section className="section faq-section"><div className="wrap faq-grid"><div><p className="eyebrow">ANTES DE COMEÇAR</p><h2>Boas perguntas.<br /><em>Escolhas conscientes.</em></h2><p>Planejar também é entender os próximos passos.</p></div><div className="faq-list">{faq.map(([q, a]) => <details key={q}><summary>{q}<span><Icon name="plus" size={20} /></span></summary><p>{a}</p></details>)}</div></div></section>

      <section id="contato" className="section contact-section"><div className="wrap contact-grid"><div className="contact-copy"><p className="eyebrow">O PRÓXIMO AMBIENTE PODE SER O SEU</p><h2>Vamos dar forma<br />ao seu <em>próximo capítulo?</em></h2><p>Conte um pouco sobre o seu espaço. O primeiro passo é transformar as suas ideias em um ponto de partida.</p><ul><li><Icon name="check" size={20} /> Escolha o ambiente que quer transformar.</li><li><Icon name="check" size={20} /> Compartilhe suas referências e prioridades.</li><li><Icon name="check" size={20} /> Prepare um pedido com as informações do projeto.</li></ul><div className="contact-line"><Icon name="chat" size={30} /><span>Uma boa conversa faz parte<br />de um bom projeto.</span></div></div>
        <div className="contact-card">{!brief ? <form onSubmit={prepareBrief}><h3>Conte sua ideia.</h3><p className="form-subtitle">Seu projeto começa aqui.</p><div className="form-grid"><label>Seu nome<input name="nome" defaultValue={savedForm.nome || ""} autoComplete="name" required placeholder="Como podemos chamar você?" minLength={2} maxLength={80} /></label><label>WhatsApp com DDD<input name="whatsapp" defaultValue={savedForm.whatsapp || ""} type="tel" autoComplete="tel" inputMode="tel" placeholder="(00) 00000-0000" minLength={10} maxLength={20} required /></label><label>Qual ambiente?<select name="ambiente" value={environment} onChange={e => setEnvironment(e.target.value)} required><option value="" disabled>Selecione um ambiente</option>{["Cozinha", "Closet", "Dormitório", "Sala e painéis", "Home office", "Mais de um ambiente"].map(x => <option key={x}>{x}</option>)}</select></label><label>Sua cidade<input name="cidade" defaultValue={savedForm.cidade || ""} autoComplete="address-level2" placeholder="Cidade e estado" required maxLength={100} /></label><label className="full-field">Em qual momento você está?<select name="momento" defaultValue={savedForm.momento || ""} required><option value="" disabled>Selecione uma opção</option><option>Buscando ideias e referências</option><option>Com imóvel em obra ou reforma</option><option>Com o ambiente pronto para medir</option><option>Com projeto de arquitetura definido</option></select></label><label className="full-field">O que você imagina para esse espaço?<textarea name="mensagem" defaultValue={savedForm.mensagem || ""} placeholder="Conte suas ideias, medidas aproximadas ou o que não pode faltar." rows={3} maxLength={1500} /></label></div>{error && <p className="form-error" role="alert">{error}</p>}<button type="submit" className="button button-green form-submit">Preparar meu pedido de projeto</button><p className="demo-form-note">Demonstração: os dados ficam apenas nesta página. Nenhuma solicitação é enviada automaticamente.</p></form> : <div className="brief-result"><span className="result-icon"><Icon name="check" size={28} /></span><h3>Seu pedido está pronto.</h3><p>Confira as informações antes de compartilhar com quem vai desenvolver o projeto.</p><textarea value={brief} readOnly aria-label="Resumo do pedido de projeto" rows={10} /><div className="brief-buttons"><button className="button button-green" onClick={copyBrief}>{copied ? "Pedido copiado" : "Copiar pedido"}</button><a className="button button-outline" href={`https://api.whatsapp.com/send?text=${encodeURIComponent(brief)}`} target="_blank" rel="noopener noreferrer">Compartilhar no WhatsApp</a></div><button className="text-link edit-brief" onClick={() => { setBrief(""); setError(""); }}>Editar informações</button><p className="sr-only" role="status">{copied ? "Pedido copiado para a área de transferência." : "Pedido preparado, ainda não enviado."}</p></div>}</div>
      </div></section>
    </main>

    <footer className="site-footer"><div className="wrap"><div className="footer-main"><div><Brand light /><p>Seu espaço. Seu jeito de viver.</p></div><nav aria-label="Menu do rodapé"><a href="#ambientes">Ambientes</a><a href="#acabamentos">Acabamentos</a><a href="#processo">Como funciona</a><a href="#contato">Seu projeto</a></nav><div className="footer-note"><span>DESIGN QUE ACOLHE</span><p>Planejar é criar espaço<br />para a vida acontecer.</p></div></div><div className="footer-bottom"><p>© 2026 Nobile Planejados · Marca fictícia para demonstração.</p><button onClick={() => setModal({ kind: "credits" })}>Créditos e referências</button><a href="https://desenvolvetech.com.br/" target="_blank" rel="noopener noreferrer">Modelo por Desenvolve Tech</a></div></div></footer>
    <a href="#contato" className="floating-contact" aria-label="Solicitar projeto"><Icon name="chat" size={26} /><span>Seu projeto</span></a>

    <dialog ref={dialog} className={`site-dialog ${modal?.kind === "credits" ? "credits-dialog" : ""}`} onClose={() => setModal(null)} onClick={e => { if (e.target === e.currentTarget) setModal(null); }} aria-label={modal?.kind === "image" ? modal.project.name : "Créditos e referências"}>
      {modal && <div className="dialog-content"><button className="dialog-close" onClick={() => setModal(null)} aria-label="Fechar"><Icon name="close" /></button>{modal.kind === "image" ? <><div className="lightbox-image"><Image src={`/images/${modal.project.image}.webp`} alt={`${modal.project.name}, referência ${modal.project.collection}`} fill sizes="90vw" style={{ objectFit: "contain" }} /></div><div className="lightbox-info"><div><h3>{modal.project.name}</h3><p>{modal.project.description}</p><a href={modal.project.source} target="_blank" rel="noopener noreferrer">Ver a referência original · {modal.project.collection}</a></div><button className="button button-gold" onClick={() => { const c = modal.project.category; setModal(null); chooseEnvironment(c); }}>Planejar meu ambiente</button></div></> : <div className="credits-content"><p className="eyebrow">SOBRE ESTA DEMONSTRAÇÃO</p><h2>Inspiração com <em>crédito.</em></h2><p>Nobile Planejados é uma marca fictícia criada para apresentar este modelo da Desenvolve Tech. Não há vínculo comercial ou representação das marcas abaixo.</p><h3>Fotografias de ambientes</h3><p>As fotografias são referências do catálogo público da SCA, identificadas em cada ambiente. Elas não representam trabalhos executados pela marca demonstrativa.</p><ul>{[...new Map(projects.map(p => [p.source, p])).values()].map(p => <li key={p.source}><a href={p.source} target="_blank" rel="noopener noreferrer">{p.collection}</a></li>)}</ul><h3>Referências de linguagem e estrutura</h3><p>Pesquisa de apresentação de ambientes, personalização e materiais em <a href="https://todeschini.com.br/ambientes/projetos-cozinhas" target="_blank" rel="noopener noreferrer">Todeschini</a>, <a href="https://www.dellanno.com.br/sobre" target="_blank" rel="noopener noreferrer">Dell Anno</a> e <a href="https://www.sca.com.br/materiais" target="_blank" rel="noopener noreferrer">SCA</a>. Os textos desta demonstração foram escritos para o modelo.</p><h3>Seus dados</h3><p>O formulário prepara um resumo local. Nada é enviado automaticamente. Ao escolher compartilhar no WhatsApp, você decide o destinatário e confirma o envio no aplicativo.</p></div>}</div>}
    </dialog>
  </>;
}
