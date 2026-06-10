import './Progress.css'

export default function Progress() {
  return (
    <section className="progress" id="services">
      {/* Decorative squiggle line */}
      <div className="progress__squiggle" aria-hidden="true">
        <svg viewBox="0 0 300 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M10 60 C 50 20, 100 100, 150 60 S 250 20, 290 60"
            stroke="#e85c5c"
            strokeWidth="2"
            fill="none"
          />
        </svg>
      </div>

      <div className="container progress__inner">
        {/* Left image with triangles */}
        <div className="progress__image-wrap">
          <div className="progress__img-frame">
            <img
              src="/src/assets/images/team.png"
              alt="Team working together at laptops"
              className="progress__img"
              loading="lazy"
            />
          </div>
          <div className="progress__tri progress__tri--top" aria-hidden="true"></div>
          <div className="progress__tri progress__tri--bottom" aria-hidden="true"></div>
        </div>

        {/* Right text */}
        <div className="progress__content">
          <h2 className="progress__heading">
            See how we can<br />
            help you progress
          </h2>
          <p className="progress__body">
            We add a layer of fearless insights and action that allows change
            makers to accelerate their progress in areas such as brand, design,
            digital, comms and social research.
          </p>
          <a href="#" className="read-more-link">
            Read more <span aria-hidden="true">›</span>
          </a>
        </div>
      </div>
    </section>
  )
}
