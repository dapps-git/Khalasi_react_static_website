import { useEffect, useState } from 'react'
import { BUSINESS, img, waLink } from '../config'
import { WhatsAppIcon } from './Icons'

// Floating WhatsApp button. The chat pop-up opens by itself once per visit after 4 seconds.
export default function WhatsAppWidget() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let shown = false
    try { shown = sessionStorage.getItem('waShown') === '1' } catch { /* storage blocked */ }
    if (shown) return
    const t = setTimeout(() => {
      setOpen(true)
      try { sessionStorage.setItem('waShown', '1') } catch { /* storage blocked */ }
    }, 4000)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      <div className={`wa-pop${open ? '' : ' closed'}`} role="dialog" aria-label="Chat on WhatsApp" aria-hidden={!open}>
        <header>
          <img src={img('logo-mark.jpg')} alt="" />
          <span><b>{BUSINESS.name}</b><small>Open 24 hours</small></span>
          <button className="wa-x" onClick={() => setOpen(false)} aria-label="Close">×</button>
        </header>
        <div className="msg">Hello! Need a crane, towing or Khalasi workers? Send us a message on WhatsApp.</div>
        <a className="btn b-wa" href={waLink('Hello Khalasi Crane Service, I need help with a lifting job')} target="_blank" rel="noopener">
          <WhatsAppIcon />Start chat
        </a>
      </div>
      <div className="wa-float">
        <button className="wa-btn" onClick={() => setOpen((o) => !o)} aria-label="Chat on WhatsApp" aria-expanded={open}>
          <WhatsAppIcon />
        </button>
      </div>
    </>
  )
}
