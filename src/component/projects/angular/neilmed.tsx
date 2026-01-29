import NextImage from '@/component/Image/NextImage';
import Link from 'next/link';

export default function NeilMed() {
  return (
    <div className="slide">
      <div className="slick-slidee">
        <NextImage src="/images/neilmed.png" className="" alt="nmsalesrep" />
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
            <span>NeilMed</span>
          </p>
        </div>
        <div className="explore-website">
          <Link href="https://nmsalesrep.com/" target="_blank">
            <NextImage src="/images/explore-website.png" alt="" />
          </Link>
        </div>
      </div>
    </div>
  );
}
