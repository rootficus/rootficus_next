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
import NeilMed from '@/component/projects/angular/neilmed';
import BC3003 from '@/component/projects/angular/3003bc';
import NextImage from '@/component/Image/NextImage';

export default function AngularDevelopment({ ...props }) {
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
    parentFolderLink: '/angular-development',
    title: 'Angular Development',
  };
  return (
    <>
      <Head>
        <title>
          Angular Development Services | Rootficus Information Technology
        </title>
        <meta
          name="description"
          content="Elevate your web applications with our Angular development services at Rootficus Information Technology. We specialize in building dynamic and interactive user interfaces using the Angular framework."
        />

        <meta
          property="og:title"
          content="Angular Development Services | Rootficus Information Technology"
        />
        <meta
          property="og:alternate:title"
          content="Top Angular Development Company"
        />
        <meta
          property="og:alternate:title"
          content="Expert Angular Developers"
        />
        <meta
          property="og:alternate:title"
          content="Dynamic User Interfaces with Angular"
        />
        <meta
          property="og:alternate:title"
          content="Angular Web Application Development"
        />
        <meta
          property="og:description"
          content="Elevate your web applications with our Angular development services at Rootficus Information Technology. We specialize in building dynamic and interactive user interfaces using the Angular framework."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:site_name"
          content="Rootficus Information Technology"
        />
        <meta
          property="og:url"
          content="https://www.rootficus.com/angular-development"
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
          content="Angular Development Services | Rootficus Information Technology"
        />
        <meta
          name="twitter:description"
          content="Elevate your web applications with our Angular development services at Rootficus Information Technology. We specialize in building dynamic and interactive user interfaces using the Angular framework."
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
          content="Angular Development Services | Rootficus Information Technology"
        />
        <meta
          name="linkedin:description"
          content="Elevate your web applications with our Angular development services at Rootficus Information Technology. We specialize in building dynamic and interactive user interfaces using the Angular framework."
        />
        <meta
          name="linkedin:image"
          content="https://www.rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta
          name="keywords"
          content="Angular development services, Angular framework, dynamic user interfaces, Rootficus Information Technology"
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="canonical"
          href="https://www.rootficus.com/angular-development"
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

      <div className="angular-development">
        <section className="rf-development-banner">
          <div className="container">
            <div className="row align-items-center justify-content-end">
              <div className="col-xl-6">
                <div className="content">
                  <Breadcrumbs obj={breadcrumbs}></Breadcrumbs>

                  <h2>
                    <span>India's Leading </span> Angular Solutions{' '}
                    <span> Provider </span>
                  </h2>
                  <p>
                    Embark on an unparalleled journey of growth and innovation
                    for your brand with our cutting-edge Angular solutions.
                    Meticulously developed, our services assure exceptional user
                    experiences, paving the way for your business's remarkable
                    success.
                  </p>
                  <div className="banner-btn">
                    <a href="#form">
                      Consult Our Angular Development Team{' '}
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
                  Deploy <span>Angular Development</span> Team with Specific
                  Skill Set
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
                        <NextImage src="/images/TypeScript.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>TypeScript</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/AngularJS.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Angular Framework</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/HTML5.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>HTML5</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/CSS.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>CSS and SCSS</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/RxJS.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>RxJS</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/NgRx.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>NgRx</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Angular-CLI.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Angular CLI</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/RESTful-APIs.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>RESTful API Integration</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Unit-Testing.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Unit Testing (Jasmine, Karma)</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Git.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Git</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Webpack.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Webpack</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Node-js.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Node.js</h3>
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
                        <NextImage
                          src="/images/Dependency-Injection.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Dependency Injection</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Angular-Material.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Angular Material</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/AngularJS.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Observables and Promises</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/AngularJS.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Routing and Navigation</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/State-Management.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>State Management</h3>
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
                  <NeilMed />
                  <BC3003 />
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
                  <NextImage src="/images/Image79.png" alt="" />
                </div>
              </div>
              <div className="col-xl-6">
                <div className="content">
                  <h2>
                    <span> Drive Your Growth with Our Expert </span> Angular
                    Development <span>Team</span>
                  </h2>
                  <p>
                    In our development company, we excel in Angular development
                    practices that fuel digital growth. Whether it's designing
                    responsive web interfaces or creating interactive user
                    experiences, our focus is steadfast on delivering seamless
                    user interactions that engage and retain audiences.
                  </p>
                  <div className="start-project-btn">
                    <a href="#form">
                      Start Your Angular Project Now{' '}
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
