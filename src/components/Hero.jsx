import './Hero.css'

import purpleShape from '../assets/images/purple-shape.svg'
import heroLine1 from '../assets/images/hero-line-1.svg'
import heroLine2 from '../assets/images/hero-line-2.svg'

import hero1 from '../assets/images/hero1.png'
import hero2 from '../assets/images/hero2.png'
import hero3 from '../assets/images/hero3.png'
import hero4 from '../assets/images/hero4.png'
import hero5 from '../assets/images/hero5.png'
import hero6 from '../assets/images/hero6.png'

const avatars = [
  { src: hero1, alt: 'Team member 1', cls: 'avatar--pos1' },
  { src: hero2, alt: 'Team member 2', cls: 'avatar--pos2' },
  { src: hero3, alt: 'Team member 3', cls: 'avatar--pos3' },
  { src: hero4, alt: 'Team member 4', cls: 'avatar--pos4' },
  { src: hero5, alt: 'Team member 5', cls: 'avatar--pos5' },
  { src: hero6, alt: 'Team member 6', cls: 'avatar--pos6' },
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