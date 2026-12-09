import { BUSINESS, googleLinks, img } from '../config'
import { Icon } from './Icons'

export default function Contact() {
  const rows = [
    ['phone', 'Phone and WhatsApp', <a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phoneDisplay}</a>],
    ['mail', 'Email', <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>],
    ['pin', 'Address', BUSINESS.address],
    ['clock', 'Hours', BUSINESS.hours],
    ['fb', 'Facebook', <a href={BUSINESS.facebookUrl} target="_blank" rel="noopener">{BUSINESS.facebookName}</a>],
  ]
  return (
    <section className="band contact" id="contact">
      <div className="wrap">
        <div>
          <h2>Need a crane now?</h2>
          <p className="lede">Call or WhatsApp any time. Send a photo of the load or the location and we will tell you what is needed.</p>
          <ul className="rows">
            {rows.map(([icon, label, value]) => (
              <li key={label}><Icon name={icon} /><span><b>{label}</b>{value}</span></li>
            ))}
          </ul>
        </div>
        <div className="map">
          <img src={img('work-machinery-shifting.jpg')} alt="" />
          <div>
            <h3>Valapattanam, Kannur</h3>
            <p>We cover Kannur district and nearby areas for lifting, shifting, towing and recovery.</p>
            <a className="btn b-amber" href={googleLinks.directions} target="_blank" rel="noopener">Get directions</a>
          </div>
        </div>
      </div>
    </section>
  )
}
