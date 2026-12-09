import { BUSINESS, img } from '../config'
import { Icon } from './Icons'

export default function Header() {
  return (
    <header>
      <nav className="nav" aria-label="Main">
        <a className="brand" href="#top">
          <img src={img('logo-mark.jpg')} alt="" />
          <span><b>KHALASI</b><small>Crane Service · Valapattanam</small></span>
        </a>
        <div className="links">
          <a href="#services">Services</a>
          <a href="#about">{BUSINESS.years} years</a>
          <a href="#work">Our work</a>
          <a href="#contact">Contact</a>
        </div>
        <a className="btn b-amber" href={`tel:${BUSINESS.phoneTel}`} aria-label={`Call ${BUSINESS.phoneShort}`}>
          <Icon name="phone" /><span>{BUSINESS.phoneShort}</span>
        </a>
      </nav>
    </header>
  )
}
