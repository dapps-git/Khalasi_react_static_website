import { BUSINESS } from '../config'

export default function Legacy() {
  const y = BUSINESS.years
  return (
    <section className="band legacy" id="about">
      <div className="wrap">
        <div className="big51">{y}<small>years of service</small></div>
        <div>
          <h2>Since {y} years, Valapattanam's crane family</h2>
          <p>{BUSINESS.fullName} grew from the traditional Khalasi trade, the skilled workers who move what machines alone cannot. For {y} years we have lifted, shifted and recovered for the people and industries of Kannur.</p>
          <p>Every job gets experienced Khalasi workers, the right crane for the load and careful planning before anything leaves the ground.</p>
          <div className="facts">
            <div><b>{y} yrs</b><span>Experience in heavy lifting</span></div>
            <div><b>24 × 7</b><span>Accident and emergency response</span></div>
            <div><b>{BUSINESS.facebookLikes}</b><span>Likes on our Facebook page</span></div>
          </div>
        </div>
      </div>
    </section>
  )
}
