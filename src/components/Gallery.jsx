import { useEffect, useRef, useState } from 'react'
import { PHOTOS, img } from '../config'

export default function Gallery() {
  const track = useRef(null)
  const dlg = useRef(null)
  const [open, setOpen] = useState(null)

  const step = (d) => {
    const f = track.current?.querySelector('figure')
    if (f) track.current.scrollBy({ left: d * (f.offsetWidth + 16), behavior: 'smooth' })
  }

  useEffect(() => {
    const d = dlg.current
    if (!d) return
    if (open && !d.open) d.showModal?.()
    if (!open && d.open) d.close()
  }, [open])

  return (
    <section className="band" id="work">
      <div className="wrap">
        <div className="ghead">
          <div><h2>Our work</h2><p className="lede">Real jobs by our team. Tap a photo to enlarge it.</p></div>
          <div className="arrows">
            <button onClick={() => step(-1)} aria-label="Previous photo">←</button>
            <button onClick={() => step(1)} aria-label="Next photo">→</button>
          </div>
        </div>
        <div
          className="track" ref={track} tabIndex={0} aria-label="Photo gallery"
          onKeyDown={(e) => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1) }}
        >
          {PHOTOS.map(([file, caption]) => (
            <figure key={file}>
              <img src={img(file)} alt={caption} loading="lazy" onClick={() => setOpen([file, caption])} />
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
      <dialog ref={dlg} onClose={() => setOpen(null)} onClick={(e) => { if (e.target === dlg.current) setOpen(null) }}>
        <button onClick={() => setOpen(null)} aria-label="Close">×</button>
        {open && <><img src={img(open[0])} alt={open[1]} /><p>{open[1]}</p></>}
      </dialog>
    </section>
  )
}
