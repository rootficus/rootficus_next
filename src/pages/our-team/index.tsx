import { Header } from '@/layout/header';
import { Footer } from '@/layout/footer';

import React, { useEffect } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

import Head from 'next/head';
import FrequentlyAsk from '@/component/frequently-ask/frequently-ask';
import OurTeam from '@/component/our-team/our-team';
import Blogs from '@/component/blogs/blogs';
import FormTestimonial from '@/component/form/form';
import NextImage from '@/component/Image/NextImage';
import { memberList } from '@/constants';

export default function OurTeamPage({ ...props }) {

  useEffect(() => {
    document.querySelectorAll('.image_effect').forEach((element) => {
      element.addEventListener('mouseenter', () => element.classList.toggle('show', true));
      element.addEventListener('mouseleave', () => element.classList.toggle('show', false));
    });
  }, []);

  const settings = {
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [
      {
        breakpoint: 1750,
        settings: {
          slidesToShow: 3,
        },
      },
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
        <title>Our Team | Rootficus Information Technology</title>
        <meta name="keywords" content="Rootficus, Rootficus team" />
        <meta
          name="description"
          content="Meet the dedicated and talented team at Rootficus Information Technology. Learn about our professionals who are committed to delivering innovative IT solutions for businesses."
        />

        <meta
          property="og:title"
          content="Our Team | Rootficus Information Technology"
        />
        <meta
          property="og:description"
          content="Meet the dedicated and talented team at Rootficus Information Technology. Learn about our professionals who are committed to delivering innovative IT solutions for businesses."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:site_name"
          content="Rootficus Information Technology"
        />
        <meta property="og:url" content="https://rootficus.com/our-team" />
        <meta
          property="og:image"
          content="https://rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@rootficusIT" />
        <meta name="twitter:creator" content="@rootficus" />
        <meta
          name="twitter:title"
          content="Our Team | Rootficus Information Technology"
        />
        <meta
          name="twitter:description"
          content="Meet the dedicated and talented team at Rootficus Information Technology. Learn about our professionals who are committed to delivering innovative IT solutions for businesses."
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
          content="Our Team | Rootficus Information Technology"
        />
        <meta
          name="instagram:description"
          content="Meet the dedicated and talented team at Rootficus Information Technology. Learn about our professionals who are committed to delivering innovative IT solutions for businesses."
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
          content="Our Team | Rootficus Information Technology"
        />
        <meta
          name="linkedin:description"
          content="Meet the dedicated and talented team at Rootficus Information Technology. Learn about our professionals who are committed to delivering innovative IT solutions for businesses."
        />
        <meta
          name="linkedin:image"
          content="https://rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta
          name="keywords"
          content="our team, team members, professionals, IT solutions, Rootficus Information Technology"
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href="https://rootficus.com/our-team" />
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

      <div className="our-team-page">
        <Header></Header>
        <section className="our-team-banner">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-xl-5">
                <div className="content-wrapper">
                  <p className="team-tile">Our Team</p>
                  <h2>Meet the Dynamic Minds Powering Premier Growth</h2>
                  <p className="description">
                    At the forefront of innovation, we synergize strategic
                    brilliance, creative ingenuity, and leading-edge technology
                    to craft transformative success narratives from your
                    innovative visions.
                  </p>
                  <div className="btn-banner">
                    <a className="main-btn btn-effect" href="#form">
                      Schedule A Free Call
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-xl-7">
                <div className="image-wrapper">
                  <NextImage src="/images/image81.png" alt="Rootficus Information Technology team working on innovative software solutions" />
                  <div className="about-company">
                    <div className="info">
                      <h3>30+</h3>
                      <p>Developers</p>
                    </div>
                    <div className="info">
                      <h3>10+</h3>
                      <p>UX Designers</p>
                    </div>
                    <div className="info">
                      <h3>150+</h3>
                      <p>Projects Completed</p>
                    </div>
                    <div className="info">
                      <h3>10+</h3>
                      <p>Years Experience</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="founder-ceo">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-md-5">
                <div className="image-wrapper">

                  <div className="image_effect">
                    <img className='front_image' src="/team_images/Akash_AI.jpg" alt="Akash Singh, Founder & CEO at Rootficus Information Technology" />

                    <img className='back_image' src="/team_images/Akash.jpg" alt="Akash Singh, Founder & CEO at Rootficus Information Technology" />

                  </div>

                </div>
              </div>
              <div className="col-md-7">
                <div className="content-wrapper">
                  <h2>
                    Empowering Business Growth Through Partnership
                  </h2>
                  <p>At RootFicus, we collaborate with our clients as trusted partners, delivering tailored software solutions designed to fuel their business growth. Together, we thrive and succeed, sharing in the journey toward greater achievements.</p>
                  <h3>
                    At RootFicus, we work closely with our clients to provide customized software solutions that help their businesses grow. Together, we achieve success and reach new heights.
                  </h3>
                  <div className="namee">
                    <div className="">
                      <h4>Akash Singh</h4>
                      <h5>Founder & CEO</h5>
                    </div>
                    <div className="">
                      <NextImage src="/images/image83.png" alt="Rootficus CEO" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="amazing-team">
          <div className="container">
            <div className="content-wrapper">
              <div className="row">
                <div className="col-xl-6">
                  <h2>
                    <span>The Amazing Team</span> Behind Our Company
                  </h2>
                </div>
                <div className="col-xl-6">
                  <p>
                    Crafting success through collective expertise, dedication,
                    and a passion for excellence, our remarkable team is the
                    driving force behind our company's achievements.
                  </p>
                </div>
              </div>
            </div>
            <div className="amazing-team-slider">
              <Slider {...settings}>
                {memberList.filter((item) => item.id !== 1).map((item, index) => (
                  <div key={index} className="team">
                    <div className="team-member">
                      <div className="image_effect">
                        <img className="front_image" src={item.image_ai} alt={item.alt} />
                        <img className="back_image" src={item.image} alt={item.alt} />
                      </div>
                      <div className="name">
                        <h2>
                          <span>{item.name}</span>{' '}
                          <i className="fa fa-linkedin-square" aria-hidden="true"></i>
                        </h2>
                        <h3>{item.position}</h3>
                      </div>
                    </div>
                  </div>
                ))}
              </Slider>
            </div>
          </div>
        </section>

        <section className="community">
          <div className="container">
            <div className="content-wrapper">
              <h2>
                <span>We are not just a Development Company,</span> we are a
                whole community
              </h2>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Tincidunt sagittis, diam netus vel eget scelerisque nibh justo,
                vestibulum. Velit senectus.
              </p>
              <div className="community-btns">
                <div>
                  <a className="sec-btn btn-effect" href="/portfolio">
                    View Portfolio
                  </a>
                </div>
                <div>
                  <a className="main-btn btn-effect" href="#form">
                    Schedule A Free Call
                  </a>
                </div>
              </div>
            </div>
            <div className="image-wrapper">
              <NextImage src="/images/image92.png" alt="" />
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
