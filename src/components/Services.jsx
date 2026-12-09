import { SERVICES } from '../config'
import { Icon } from './Icons'

export default function Services() {
  return (
    <section className="band" id="services">
      <div className="wrap">
        <h2>What we do</h2>
        <p className="lede">Heavy lifting and recovery work for homes, factories, construction sites and roads in and around Kannur.</p>
        <div className="grid">
          {SERVICES.map(([icon, title, text]) => (
            <article className="card" key={title}>
              <div className="ic"><Icon name={icon} /></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
