import { Header } from '@/layout/header';
import { Footer } from '@/layout/footer';

import Head from 'next/head';
import FormTestimonial from '@/component/form/form';
import Blogs from '@/component/blogs/blogs';
import OurTeam from '@/component/our-team/our-team';
import FrequentlyAsk from '@/component/frequently-ask/frequently-ask';
import SliderOurSuccess from '@/component/slideroursuccess/SliderOurSucces';
import Achievements from '@/component/achievements/achievements';
import Breadcrumbs from '@/component/Breadcrumb/breadcrumb';
import Technology from '@/component/technology/technology';
import NextImage from '@/component/Image/NextImage';

export default function FlutterDevelopment({ ...props }) {
  const breadcrumbs: any = {
    parentFolder: 'Services',
    parentFolderLink: '/flutter-development',
    title: 'Flutter Development',
  };
  return (
    <>
      <Head>
        <title>
          Flutter App Development Services | Rootficus Information Technology
        </title>
        <meta
          name="description"
          content="Rootficus offers top-notch Flutter app development services to create cross-platform mobile applications. Transform your ideas into reality with our Flutter development expertise."
        />

        <meta
          property="og:title"
          content="Flutter App Development Services | Rootficus Information Technology"
        />
        <meta
          property="og:alternate:title"
          content="Top Flutter App Development Company"
        />
        <meta
          property="og:alternate:title"
          content="Cross-Platform Flutter Development"
        />
        <meta
          property="og:alternate:title"
          content="Expert Flutter Developers"
        />
        <meta
          property="og:alternate:title"
          content="Best Flutter App Development Firm"
        />
        <meta
          property="og:description"
          content="Rootficus offers top-notch Flutter app development services to create cross-platform mobile applications. Transform your ideas into reality with our Flutter development expertise."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:site_name"
          content="Rootficus Information Technology"
        />
        <meta
          property="og:url"
          content="https://www.rootficus.com/flutter-development"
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
          content="Flutter App Development Services | Rootficus Information Technology"
        />
        <meta
          name="twitter:description"
          content="Rootficus offers top-notch Flutter app development services to create cross-platform mobile applications. Transform your ideas into reality with our Flutter development expertise."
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
          content="Flutter App Development Services | Rootficus Information Technology"
        />
        <meta
          name="linkedin:description"
          content="Rootficus offers top-notch Flutter app development services to create cross-platform mobile applications. Transform your ideas into reality with our Flutter development expertise."
        />
        <meta
          name="linkedin:image"
          content="https://www.rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta
          name="keywords"
          content="flutter app development, cross-platform mobile apps, flutter development services, Rootficus Information Technology"
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="canonical"
          href="https://www.rootficus.com/flutter-development"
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

      <div className="flutter-development">
        <section className="rf-development-banner">
          <div className="container">
            <div className="row align-items-center justify-content-end">
              <div className="col-xl-6">
                <div className="content">
                  <Breadcrumbs obj={breadcrumbs}></Breadcrumbs>

                  <h2>
                    <span>Elevate Your Apps with </span> India’s{' '}
                    <span> Leading </span> Flutter Development{' '}
                    <span>Solutions</span>
                  </h2>
                  <p>
                    Elevate your applications with our specialized Flutter
                    development expertise from India. Our proficient team crafts
                    seamless cross-platform apps, empowering your business for
                    success in the digital world.
                  </p>
                  <div className="banner-btn">
                    <a href="#form">
                      Consult Our Flutter Development Team{' '}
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
                  Deploy <span>Flutter Development</span> Team with{' '}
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

          <SliderOurSuccess />
        </div>

        <section className="android-expert">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-xl-6">
                <div className="image">
                  <NextImage src="/images/Frame1261156143g.png" alt="" />
                </div>
              </div>
              <div className="col-xl-6">
                <div className="content">
                  <h2>
                    <span>We are India's Top-Notch</span> Flutter Development{' '}
                    <span>Company for Digital Excellence</span>
                  </h2>
                  <p>
                    Leverage the power of digital success with our specialized
                    Flutter solutions. Tailored exclusively for Indian
                    businesses, these innovative and scalable strategies
                    accelerate your app's growth journey.
                  </p>
                  <div className="start-project-btn">
                    <a href="#form">
                      Start Your Flutter Development Project Now{' '}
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
