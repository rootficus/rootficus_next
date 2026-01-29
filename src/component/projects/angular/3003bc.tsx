import NextImage from '@/component/Image/NextImage';
import Link from 'next/link';

export default function BC3003() {
  return (
    <div className="slide">
      <div className="slick-slidee">
        <NextImage src="/images/3003bc.png" className="" alt="3003BC" />
        <div className="slider-content">
          <h5 className="website">
            <span className="icon">
              <NextImage
                src="/images/angular-logo.png"
                alt="Rootficus Project"
              />
            </span>{' '}
            Angular Project
          </h5>
          <p className="web-name">
            <span>3003BC</span>
          </p>
        </div>
        <div className="explore-website">
          <Link href="https://www.3003bc.com/" target="_blank">
            <NextImage src="/images/explore-website.png" alt="" />
          </Link>
        </div>
      </div>
    </div>
  );
}
