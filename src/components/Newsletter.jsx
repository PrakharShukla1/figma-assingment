import './Newsletter.css'
import Footer from './Footer'
import purpleShape from '../assets/images/purple-shape.svg'

export default function Newsletter() {
  return (
    <section className="newsletter" id="newsletter">

      {/* Purple decorative shape */}
      <img
  src={purpleShape}
  alt=""
  className="newsletter__purple-shape"
/>

      <div className="container newsletter__inner">

        <h2 className="newsletter__heading">
          Subscribe to
          <br />
          our newsletter
        </h2>

        <p className="newsletter__sub">
          To make your stay special and even more memorable
        </p>

        <form
          className="newsletter__form"
          onSubmit={(e) => e.preventDefault()}
        >
          <button
            type="submit"
            className="btn-primary"
          >
            Subscribe Now
          </button>
        </form>

        {/* Footer inside newsletter section */}
        <Footer />

      </div>

    </section>
  )
}