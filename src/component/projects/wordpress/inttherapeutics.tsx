import NextImage from '@/component/Image/NextImage';
import Link from 'next/link';

export default function IntegrativeTherapeutics() {
  return (
    <div className="slide">
      <div className="slick-slidee">
        <NextImage
          src="/images/integrative.png"
          className=""
          alt="inttherapeutics"
        />
        <div className="slider-content">
          <h5 className="website">
            <span className="icon">
              <NextImage
                src="/images/wordpress-icon.png"
                alt="Rootficus Project"
              />
            </span>{' '}
            WordPress Project
          </h5>
          <p className="web-name">
            Integrative Therapeutics, <span>LLC</span>
          </p>
        </div>
        <div className="explore-website">
          <Link href="https://www.inttherapeutics.com/" target="_blank">
            <NextImage src="/images/explore-website.png" alt="" />
          </Link>
        </div>
      </div>
    </div>
  );
}
