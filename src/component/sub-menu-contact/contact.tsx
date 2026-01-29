import NextImage from '../Image/NextImage';

export default function SubMenuContact({}) {
  return (
    <div className="sub-menu-contact">
      <div className="phone">
        <div>
          <NextImage src="/images/phone-icon.png" alt="Rootficus Contact" />
        </div>
        <div>
          <a className="sub-nav-link" href="tel:9056914105">
            +91 9056914105
          </a>
        </div>
      </div>
      <div className="email">
        <div>
          <NextImage src="/images/email-icon.png" alt="Rootficus Email" />
        </div>
        <div>
          <a className="sub-nav-link" href="mailto:support@rootficus.com">
            support@rootficus.com
          </a>
        </div>
      </div>
    </div>
  );
}
