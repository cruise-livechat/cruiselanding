import { useState } from 'react'
import './App.css'

const features = [
  { icon: '◉', title: 'See the whole story', text: 'Know who’s on your site, what they’re looking at, and where they need a hand.' },
  { icon: '↗', title: 'Jump in at the right moment', text: 'Turn a curious visit into a real conversation with a little well-timed help.' },
  { icon: '✳', title: 'Keep every reply human', text: 'One tidy inbox for your team, with context that makes every answer feel personal.' },
]

function App() {
  const [dark, setDark] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  return (
    <main className={dark ? 'site dark' : 'site'}>
      <nav className="nav wrap">
        <a className="brand" href="#top" aria-label="Cruise Chat home"><span className="brand-mark">•••</span><span>cruise<span className="brand-light">chat</span></span></a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? '×' : '☰'}</button>
        <div className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#why" onClick={() => setMenuOpen(false)}>Why Cruise</a><a href="#features" onClick={() => setMenuOpen(false)}>What you can do</a><a href="#stories" onClick={() => setMenuOpen(false)}>For your team</a>
        </div>
        <div className="nav-actions"><button className="theme-toggle" onClick={() => setDark(!dark)} aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`}>{dark ? '☀' : '☾'}</button><a className="sign-in" href="https://v2.cruisethech.chat/">Log in</a><a className="button button-small" href="https://v2.cruisethech.chat/">Get started <span>↗</span></a></div>
      </nav>

      <section className="hero wrap" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><i /> THE LIVE CHAT THAT GETS IT</div>
          <h1>Good chats.<br />Great <em>momentum.</em></h1>
          <p className="hero-lede">Your visitors have questions. Your team has answers. Cruise brings them together, right when it matters.</p>
          <div className="hero-actions"><a className="button" href="https://v2.cruisethech.chat/">Start a conversation <span>↗</span></a><a className="text-link" href="#why">Take a look around <span>↓</span></a></div>
          <div className="proof"><div className="avatar-stack"><b>J</b><b>M</b><b>A</b><b>+</b></div><span>Small teams. Big <strong>“we’ve got you.”</strong></span></div>
        </div>
        <div className="hero-art" aria-label="Cruise Chat dashboard preview">
          <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="sun-shape" />
          <div className="dashboard-window"><div className="dash-top"><div className="dash-brand"><span className="mini-mark">•••</span> Cruisechat</div><div className="dash-live"><i/> Monitoring <small>Updated just now</small></div><div className="dash-dots">•••</div></div>
            <div className="dash-body"><aside className="dash-side"><div className="side-active">▣　Monitoring</div><div>▱　Inbox</div><div>♙　Visitors</div><div>⌁　Reports</div><div>♧　Agents</div><div>⚙　Settings</div></aside><div className="dash-content"><div className="dash-greeting">Good morning, Cruise <span>✳</span><small>Here’s what’s happening across your workspace.</small></div><div className="dash-cards"><div className="dash-card"><div className="card-icon orange">⌁</div><b>Open conversations <strong>(2)</strong></b><small>Currently active conversations</small><span className="card-arrow">↗</span></div><div className="dash-card"><div className="card-icon blue">♙</div><b>Visitors online</b><small className="big-stat">08</small><small>Exploring your site right now</small></div><div className="dash-card"><div className="card-icon green">◌</div><b>Active chats</b><small className="big-stat">02</small><small>0 awaiting a reply</small></div><div className="dash-card"><div className="card-icon purple">◷</div><b>First response</b><small className="big-stat">28s</small><small>That’s quick.</small></div></div></div></div>
          </div>
          <div className="floating-chat"><div className="float-head"><span className="float-avatar">C</span><div><b>We’re here for you</b><small><i/> Usually replies in minutes</small></div><span className="float-close">•••</span></div><div className="float-message">Hey there! 👋<br/>What can we help you with today?</div><div className="float-reply">I have a quick question… <span>➤</span></div></div>
          <div className="note-pill"><span>✳</span> A little help goes a long way</div>
        </div>
        <div className="hero-bottom"><span>LESS WAITING, MORE “WOW”</span><span>Scroll to meet your new favorite tool　↓</span><span>MADE FOR REAL PEOPLE</span></div>
      </section>

      <section className="ticker"><div>GOOD CONVERSATIONS MOVE BUSINESS <span>✳</span> GOOD CONVERSATIONS MOVE BUSINESS <span>✳</span> GOOD CONVERSATIONS MOVE BUSINESS <span>✳</span></div></section>
      <section className="intro wrap" id="why"><div className="section-label">01 / THE GOOD STUFF</div><div className="intro-copy"><h2>People don’t want<br/>another <em>form.</em></h2><p>They want a real person, a useful answer, and a reason to stick around. Cruise makes that easy — for them and for you.</p><a href="https://v2.cruisethech.chat/" className="under-link">Meet your new inbox <span>↗</span></a></div><div className="intro-stamp"><span>HUMAN<br/>FIRST</span><b>✳</b><small>ALWAYS</small></div></section>
      <section className="features-section" id="features"><div className="wrap features-inner"><div className="section-label">02 / BUILT FOR THE MOMENT</div><h2>Small touches.<br/><em>Big difference.</em></h2><div className="feature-grid">{features.map((f, i) => <article className="feature-card" key={f.title}><span className="feature-num">0{i + 1}</span><div className="feature-icon">{f.icon}</div><h3>{f.title}</h3><p>{f.text}</p><a href="https://v2.cruisethech.chat/" aria-label={`Explore ${f.title}`}>↗</a></article>)}</div></div></section>
      <section className="closing wrap" id="stories"><div className="closing-tag">YOUR NEXT GREAT CONVERSATION STARTS HERE</div><h2>Make it easy to<br/><em>say hello.</em></h2><p>Set up your space, invite your team, and be there when it counts.</p><a href="https://v2.cruisethech.chat/" className="button">Let’s get talking <span>↗</span></a><span className="closing-spark">✳</span></section>
      <footer className="footer wrap"><a className="brand" href="#top"><span className="brand-mark">•••</span><span>cruise<span className="brand-light">chat</span></span></a><span>Good chats start here. © 2026 Cruise Chat</span><a href="https://v2.cruisethech.chat/">Open Cruise Chat ↗</a></footer>

      <button className="chat-launcher" onClick={() => setChatOpen(!chatOpen)} aria-label={chatOpen ? 'Close chat' : 'Open chat'}>{chatOpen ? '×' : <><span>•••</span><small>Say hello</small></>}</button>
      {chatOpen && <div className="chat-popup"><div className="popup-head"><div className="float-avatar">C</div><div><b>Hey, welcome aboard!</b><small><i/> We’re around if you need us</small></div><button onClick={() => setChatOpen(false)} aria-label="Close chat">×</button></div>{sent ? <div className="sent-state"><span>✳</span><b>Message sent!</b><p>Someone from our team will be with you shortly.</p><button onClick={() => { setSent(false); setMessage('') }}>Send another</button></div> : <><div className="popup-greeting">Hi there 👋<br/>What can we help you with?</div><div className="popup-compose"><input value={message} onChange={e => setMessage(e.target.value)} onKeyDown={e => e.key === 'Enter' && message.trim() && setSent(true)} placeholder="Type your message…" aria-label="Type your message"/><button disabled={!message.trim()} onClick={() => setSent(true)} aria-label="Send message">➤</button></div></>}</div>}
    </main>
  )
}

export default App
