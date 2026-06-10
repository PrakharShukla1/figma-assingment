import './About.css'

export default function About() {
  return (
    <section className="about" id="studio">
      {/* Decorative pink blob */}
      <div className="about__blob" aria-hidden="true"></div>

      <div className="container about__inner">
        {/* Left text column */}
        <div className="about__content">
          <h2 className="about__heading">
            <span className="underline-deco">Tomorrow</span> should<br />
            be better than <span className="highlight-green">today</span>
          </h2>
          <p className="about__body">
            We are a team of strategists, designers, communicators, researchers.
            Together, we believe that progress only happens when you refuse
            to play things safe.
          </p>
          <a href="#" className="read-more-link">
            Read more <span aria-hidden="true">›</span>
          </a>
        </div>

        {/* Right image */}
        <div className="about__image-wrap">
          <div className="about__img-frame">
            <img
              src="/src/assets/images/meeting.png"
              alt="Team meeting and collaboration"
              className="about__img"
              loading="lazy"
            />
          </div>
          {/* Coral triangle decorations */}
          <div className="about__tri about__tri--lg" aria-hidden="true"></div>
          <div className="about__tri about__tri--sm" aria-hidden="true"></div>
        </div>
      </div>
    </section>
  )
}
