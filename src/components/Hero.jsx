import './Hero.css'

import purpleShape from '../assets/images/purple-shape.svg'
import heroLine1 from '../assets/images/hero-line-1.svg'
import heroLine2 from '../assets/images/hero-line-2.svg'

const avatars = [
  { src: '/src/assets/images/hero1.png', alt: 'Team member 1', cls: 'avatar--pos1' },
  { src: '/src/assets/images/hero2.png', alt: 'Team member 2', cls: 'avatar--pos2' },
  { src: '/src/assets/images/hero3.png', alt: 'Team member 3', cls: 'avatar--pos3' },
  { src: '/src/assets/images/hero4.png', alt: 'Team member 4', cls: 'avatar--pos4' },
  { src: '/src/assets/images/hero5.png', alt: 'Team member 5', cls: 'avatar--pos5' },
  { src: '/src/assets/images/hero6.png', alt: 'Team member 6', cls: 'avatar--pos6' },
]

export default function Hero() {
  return (
    <section className="hero" id="home">

      {/* Left decorative line */}
      <img
        src={heroLine1}
        alt=""
        className="hero__line hero__line--left"
      />

      {/* Top decorative line */}
      <img
        src={heroLine2}
        alt=""
        className="hero__line hero__line--top"
      />

      {/* Purple shape */}
      <img
        src={purpleShape}
        alt=""
        className="hero__shape--purple"
      />

      <div className="container hero__inner">
        <div className="hero__text">
          <h1 className="hero__heading">
            The <span className="underline-deco">thinkers</span> and
            <br />
            doers were <span className="highlight-pink">changing</span>
            <br />
            the <span className="highlight-green">status</span> Quo with
          </h1>

          <p className="hero__sub">
            We are a team of strategists, designers, communicators,
            researchers. Together, we believe that progress only happens
            when you refuse to play things safe.
          </p>
        </div>

        <div className="hero__avatars" aria-label="Team members">
          {avatars.map((av, i) => (
            <div key={i} className={`hero__avatar ${av.cls}`}>
              <img src={av.src} alt={av.alt} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}