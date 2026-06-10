import './Services.css'

const services = [
  {
    category: 'Office of multiple interest content',
    title: 'Colaborative & partnership',
  },
  {
    category: 'The hanger US Air force digital experimental',
    title: 'We talk about our weight',
  },
  {
    category: 'Delta faucet content, social, digital',
    title: 'Piloting digital confidence',
  },
]

export default function Services() {
  return (
    <section className="services" id="services-list">
      {/* Decorative red squiggle */}
      <div className="services__deco" aria-hidden="true">
        <svg viewBox="0 0 200 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M10 40 C 40 10, 70 70, 100 40 S 160 10, 190 40"
            stroke="#e85c5c"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="container">
        <h2 className="services__heading">
          What we <span className="highlight-green">can</span><br />
          offer you!
        </h2>

        <ul className="services__list">
          {services.map((svc, i) => (
            <li key={i} className="services__item">
              <p className="services__category">{svc.category}</p>
              <h3 className="services__title">{svc.title}</h3>
              <a href="#" className="services__arrow" aria-label={`Learn more about ${svc.title}`}>
                <span>→</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
