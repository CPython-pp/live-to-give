const legacyBanner = "/images/live-to-give-banner.png";
const logo = "/images/live-to-give-logo.png";

export default function Home() {
  return <main>
    <section className="hero">
      <nav className="nav"><span className="brand">LIVE TO GIVE</span><div><a href="#como-funciona">Como funciona</a><a href="#pacotes">Pacotes</a><a href="#comunidade">Comunidade</a><a href="/login">Entrar</a></div></nav>
      <img className="hero-image" src={legacyBanner} alt="Live to Give — juntos fazemos o bem acontecer" />
      <div className="intro"><img src={logo} alt="Live to Give" width={64} height={64} /><h1>Juntos, fazemos o bem acontecer</h1><p>Uma comunidade de ajuda mútua, com transparência, cooperação e responsabilidade.</p><a className="button" href="/cadastro">Criar minha conta</a></div>
    </section>
    <section id="como-funciona" className="section"><h2>Como funciona</h2><p>O participante inicia um PH, acompanha os pagamentos da fila e, após cumprir as regras do ciclo, pode solicitar RH e GH. Todas as regras, taxas e prazos serão configuráveis pelo administrador.</p></section>
    <section id="pacotes" className="section"><h2>Nossos pacotes</h2><p>Os pacotes ativos serão exibidos aqui conforme a configuração do administrador. O primeiro pacote fica disponível para iniciar e os seguintes são liberados progressivamente.</p></section>
    <section id="comunidade" className="section"><h2>Nossa comunidade</h2><p>Construímos uma comunidade forte e unida através de doações espontâneas entre os membros, com regras claras e acompanhamento de cada etapa.</p></section>
  </main>;
}
