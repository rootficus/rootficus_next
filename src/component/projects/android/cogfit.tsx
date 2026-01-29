import NextImage from '@/component/Image/NextImage';
import Link from 'next/link';

export default function CogFit() {
  return (
    <div className="slide">
      <div className="slick-slidee">
        <NextImage
          src="/images/cogfit.png"
          className=""
          alt="Rootficus Project"
        />
        <div className="slider-content-app">
          <h5 className="app">
            <Link
              href="https://play.google.com/store/apps/details?id=com.cogfit"
              target="_blank"
            >
              <span>CogFit - Apps on Google Play</span>
              <NextImage src="/images/google-play.png" alt="" />
            </Link>
          </h5>
        </div>
      </div>
    </div>
  );
}
