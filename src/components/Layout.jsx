import { useState } from 'react'
import { Menu, X, ScanLine } from 'lucide-react'
import { siteContent as c } from '../data/siteContent'

export function Brand() {
  return <a href="#top" aria-label="FLOW home"><img className="brand" src={c.brand.logo} alt={c.brand.name} width="430" height="162" /></a>
}

export function Header() {
  const [open, setOpen] = useState(false)
  return <header onKeyDown={e => { if (e.key === 'Escape' && open) { setOpen(false); document.getElementById('menu-toggle').focus() } }}>
    <div className="wrap navrow"><Brand />
      <button id="menu-toggle" className="menubtn" aria-expanded={open} aria-controls="main-nav" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      <nav id="main-nav" aria-label="Main navigation" className={open ? 'navlinks open' : 'navlinks'}>{c.navigation.map(([label, url]) => <a key={url} href={url} onClick={() => setOpen(false)}>{label}</a>)}</nav>
      <a className="btn nav-action" href="#demo"><ScanLine size={17}/>{c.navAction}</a>
    </div></header>
}

export function Kicker({ children }) {
  return <div className="kicker"><span aria-hidden="true"/>{children}</div>
}

export function Footer() {
  return <footer><div className="wrap"><div className="footer-main"><div><Brand/><p>{c.brand.positioning}</p></div><nav aria-label="Footer navigation">{c.navigation.map(([label, url]) => <a key={url} href={url}>{label}</a>)}</nav></div><small>© {new Date().getFullYear()} {c.brand.name}</small></div></footer>
}
