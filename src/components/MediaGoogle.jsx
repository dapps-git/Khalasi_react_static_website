import { BUSINESS, googleLinks } from '../config'
import { GoogleIcon, Icon } from './Icons'

export default function MediaGoogle() {
  return (
    <section className="band" style={{ background: 'var(--bg2)' }}>
      <div className="wrap duo">
        <div className="panel yt">
          <div className="logo"><Icon name="play" width="26" height="26" style={{ color: '#fff' }} /></div>
          <h3>Watch us at work on YouTube</h3>
          <p>Videos of our crane lifts, machinery shifting and recovery jobs on the K A Hashim Crane Service Kannur channel.</p>
          <a className="btn b-amber" href={BUSINESS.youtube} target="_blank" rel="noopener">Open YouTube channel</a>
        </div>
        <div className="panel gm">
          <GoogleIcon style={{ width: 40, height: 40 }} />
          <h3>Find us on Google</h3>
          <div className="stars" aria-hidden="true">★★★★★</div>
          <p>See our Google Business Profile, get directions to Valapattanam, or leave a review after your job.</p>
          <div className="cta">
            <a className="btn" href={googleLinks.view} target="_blank" rel="noopener">View on Google</a>
            <a className="btn alt" href={googleLinks.review} target="_blank" rel="noopener">Write a review</a>
          </div>
        </div>
      </div>
    </section>
  )
}
