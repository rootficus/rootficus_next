// components/SliderOurSuccess.tsx
import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Link from 'next/link';
import Shophem2oh from '../projects/wordpress/shophemp2oh';
import PrayerTimesandQibla from '../projects/android/prayer-times-and-qibla';
import IntegrativeTherapeutics from '../projects/wordpress/inttherapeutics';
import PartsAndPlanes from '../projects/android/partsandplanes';
import StreamHomeLoan from '../projects/wordpress/streamhomeloan';
import BC3003 from '../projects/angular/3003bc';
import EliteFOCUS from '../projects/android/elitefocus';
import NeilMed from '../projects/angular/neilmed';
import PrayerTimes from '../projects/android/prayertime';
import NationalDental from '../projects/next-js/nationaldental';
import CogFit from '../projects/android/cogfit';
import GlobalImaging from '../projects/next-js/globalimagingusa';
import BlephEX from '../projects/next-js/bleph-ex';
import Swipeby from '../projects/android/swipeby';
import NextImage from '../Image/NextImage';

export default function SliderOurSuccess() {
  const settings = {
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    swipe: true,
    swipeToSlide: true,
    autoplaySpeed: 2000,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <section className="our-success">
      <div className="container">
        <div className="content">
          <h2>
            Our Successes{' '}
            <span>
              <NextImage src="/images/arrow-down.svg" alt="" />
            </span>
          </h2>
          <p>
            We Craft Unforgettable Digital Journeys, Covering Everything from
            Product Creation to Process Enhancement. We're dedicated to
            designing and building digital solutions and helping shape the teams
            and workflows that drive them to success.
          </p>
        </div>
        <div className="our-success-slider">
          <Slider {...settings}>
            <Shophem2oh />

            <PrayerTimesandQibla />

            <IntegrativeTherapeutics />

            <PartsAndPlanes />

            <StreamHomeLoan />

            <Swipeby />

            <BC3003 />

            <EliteFOCUS />

            <NeilMed />

            <PrayerTimes />

            <NationalDental />

            <CogFit />

            <GlobalImaging />

            <BlephEX />
          </Slider>
        </div>
      </div>
    </section>
  );
}
