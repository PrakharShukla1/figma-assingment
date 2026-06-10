import './Footer.css'

const footerColumns = [
  {
    heading: 'Company',
    links: ['Home', 'Studio', 'Services', 'Blog'],
  },
  {
    heading: 'Terms & Policies',
    links: ['Privacy Policy', 'Terms & Conditions', 'License', 'Accessibility'],
  },
  {
    heading: 'Follow Us',
    links: ['Instagram', 'LinkedIn', 'YouTube', 'Twitter'],
  },
  {
    heading: 'Terms & Policies',
    isContact: true,
    address: '1898a Fplace de, STE 20 Chicago, IL 63847',
    phone: '(123) 456-789-000',
    email: 'info@elementum.com',
  },
]

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer__grid">
          {footerColumns.map((col, i) => (
            <div key={i} className="footer__col">
              <h4 className="footer__col-heading">{col.heading}</h4>
              {col.isContact ? (
                <address className="footer__address">
                  <p>{col.address}</p>
                  <a href={`tel:${col.phone}`}>{col.phone}</a>
                  <a href={`mailto:${col.email}`}>{col.email}</a>
                </address>
              ) : (
                <ul className="footer__links">
                  {col.links.map(link => (
                    <li key={link}>
                      <a href="#" className="footer__link">{link}</a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        <div className="footer__bottom">
          <p>©2021 Elementum. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
