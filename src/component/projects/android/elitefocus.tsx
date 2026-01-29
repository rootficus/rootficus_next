import NextImage from '@/component/Image/NextImage';
import Link from 'next/link';

export default function EliteFOCUS() {
  return (
    <div className="slide">
      <div className="slick-slidee">
        <NextImage
          src="/images/elite-focus.png"
          className=""
          alt="Root Ficus"
        />
        <div className="slider-content-app">
          <h5 className="app">
            <Link
              href="https://play.google.com/store/apps/details?id=com.elitefocus"
              target="_blank"
            >
              <span> Elite FOCUS - Apps on Google Play</span>
              <NextImage src="/images/google-play.png" alt="" />
            </Link>
          </h5>
        </div>
      </div>
    </div>
  );
}
