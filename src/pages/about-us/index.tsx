import { Header } from '@/layout/header';
import { Footer } from '@/layout/footer';

import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

import Head from 'next/head';
import FrequentlyAsk from '@/component/frequently-ask/frequently-ask';
import OurTeam from '@/component/our-team/our-team';
import Blogs from '@/component/blogs/blogs';
import FormTestimonial from '@/component/form/form';
import NextImage from '@/component/Image/NextImage';

export default function AboutUs({ ...props }) {
  const settings = {
    slidesToShow: 3,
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

  return (
    <>
      <Head>
        <title>About Us | Rootficus Information Technology</title>
        <meta
          name="description"
          content="Learn about Rootficus Information Technology - Your Partner in Progress. Discover our journey, values, and commitment to providing innovative IT solutions for businesses."
        />

        <meta
          property="og:title"
          content="About Us | Rootficus Information Technology"
        />
        <meta
          property="og:description"
          content="Learn about Rootficus Information Technology - Your Partner in Progress. Discover our journey, values, and commitment to providing innovative IT solutions for businesses."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:site_name"
          content="Rootficus Information Technology"
        />
        <meta property="og:url" content="https://rootficus.com/about-us" />
        <meta
          property="og:image"
          content="https://rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@rootficusIT" />
        <meta name="twitter:creator" content="@rootficus" />
        <meta
          name="twitter:title"
          content="About Us | Rootficus Information Technology"
        />
        <meta
          name="twitter:description"
          content="Learn about Rootficus Information Technology - Your Partner in Progress. Discover our journey, values, and commitment to providing innovative IT solutions for businesses."
        />
        <meta
          name="twitter:image"
          content="https://rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta name="instagram:card" content="summary_large_image" />
        <meta name="instagram:site" content="@rootficus" />
        <meta name="instagram:creator" content="@rootficus" />
        <meta
          name="instagram:title"
          content="About Us | Rootficus Information Technology"
        />
        <meta
          name="instagram:description"
          content="Learn about Rootficus Information Technology - Your Partner in Progress. Discover our journey, values, and commitment to providing innovative IT solutions for businesses."
        />
        <meta
          name="instagram:image"
          content="https://rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta name="linkedin:card" content="summary_large_image" />
        <meta name="linkedin:site" content="@rootficus" />
        <meta name="linkedin:creator" content="@rootficus" />
        <meta
          name="linkedin:title"
          content="About Us | Rootficus Information Technology"
        />
        <meta
          name="linkedin:description"
          content="Learn about Rootficus Information Technology - Your Partner in Progress. Discover our journey, values, and commitment to providing innovative IT solutions for businesses."
        />
        <meta
          name="linkedin:image"
          content="https://rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta
          name="keywords"
          content="about us, company overview, our journey, values, commitment, IT solutions, Rootficus Information Technology"
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href="https://rootficus.com/about-us" />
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

      <div className="about-us-page">
        <Header></Header>
        <section className="about-us-banner">
          <div className="container">
            <div className="row">
              <div className="col-xl-6">
                <div className="image-wrapper">
                  <NextImage src="/images/about-us-banner.png" alt="" />
                </div>
              </div>
              <div className="col-xl-6">
                <div className="content-wrapper">
                  <p className="about-title">About us</p>
                  <h2>
                    We are the #1 <span>Growing </span> Company in India
                  </h2>
                  <p className="description">
                    We empower your innovative ideas by combining strategy,
                    creative genius, and cutting-edge technology, working
                    together to create success stories.
                  </p>
                  <div className="btn-banner">
                    <a className="main-btn btn-effect-two" href="#form">
                      <span>Schedule A Free Call</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="border-between">
          <div className="container">
            <div className="stroke"></div>
          </div>
        </section>
        <section className="about-performance">
          <div className="container">
            <div className="content-wrapper">
              <div className="row">
                <div className="col-xl-4 col-md-6">
                  <div className="performance">
                    <h3>Client satisfaction</h3>
                    <p>
                      Lectus dictum velit miharetra vitae tincidunt enim auctor
                      es.
                    </p>
                    <h4>
                      99<span>%</span>
                    </h4>
                  </div>
                </div>
                <div className="col-xl-4 col-md-6">
                  <div className="performance">
                    <h3>Team members</h3>
                    <p>
                      Lectus dictum velit miharetra vitae tincidunt enim auctor
                      es.
                    </p>
                    <h4>
                      125<span>+</span>
                    </h4>
                  </div>
                </div>
                <div className="col-xl-4 col-md-6">
                  <div className="performance">
                    <h3>Client satisfaction</h3>
                    <p>
                      Lectus dictum velit miharetra vitae tincidunt enim auctor
                      es.
                    </p>
                    <h4>
                      32<span>+</span>
                    </h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="different-startup">
          <div className="container">
            <div className="row">
              <div className="col-xl-6">
                <div className="content-wrapper">
                  <h2>
                    <span>Why We are</span> Different from Other Startups{' '}
                  </h2>
                  <p>
                    With us you can create a mobile app for your business in 2
                    weeks as well as create a website for your business in 2
                    days.
                  </p>
                  <NextImage src="/images/Content.png" alt="" />
                </div>
              </div>
              <div className="col-xl-6">
                <div className="image-wrapper">
                  <NextImage src="/images/Why-Us.png" alt="" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="stand-out">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-xl-6">
                <div className="image-wrapper">
                  <NextImage src="/images/Image68.png" alt="" />
                </div>
              </div>
              <div className="col-xl-6">
                <div className="contant-wrapper">
                  <p className="title-border"></p>
                  <h2>What Makes Us Stand Out from the Rest?</h2>
                  <div className="row">
                    <div className="col-md-6">
                      <h3>Innovation</h3>
                      <p>
                        Pioneering solutions driven by continuous innovation,
                        ensuring your business stays ahead in a dynamic market.
                      </p>
                    </div>
                    <div className="col-md-6">
                      <h3>Innovation</h3>
                      <p>
                        Pioneering solutions driven by continuous innovation,
                        ensuring your business stays ahead in a dynamic market.
                      </p>
                    </div>
                    <div className="col-md-6">
                      <h3>Innovation</h3>
                      <p>
                        Pioneering solutions driven by continuous innovation,
                        ensuring your business stays ahead in a dynamic market.
                      </p>
                    </div>
                    <div className="col-md-6">
                      <h3>Innovation</h3>
                      <p>
                        Pioneering solutions driven by continuous innovation,
                        ensuring your business stays ahead in a dynamic market.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="meet-our-teem">
          <div className="container">
            <div className="content-wrapper">
              <p className="title-border"></p>
              <div className="row">
                <div className="col-xl-7">
                  <h2>
                    <span>Meet Our Team and Explore</span> Our Services: Who We
                    Are and What We Offer
                  </h2>
                </div>
                <div className="col-xl-5">
                  <div className="view-team-btn">
                    <a className="main-btn btn-effect" href="#form">
                      View Our Team
                    </a>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="content">
                    <p>
                      Meet our dedicated team, driven by passion and expertise,
                      committed to delivering top-notch solutions tailored to
                      your requirements. Explore our story and values that
                      define us.
                    </p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="content">
                    <p>
                      Discover our comprehensive suite of services designed to
                      address your diverse needs. From innovative solutions to
                      personalized approaches, explore how we empower your
                      success.
                    </p>
                  </div>
                </div>
              </div>
              <div className="meet-our-teem-slider">
                <Slider {...settings}>
                  <div className="slider-img">
                    <NextImage src="/images/image69.png" alt="" />
                  </div>
                  <div className="slider-img">
                    <NextImage src="/images/image70.png" alt="" />
                  </div>
                  <div className="slider-img">
                    <NextImage src="/images/image80.png" alt="" />
                  </div>
                  <div className="slider-img">
                    <NextImage src="/images/Image68.png" alt="" />
                  </div>
                </Slider>
              </div>
            </div>
          </div>
        </section>

        <section className="our-development-services">
          <div className="container">
            <div className="row">
              <div className=" col-xxl-6 col-xl-12">
                <p className="title-border"></p>
                <h2>
                  <span>Explore Our</span> Development Services and Offerings
                </h2>
                <div className="service-btn">
                  <a className="main-btn btn-effect" href="#form">
                    Schedule A Free Call
                  </a>
                </div>
              </div>
              <div className="col-xxl-3 col-xl-4 col-md-6">
                <div className="service-nm">
                  <p className="title-border"></p>
                  <h3>Application Development</h3>
                  <p>
                    Tailored applications designed to suit your unique business
                    needs, ensuring seamless user experiences and optimal
                    functionality.
                  </p>
                  <span className="view-service"></span>
                </div>
              </div>
              <div className="col-xxl-3 col-xl-4 col-md-6">
                <div className="service-nm">
                  <p className="title-border"></p>
                  <h3>Software Development</h3>
                  <p>
                    Bespoke software solutions crafted to elevate your
                    operations, drive efficiency, and scale your business.
                  </p>
                  <span className="view-service"></span>
                </div>
              </div>
              <div className="col-xxl-3 col-xl-4 col-md-6">
                <div className="service-nm">
                  <p className="title-border"></p>
                  <h3>Web Development</h3>
                  <p>
                    Crafting high-performing web solutions prioritizing
                    usability and online visibility to enhance your digital
                    presence and drive results.
                  </p>
                  <span className="view-service"></span>
                </div>
              </div>
              <div className="col-xxl-3 col-xl-4 col-md-6">
                <div className="service-nm">
                  <p className="title-border"></p>
                  <h3>Data Science</h3>
                  <p>
                    Leveraging data for actionable insights, empowering smarter
                    decisions and innovation within your industry.
                  </p>
                  <span className="view-service"></span>
                </div>
              </div>
              <div className="col-xxl-3 col-xl-4 col-md-6">
                <div className="service-nm">
                  <p className="title-border"></p>
                  <h3>UX/UI Design</h3>
                  <p>
                    Intuitive design solutions focused on enhancing user
                    satisfaction and engagement across all related digital
                    platforms.
                  </p>
                  <span className="view-service"></span>
                </div>
              </div>
              <div className="col-xxl-3 col-xl-4 col-md-6">
                <div className="service-nm">
                  <p className="title-border"></p>
                  <h3>Devops Services</h3>
                  <p>
                    Streamlined DevOps strategies fostering agility,
                    collaboration, and efficiency in your software development
                    lifecycle.
                  </p>
                  <span className="view-service"></span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <FrequentlyAsk />

        <OurTeam />

        <Blogs />

        <FormTestimonial />

        <Footer></Footer>
      </div>
    </>
  );
}
