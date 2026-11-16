import { useState } from 'react'
import './App.css'

const features = [
  { icon: '◉', title: 'See the whole story', text: 'Know who’s on your site, what they’re looking at, and where they need a hand.' },
  { icon: '↗', title: 'Jump in at the right moment', text: 'Turn a curious visit into a real conversation with a little well-timed help.' },
  { icon: '✳', title: 'Keep every reply human', text: 'One tidy inbox for your team, with context that makes every answer feel personal.' },
]

function App() {
  const [dark, setDark] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  const path = window.location.pathname
  if (path === '/terms' || path === '/privacy' || path === '/delete-account') {
    return <InfoPage path={path} />
  }

  return (
    <main className={dark ? 'site dark' : 'site'}>
      <nav className="nav wrap">
        <a className="brand" href="#top" aria-label="Cruise Chat home"><span className="brand-mark">•••</span><span>cruise<span className="brand-light">chat</span></span></a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? '×' : '☰'}</button>
        <div className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#why" onClick={() => setMenuOpen(false)}>Why Cruise</a><a href="#features" onClick={() => setMenuOpen(false)}>What you can do</a><a href="#stories" onClick={() => setMenuOpen(false)}>For your team</a>
        </div>
        <div className="nav-actions"><StoreBadges compact /><button className="theme-toggle" onClick={() => setDark(!dark)} aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`}>{dark ? '☀' : '☾'}</button><a className="sign-in" href="https://v2.cruisethech.chat/">Log in</a><a className="button button-small" href="https://v2.cruisethech.chat/">Get started <span>↗</span></a></div>
      </nav>

      <section className="hero wrap" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><i /> THE LIVE CHAT THAT GETS IT</div>
          <h1>Good chats.<br />Great <em>momentum.</em></h1>
          <p className="hero-lede">Your visitors have questions. Your team has answers. Cruise brings them together, right when it matters.</p>
          <div className="hero-actions"><a className="button" href="https://v2.cruisethech.chat/">Start a conversation <span>↗</span></a><a className="text-link" href="#why">Take a look around <span>↓</span></a></div>
          <StoreBadges />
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
      <footer className="footer wrap"><div className="footer-brand"><a className="brand" href="#top"><span className="brand-mark">•••</span><span>cruise<span className="brand-light">chat</span></span></a><StoreBadges compact /></div><div className="footer-legal"><a href="/terms">Terms</a><a href="/privacy">Privacy</a><a href="/delete-account">Delete account</a><a href="mailto:support@cruisechat.com">support@cruisechat.com</a></div><span>Good chats start here. © 2026 Cruise Chat</span></footer>

      <button className="chat-launcher" onClick={() => setChatOpen(!chatOpen)} aria-label={chatOpen ? 'Close chat' : 'Open chat'}>{chatOpen ? '×' : <><span>•••</span><small>Say hello</small></>}</button>
      {chatOpen && <div className="chat-popup"><div className="popup-head"><div className="float-avatar">C</div><div><b>Hey, welcome aboard!</b><small><i/> We’re around if you need us</small></div><button onClick={() => setChatOpen(false)} aria-label="Close chat">×</button></div>{sent ? <div className="sent-state"><span>✳</span><b>Message sent!</b><p>Someone from our team will be with you shortly.</p><button onClick={() => { setSent(false); setMessage('') }}>Send another</button></div> : <><div className="popup-greeting">Hi there 👋<br/>What can we help you with?</div><div className="popup-compose"><input value={message} onChange={e => setMessage(e.target.value)} onKeyDown={e => e.key === 'Enter' && message.trim() && setSent(true)} placeholder="Type your message…" aria-label="Type your message"/><button disabled={!message.trim()} onClick={() => setSent(true)} aria-label="Send message">➤</button></div></>}</div>}
    </main>
  )
}

function StoreBadges({ compact = false }) {
  return <div className={compact ? 'store-badges compact' : 'store-badges'}>
    <a className="store-badge" href="https://apps.apple.com/search?term=Cruise%20Chat" target="_blank" rel="noreferrer" aria-label="Search Cruise Chat on the App Store"><svg viewBox="0 0 20 22" aria-hidden="true"><path fill="currentColor" d="M15.9 11.7c0-2.3 1.9-3.4 2-3.5a4.3 4.3 0 0 0-3.4-1.8c-1.4-.1-2.8.9-3.5.9-.7 0-1.8-.9-3-.9a4.5 4.5 0 0 0-3.8 2.3c-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2-.1 1.6-.7 3-.7s1.8.7 3.1.7c1.3 0 2-1.2 2.8-2.4a10 10 0 0 0 1.3-2.7 4 4 0 0 1-2.6-3.5ZM13.6 4.9A4.2 4.2 0 0 0 14.5 2a4.3 4.3 0 0 0-2.7 1.4 4 4 0 0 0-1 2.8 3.6 3.6 0 0 0 2.8-1.3Z"/></svg><span><small>Download on the</small><b>App Store</b></span></a>
    <a className="store-badge" href="https://play.google.com/store/search?q=Cruise%20Chat&c=apps" target="_blank" rel="noreferrer" aria-label="Search Cruise Chat on Google Play"><svg viewBox="0 0 22 24" aria-hidden="true"><path fill="#34a853" d="M2 1.5 13 12 2 22.5c-.5-.3-.8-.8-.8-1.5V3c0-.7.3-1.2.8-1.5Z"/><path fill="#4285f4" d="m14 13 3 3-12 7 9-10Z"/><path fill="#fbbc04" d="m14 11 3-3 4.2 2.5c1 .6 1 1.4 0 2L17 15l-3-4Z"/><path fill="#ea4335" d="m5 1 12 7-3 3L5 1Z"/></svg><span><small>GET IT ON</small><b>Google Play</b></span></a>
  </div>
}

function InfoPage({ path }) {
  const [submitted, setSubmitted] = useState(false)
  const isDelete = path === '/delete-account'
  const isPrivacy = path === '/privacy'
  const title = isDelete ? 'Request account deletion' : isPrivacy ? 'Privacy policy' : 'Terms of service'
  return <main className="site dark info-site"><nav className="nav wrap"><a className="brand" href="/"><span className="brand-mark">•••</span><span>cruise<span className="brand-light">chat</span></span></a><a className="button button-small" href="/">Back to home <span>↗</span></a></nav><article className="info-content wrap"><div className="section-label">CRUISE CHAT / {isDelete ? 'ACCOUNT SUPPORT' : 'LEGAL'}</div><h1>{title}</h1>{isDelete ? <><p className="info-lede">Use this form to ask us to delete your Cruise Chat account. We’ll review your request and contact you at the account email.</p><div className="approval-note"><b>Deletion timeline</b><p>After a supervisor approves your request, your account will be deleted within 30 days. We may contact you if we need to verify your request.</p></div>{submitted ? <div className="form-notice"><b>Request prepared</b><p>This page is not connected to a request service yet, so your information was not sent or saved. Contact <a href="mailto:support@cruisechat.com">support@cruisechat.com</a> to submit your request securely.</p></div> : <form className="delete-form" onSubmit={e => { e.preventDefault(); setSubmitted(true) }}><label>Account email<input required type="email" autoComplete="email" placeholder="you@company.com" /></label><label>Account password<input required type="password" autoComplete="current-password" placeholder="Your current password" /></label><label>Company name<input required type="text" autoComplete="organization" placeholder="Company name" /></label><label>Reason for leaving<textarea required rows="4" placeholder="Tell us why you’re requesting deletion" /></label><p className="form-hint">Your password is shown here only to illustrate the request form. This page does not transmit credentials. For security, submit deletion requests by contacting support until a secure request service is connected.</p><button className="button" type="submit">Review deletion request <span>↗</span></button></form>}</> : isPrivacy ? <><p className="info-lede">This draft explains how Cruise Chat handles information when you use our website and chat service.</p><h2>Information you provide</h2><p>We may receive information you submit when creating or managing an account, contacting support, or using chat features. This can include contact details, account details, and the messages you choose to send.</p><h2>How information is used</h2><p>We use information to provide and maintain Cruise Chat, respond to support requests, protect the service, and meet legal obligations. We do not sell personal information.</p><h2>Retention and deletion</h2><p>We keep information for as long as needed to operate the service and meet legal requirements. You can request account deletion from our <a href="/delete-account">account deletion page</a>. Following supervisor approval, deletion is completed within 30 days.</p><h2>Contact</h2><p>Questions about privacy? Email <a href="mailto:support@cruisechat.com">support@cruisechat.com</a>.</p></> : <><p className="info-lede">These terms apply when you access or use Cruise Chat.</p><h2>Using Cruise Chat</h2><p>You agree to use the service lawfully, keep your account details secure, and not disrupt the service or other users. You are responsible for activity under your account.</p><h2>Your content</h2><p>You retain rights to content you submit. You give Cruise Chat permission to process that content as needed to provide the service and support your conversations.</p><h2>Availability and changes</h2><p>We work to keep Cruise Chat available and useful, but features may change or be interrupted. We may update these terms as the service evolves.</p><h2>Account closure and contact</h2><p>You may request account deletion through our <a href="/delete-account">account deletion page</a>. Following supervisor approval, deletion is completed within 30 days. Questions can be sent to <a href="mailto:support@cruisechat.com">support@cruisechat.com</a>.</p></>}<p className="legal-updated">Last updated: November 16, 2026</p></article><footer className="footer wrap"><a className="brand" href="/"><span className="brand-mark">•••</span><span>cruise<span className="brand-light">chat</span></span></a><div className="footer-legal"><a href="/terms">Terms</a><a href="/privacy">Privacy</a><a href="/delete-account">Delete account</a><a href="mailto:support@cruisechat.com">support@cruisechat.com</a></div></footer></main>
}

export default App
