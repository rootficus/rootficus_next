import NextImage from '@/component/Image/NextImage';
import Link from 'next/link';

export default function StreamHomeLoan() {
  return (
    <div className="slide">
      <div className="slick-slidee">
        <NextImage
          src="/images/StreamHomeLoan.png"
          className=""
          alt="streamhomeloan"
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
            <span>Stream Home Loan</span>
          </p>
        </div>
        <div className="explore-website">
          <Link href="https://streamhomeloan.com/" target="_blank">
            <NextImage src="/images/explore-website.png" alt="" />
          </Link>
        </div>
      </div>
    </div>
  );
}
