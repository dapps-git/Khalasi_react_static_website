import { BUSINESS } from '../config'
import { Icon } from './Icons'

export default function QuickBar() {
  return (
    <section className="quick" aria-label="Quick contact">
      <div className="wrap">
        <a href={`tel:${BUSINESS.phoneTel}`}><Icon name="phone" /><span><b>{BUSINESS.phoneDisplay}</b>Call or WhatsApp</span></a>
        <div><Icon name="clock" /><span><b>Open 24 hours</b>All 7 days</span></div>
        <div><Icon name="pin" /><span><b>Valapattanam</b>Kannur, Kerala</span></div>
        <div><Icon name="shield" /><span><b>Since {BUSINESS.years} years</b>Experienced crew</span></div>
      </div>
    </section>
  )
}
