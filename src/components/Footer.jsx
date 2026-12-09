import { BUSINESS } from '../config'

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>© {new Date().getFullYear()} {BUSINESS.fullName}, {BUSINESS.place}. Since {BUSINESS.years} years.</span>
        <span>
          <a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phoneDisplay}</a> · <a href={BUSINESS.youtube} target="_blank" rel="noopener">YouTube</a>
        </span>
      </div>
    </footer>
  )
}
