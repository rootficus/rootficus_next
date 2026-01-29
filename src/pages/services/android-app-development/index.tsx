import { Header } from '@/layout/header';
import { Footer } from '@/layout/footer';
import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

import Head from 'next/head';
import FormTestimonial from '@/component/form/form';
import Blogs from '@/component/blogs/blogs';
import OurTeam from '@/component/our-team/our-team';
import FrequentlyAsk from '@/component/frequently-ask/frequently-ask';
import Achievements from '@/component/achievements/achievements';
import Breadcrumbs from '@/component/Breadcrumb/breadcrumb';
import Technology from '@/component/technology/technology';
import PrayerTimesandQibla from '@/component/projects/android/prayer-times-and-qibla';
import PartsAndPlanes from '@/component/projects/android/partsandplanes';
import Swipeby from '@/component/projects/android/swipeby';
import EliteFOCUS from '@/component/projects/android/elitefocus';
import PrayerTimes from '@/component/projects/android/prayertime';
import CogFit from '@/component/projects/android/cogfit';
import NextImage from '@/component/Image/NextImage';

export default function AndroidAppDevelopment({ ...props }) {
  const settings = {
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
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

  const breadcrumbs: any = {
    parentFolder: 'Services',
    parentFolderLink: '/android-app-development',
    title: 'Android App Development',
  };
  return (
    <>
      <Head>
        <title>
          Android App Development | Rootficus Information Technology
        </title>
        <meta
          name="description"
          content="Discover expert Android app development services at Rootficus Information Technology. Transform your ideas into innovative and user-friendly mobile applications."
        />

        <meta
          property="og:title"
          content="Android App Development | Rootficus Information Technology"
        />
        <meta
          property="og:alternate:title"
          content="Top Android App Development Firm"
        />
        <meta
          property="og:alternate:title"
          content="Expert Android App Developers"
        />
        <meta
          property="og:alternate:title"
          content="Best Android App Development Company"
        />
        <meta
          property="og:alternate:title"
          content="Innovative Mobile App Solutions"
        />
        <meta
          property="og:alternate:title"
          content="Custom Android App Development"
        />
        <meta
          property="og:description"
          content="Discover expert Android app development services at Rootficus Information Technology. Transform your ideas into innovative and user-friendly mobile applications."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:site_name"
          content="Rootficus Information Technology"
        />
        <meta
          property="og:url"
          content="https://www.rootficus.com/android-app-development"
        />
        <meta
          property="og:image"
          content="https://www.rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@rootficusIT" />
        <meta name="twitter:creator" content="@rootficus" />
        <meta
          name="twitter:title"
          content="Android App Development | Rootficus Information Technology"
        />
        <meta
          name="twitter:description"
          content="Discover expert Android app development services at Rootficus Information Technology. Transform your ideas into innovative and user-friendly mobile applications."
        />
        <meta
          name="twitter:image"
          content="https://www.rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta name="linkedin:card" content="summary_large_image" />
        <meta name="linkedin:site" content="@rootficus" />
        <meta name="linkedin:creator" content="@rootficus" />
        <meta
          name="linkedin:title"
          content="Android App Development | Rootficus Information Technology"
        />
        <meta
          name="linkedin:description"
          content="Discover expert Android app development services at Rootficus Information Technology. Transform your ideas into innovative and user-friendly mobile applications."
        />
        <meta
          name="linkedin:image"
          content="https://www.rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta
          name="keywords"
          content="android app development, mobile app development, android app developers, innovative apps, Rootficus Information Technology"
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="canonical"
          href="https://www.rootficus.com/android-app-development"
        />
        <link
          rel="icon"
          href="/images/NEW-FAVICON-RF.png"
          type="image/x-icon"
        />
        <link
          rel="shortcut icon"
          href="/images/NEW-FAVICON-RF.png"
          type="image/x-icon"
        />
      </Head>

      <Header></Header>

      <div className="android-app-development">
        <section className="rf-development-banner">
          <div className="container">
            <div className="row align-items-center justify-content-end">
              <div className="col-xl-6">
                <div className="content">
                  <Breadcrumbs obj={breadcrumbs}></Breadcrumbs>
                  <h2>
                    India’s <span>Leading</span> Android App Development{' '}
                    <span>Firm</span>
                  </h2>
                  <p>
                    Our Android application development company creates
                    enterprise-grade, user friendly, and impactful iOS apps by
                    using ‘state of the art’ technologies that perfectly
                    facilitate the digital transformation of enterprises.
                  </p>
                  <div className="banner-btn">
                    <a href="#form">
                      Consult Our Android Team{' '}
                      <NextImage src="/images/Arrow - Right.png" alt="" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="team-success-bg">
          <section className="deploy-adroid-team">
            <div className="container">
              <div className="head-content">
                <h2>
                  Deploy Android Team with <span>Specific Skill Set</span>
                </h2>
                <p>
                  At RootFicus, we can assist you in finding the best custom
                  software developer match. To understand and value your
                  company's fundamental needs and create solutions in line with
                  those needs, you need a trustworthy specialist, and we offer
                  you the opportunity to handpick the best software specialists
                  from our giant pool of talented software developers carrying
                  immense experience in specific technologies listed below:{' '}
                </p>
              </div>
              <div className="team-skills">
                <div className="row">
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Java.png" alt="Java" />
                      </div>
                      <div className="skill-name">
                        <h3>Java</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Kotlin.png" alt="Kotlin" />
                      </div>
                      <div className="skill-name">
                        <h3>Kotlin</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Android-Studio.png"
                          alt="Android Studio"
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Android Studio</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Android-SDK.png"
                          alt="Android SDK"
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Android SDK</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/XML.png" alt="XML" />
                      </div>
                      <div className="skill-name">
                        <h3>XML</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Material-Design.png"
                          alt="Material Design"
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Material Design</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/SQLite.png" alt="SQLite" />
                      </div>
                      <div className="skill-name">
                        <h3>SQLite</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Gradle.png" alt="Gradle" />
                      </div>
                      <div className="skill-name">
                        <h3>Gradle</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/RESTful-APIs.png"
                          alt="RESTful APIs"
                        />
                      </div>
                      <div className="skill-name">
                        <h3>RESTful APIs</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Git.png" alt="Git" />
                      </div>
                      <div className="skill-name">
                        <h3>Git</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Retrofit.png" alt="Retrofit" />
                      </div>
                      <div className="skill-name">
                        <h3>Retrofit</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Firebase.png" alt="Firebase" />
                      </div>
                      <div className="skill-name">
                        <h3>Firebase</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Dagger-2.png" alt=">Dagger 2" />
                      </div>
                      <div className="skill-name">
                        <h3>Dagger 2</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Espresso.png" alt="Espresso" />
                      </div>
                      <div className="skill-name">
                        <h3>Espresso</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/LiveData.png" alt="LiveData" />
                      </div>
                      <div className="skill-name">
                        <h3>LiveData</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/MVVM-Architecture.png"
                          alt="MVVM Architecture"
                        />
                      </div>
                      <div className="skill-name">
                        <h3>MVVM Architecture</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Room-Persistence-Library.png"
                          alt="Room Persistence Library"
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Room Persistence Library</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Data-Binding.png"
                          alt="Data Binding"
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Data Binding</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Jetpack-Compose.png"
                          alt="Jetpack Compose"
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Jetpack Compose</h3>
                      </div>
                    </div>
                  </div>
                  {/* <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="hire-team-btn"><a href="#form">Hire Dedicated Team <NextImage src="/images/Right-arroww.png" alt="" /></a></div>
                    </div>
                  </div> */}
                </div>
              </div>
            </div>
          </section>

          <section className="our-success ">
            <div className="container">
              <div className="content">
                <h2>
                  Our Successes{' '}
                  <span>
                    <NextImage src="/images/arrow-down.svg" alt="" />
                  </span>
                </h2>
                <p>
                  We Craft Unforgettable Digital Journeys, Covering Everything
                  from Product Creation to Process Enhancement. We're dedicated
                  to designing and building digital solutions and helping shape
                  the teams and workflows that drive them to success.
                </p>
              </div>
              <div className="our-success-slider">
                <Slider {...settings}>
                  <PrayerTimesandQibla />
                  <PartsAndPlanes />
                  <Swipeby />
                  <EliteFOCUS />
                  <PrayerTimes />
                  <CogFit />
                </Slider>
              </div>
            </div>
          </section>
        </div>

        <section className="android-expert">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-xl-6">
                <div className="image">
                  <NextImage
                    src="/images/image61173.png"
                    alt="RootFicus IT Company"
                  />
                  <div className="service-type">
                    <NextImage src="images/Android-SDK.png" alt="" />
                  </div>
                  <div className="about-service">
                    <h3>Grow Your Own Business!</h3>
                    <p>There are many the best features</p>
                    <div className="grow-rate">
                      <div className="">
                        <h4>328</h4>
                        <p>Excellent</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-xl-6">
                <div className="content">
                  <h2>
                    <span>Partner with</span> Our Android Experts{' '}
                    <span>to Build Next-gen Applications</span>.
                  </h2>
                  <p>
                    Unlock your project's potential with our expert touch! Are
                    you ready to elevate your solution and gain a competitive
                    edge? Let's craft success together – what's your next move?
                  </p>
                  <div className="start-project-btn">
                    <a href="">
                      Start Your Android Project Now{' '}
                      <NextImage src="/images/right-angle-arrow.png" alt="" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Technology />

        <Achievements />

        <FrequentlyAsk />

        <OurTeam />

        <Blogs />

        <FormTestimonial />
      </div>

      <Footer></Footer>
    </>
  );
}
