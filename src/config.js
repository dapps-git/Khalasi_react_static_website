// ====== EDIT HERE ======
// All business details live in this one file.

export const BUSINESS = {
  name: 'Khalasi Crane Service',
  fullName: 'K A Hashim Khalasi Crane Service',
  place: 'Valapattanam, Kannur',
  years: 51,
  phoneDisplay: '+91 87141 98500',
  phoneShort: '87141 98500',
  phoneTel: '+918714198500',
  whatsapp: '918714198500',
  email: 'sajeerkhalasi@gmail.com',
  address: 'Khalasi House, Kadave Road P.O., Valapattanam, Kannur, Kerala 670010',
  hours: 'Open 24 hours, all days',
  youtube: 'https://youtube.com/@k.a.hashimcraneservicekannur',
  facebookName: 'Khalasi heavy lifting crane services valapatanam',
  // Paste the real Facebook page URL here when you have it
  facebookUrl: 'https://www.facebook.com/search/top?q=Khalasi%20heavy%20lifting%20crane%20services%20valapatanam',
  facebookLikes: 513,
}

// Google Business Profile (GMB) links. Paste them once the profile is verified:
//   GMB_URL: the profile's "Share" link, e.g. https://maps.app.goo.gl/xxxx
//   GMB_REVIEW_URL: the "Ask for reviews" link, e.g. https://g.page/r/xxxx/review
// While empty, the Google buttons open a Google Maps search for the business.
export const GMB_URL = ''
export const GMB_REVIEW_URL = ''

const MAPS_SEARCH = 'https://www.google.com/maps/search/?api=1&query=Khalasi+Crane+Service+Valapattanam+Kannur'
export const googleLinks = {
  view: GMB_URL || MAPS_SEARCH,
  review: GMB_REVIEW_URL || GMB_URL || MAPS_SEARCH,
  directions: GMB_URL || MAPS_SEARCH,
}

export const waLink = (text) =>
  `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(text)}`

export const SERVICES = [
  ['crane', 'Crane hire', 'Mobile cranes for lifting at homes, building sites, rooftops and factories, with an experienced operator.'],
  ['men', 'Khalasi manpower', 'Skilled Khalasi workers with 51 years of experience in rigging, lifting and careful hand shifting.'],
  ['tow', 'Towing service', 'Towing for cars, lorries and heavy vehicles anywhere around Kannur.'],
  ['rec', 'Accident and recovery', '24 hour emergency response for accidents, overturned vehicles and vehicles stuck off road.'],
  ['mach', 'Heavy machinery shifting', 'Moving generators, engines, presses and industrial plant safely, inside or between sites.'],
  ['box', 'Loading and unloading', 'Loading and unloading of heavy machinery, steel structures and equipment from trucks and trailers.'],
]

// Photos live in public/images. Add a file there and a line here to grow the gallery.
export const PHOTOS = [
  ['work-crane-recovery.jpg', 'Crane recovery and loading on site'],
  ['work-machinery-shifting.jpg', 'Heavy machinery shifting in a factory'],
  ['work-coastal-structure.jpg', 'Steel structure erection by the sea'],
  ['work-building-lift.jpg', 'Lifting work on a multi-storey building'],
  ['work-roof-truss.jpg', 'Industrial roof truss work'],
]

export const img = (f) => `${import.meta.env.BASE_URL}images/${f}`
