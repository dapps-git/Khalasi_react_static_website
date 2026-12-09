import { BUSINESS, img, waLink } from '../config'
import { Icon, WhatsAppIcon } from './Icons'

export default function Hero() {
  return (
    <section className="hero">
      <img src={img('work-crane-recovery.jpg')} alt="Khalasi cranes recovering a heavy vehicle on site" />
      <div className="wrap">
        <div>
          <span className="tag"><i></i>Open 24 hours · Emergency ready</span>
          <h1>{BUSINESS.name}<span>{BUSINESS.fullName}, {BUSINESS.place}</span></h1>
          <p>Cranes, skilled Khalasi workers, towing, vehicle recovery and heavy machinery shifting across Kannur. One call and our team is on the way, day or night.</p>
          <div className="cta">
            <a className="btn b-amber" href={`tel:${BUSINESS.phoneTel}`}><Icon name="phone" />Call {BUSINESS.phoneDisplay}</a>
            <a className="btn b-wa" href={waLink('Hello Khalasi Crane Service, I need a crane')} target="_blank" rel="noopener"><WhatsAppIcon />WhatsApp us</a>
          </div>
        </div>
        <div className="plate" role="img" aria-label={`Since ${BUSINESS.years} years`}>
          <small>Trusted in Kannur</small>
          <strong>{BUSINESS.years}</strong>
          <em>Years of experience</em>
          <p>Khalasi heavy lifting and crane work from Valapattanam, Kannur.</p>
        </div>
      </div>
    </section>
  )
}
