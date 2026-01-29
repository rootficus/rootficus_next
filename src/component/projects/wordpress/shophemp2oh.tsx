import NextImage from '@/component/Image/NextImage';
import Link from 'next/link';

export default function Shophem2oh() {
  return (
    <div className="slide">
      <div className="slick-slidee">
        <NextImage
          src="/images/shophem2oh.png"
          className=""
          alt="shophemp2oh"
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
            Shophe<span>mp2oh</span>
          </p>
        </div>
        <div className="explore-website">
          <Link href="https://shophemp2oh.com/" target="_blank">
            <NextImage src="/images/explore-website.png" alt="" />
          </Link>
        </div>
      </div>
    </div>
  );
}
