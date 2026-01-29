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
import Shophem2oh from '@/component/projects/wordpress/shophemp2oh';
import IntegrativeTherapeutics from '@/component/projects/wordpress/inttherapeutics';
import StreamHomeLoan from '@/component/projects/wordpress/streamhomeloan';
import NextImage from '@/component/Image/NextImage';

export default function WordPressWebDevelopment({ ...props }) {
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
    parentFolderLink: '/wordpress-web-development',
    title: 'WordPress Web Development',
  };
  return (
    <>
      <Head>
        <title>
          WordPress Web Development | Rootficus Information Technology
        </title>
        <meta
          name="description"
          content="Unlock the full potential of your online presence with our expert WordPress web development services at Rootficus Information Technology. We specialize in creating powerful and customizable WordPress websites."
        />

        <meta
          property="og:title"
          content="WordPress Web Development | Rootficus Information Technology"
        />
        <meta
          property="og:alternate:title"
          content="Expert WordPress Developers"
        />
        <meta
          property="og:alternate:title"
          content="Custom WordPress Solutions"
        />
        <meta
          property="og:alternate:title"
          content="WordPress Website Design"
        />
        <meta
          property="og:alternate:title"
          content="Rootficus IT - Your WordPress Partner"
        />
        <meta
          property="og:description"
          content="Unlock the full potential of your online presence with our expert WordPress web development services at Rootficus Information Technology. We specialize in creating powerful and customizable WordPress websites."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:site_name"
          content="Rootficus Information Technology"
        />
        <meta
          property="og:url"
          content="https://www.rootficus.com/wordpress-web-development"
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
          content="WordPress Web Development | Rootficus Information Technology"
        />
        <meta
          name="twitter:description"
          content="Unlock the full potential of your online presence with our expert WordPress web development services at Rootficus Information Technology. We specialize in creating powerful and customizable WordPress websites."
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
          content="WordPress Web Development | Rootficus Information Technology"
        />
        <meta
          name="linkedin:description"
          content="Unlock the full potential of your online presence with our expert WordPress web development services at Rootficus Information Technology. We specialize in creating powerful and customizable WordPress websites."
        />
        <meta
          name="linkedin:image"
          content="https://www.rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta
          name="keywords"
          content="WordPress web development, expert WordPress developers, custom WordPress solutions, WordPress website design, Rootficus Information Technology"
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="canonical"
          href="https://www.rootficus.com/wordpress-web-development"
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

      <div className="wordpress-web-development">
        <section className="rf-development-banner">
          <div className="container">
            <div className="row align-items-center justify-content-end">
              <div className="col-xl-6">
                <div className="content">
                  <Breadcrumbs obj={breadcrumbs}></Breadcrumbs>

                  <h2>
                    India’s <span>Premier</span> WordPress Development{' '}
                    <span>Agency, for Top-tier Solutions</span>
                  </h2>
                  <p>
                    Our company specializing in WordPress Web Development crafts
                    high-quality, user-friendly applications using cutting-edge
                    technologies, effectively enabling the digital
                    transformation of enterprises.
                  </p>
                  <div className="banner-btn">
                    <a href="#form">
                      Consult Our WordPress Team{' '}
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
                  Deploy <span>WordPress</span> Team with{' '}
                  <span>Specific Skill Set</span>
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
                        <NextImage src="/images/PHP.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>PHP</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/WordPress-Themes.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>WordPress Themes and Plugins</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/HTML-CSS.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>HTML/CSS</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/JavaScript-jQuery.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>JavaScript/jQuery</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/MySQL.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>MySQL</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Gutenberg-Editor.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Gutenberg Editor</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Responsive-Design.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Responsive Design</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/SEO-Principles.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>SEO Principles</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Version-Control.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Version Control (Git)</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/REST-API-Integration.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>REST API Integration</h3>
                      </div>
                    </div>
                  </div>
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
                  <Shophem2oh />
                  <IntegrativeTherapeutics />
                  <StreamHomeLoan />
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
                  <NextImage src="/images/Frame12611561431.png" alt="" />
                </div>
              </div>
              <div className="col-xl-6">
                <div className="content">
                  <h2>
                    <span>Maximize Your Enterprise's</span> Online Impact with
                    Expert WordPress Development <span> Services</span>
                  </h2>
                  <p>
                    Unlock the Power of Digital Success. Tailored WordPress
                    Solutions Crafted Exclusively for Indian Businesses,
                    Accelerating Your Online Growth Journey with Innovative and
                    Scalable Strategies.
                  </p>
                  <div className="start-project-btn">
                    <a href="#form">
                      Start Your WordPress Project Now{' '}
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
