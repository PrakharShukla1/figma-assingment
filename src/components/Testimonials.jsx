import './Testimonials.css'

const sideAvatars = [
  { src: '/src/assets/images/customer2.png', alt: 'Customer 2', cls: 'testimonials__side-avatar--1' },
  { src: '/src/assets/images/customer3.png', alt: 'Customer 3', cls: 'testimonials__side-avatar--2' },
  { src: '/src/assets/images/customer4.png', alt: 'Customer 4', cls: 'testimonials__side-avatar--3' },
]

const rightAvatars = [
  { src: '/src/assets/images/customer5.png', alt: 'Customer 5', cls: 'testimonials__right-avatar--1' },
  { src: '/src/assets/images/customer6.png', alt: 'Customer 6', cls: 'testimonials__right-avatar--2' },
  { src: '/src/assets/images/customer7.png', alt: 'Customer 7', cls: 'testimonials__right-avatar--3' },
]

export default function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="container testimonials__inner">

        {/* Left floating avatars */}
        <div className="testimonials__side-avatars" aria-hidden="true">
          {sideAvatars.map((av, i) => (
            <div key={i} className={`testimonials__side-avatar ${av.cls}`}>
              <img src={av.src} alt={av.alt} loading="lazy" />
            </div>
          ))}
        </div>

        {/* Center content */}
        <div className="testimonials__content">
          <h2 className="testimonials__heading">
            What our customer<br />
            says <span className="underline-deco">About Us</span>
          </h2>

          <blockquote className="testimonials__quote">
            <span className="testimonials__quote-marks" aria-hidden="true">"</span>
            <p>
              Elementum delivered the site with in the timeline as they requested.
              In the end, the client found a 50% increase in traffic with in days
              since its launch. They also had an impressive ability to use technologies
              that the company hasn't used, which have also proved to be easy to use
              and reliable.
            </p>
            <span className="testimonials__quote-marks testimonials__quote-marks--close" aria-hidden="true">"</span>
          </blockquote>
        </div>

        {/* Right floating avatars */}
        <div className="testimonials__right-avatars" aria-hidden="true">
          {rightAvatars.map((av, i) => (
            <div key={i} className={`testimonials__right-avatar ${av.cls}`}>
              <img src={av.src} alt={av.alt} loading="lazy" />
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
