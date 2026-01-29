import NextImage from '@/component/Image/NextImage';
import Link from 'next/link';

export default function PrayerTimesandQibla() {
  return (
    <div className="slide">
      <div className="slick-slidee">
        <NextImage
          src="/images/prayertime.png"
          className=""
          alt="Root Ficus Project"
        />
        <div className="slider-content-app">
          <h5 className="app">
            <Link
              href="https://play.google.com/store/apps/details?id=com.reworewo.prayertimes"
              target="_blank"
            >
              <span>Prayer Times and Qibla - Apps on Google Play</span>
              <NextImage src="/images/google-play.png" alt="" />
            </Link>
          </h5>
        </div>
      </div>
    </div>
  );
}
