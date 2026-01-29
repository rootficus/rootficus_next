import NextImage from '@/component/Image/NextImage';
import Link from 'next/link';

export default function PartsAndPlanes() {
  return (
    <div className="slide">
      <div className="slick-slidee">
        <NextImage
          src="/images/partandplans.png"
          className=""
          alt="Root Ficus Project"
        />
        <div className="slider-content-app">
          <h5 className="app">
            <Link
              href="https://play.google.com/store/apps/details?id=com.partsandplanes"
              target="_blank"
            >
              <span>PartsAndPlanes.com - Apps on Google Play</span>
              <NextImage src="/images/google-play.png" alt="" />
            </Link>
          </h5>
        </div>
      </div>
    </div>
  );
}
