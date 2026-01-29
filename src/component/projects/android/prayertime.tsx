import NextImage from '@/component/Image/NextImage';
import Link from 'next/link';

export default function PrayerTimes() {
  return (
    <div className="slide">
      <div className="slick-slidee">
        <NextImage
          src="/images/PrayerTimes.png"
          className=""
          alt="Rootficus Project"
        />
        <div className="slider-content-app">
          <h5 className="app">
            <Link
              href="https://play.google.com/store/apps/details?id=com.zeedev.islamprayertime"
              target="_blank"
            >
              <span>Prayer Times - Apps on Google Play</span>
              <NextImage src="/images/google-play.png" alt="" />
            </Link>
          </h5>
        </div>
      </div>
    </div>
  );
}
