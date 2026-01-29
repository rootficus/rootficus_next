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

export default function CustomSoftwareDevelopment({ ...props }) {
  const breadcrumbs: any = {
    parentFolder: 'Services',
    parentFolderLink: '/custom-software-development',
    title: 'Custom Software Development',
  };
  return (
    <>
      <Head>
        <title>
          Custom Software Development Services | Rootficus Information
          Technology
        </title>
        <meta
          name="description"
          content="Rootficus offers bespoke custom software development services tailored to meet your business needs. Elevate your operations with our innovative software solutions."
        />

        <meta
          property="og:title"
          content="Custom Software Development Services | Rootficus Information Technology"
        />
        <meta
          property="og:alternate:title"
          content="Top Custom Software Development Company"
        />
        <meta
          property="og:alternate:title"
          content="Bespoke Software Solutions"
        />
        <meta
          property="og:alternate:title"
          content="Expert Software Developers"
        />
        <meta
          property="og:alternate:title"
          content="Best Software Development Firm"
        />
        <meta
          property="og:description"
          content="Rootficus offers bespoke custom software development services tailored to meet your business needs. Elevate your operations with our innovative software solutions."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:site_name"
          content="Rootficus Information Technology"
        />
        <meta
          property="og:url"
          content="https://www.rootficus.com/custom-software-development"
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
          content="Custom Software Development Services | Rootficus Information Technology"
        />
        <meta
          name="twitter:description"
          content="Rootficus offers bespoke custom software development services tailored to meet your business needs. Elevate your operations with our innovative software solutions."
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
          content="Custom Software Development Services | Rootficus Information Technology"
        />
        <meta
          name="linkedin:description"
          content="Rootficus offers bespoke custom software development services tailored to meet your business needs. Elevate your operations with our innovative software solutions."
        />
        <meta
          name="linkedin:image"
          content="https://www.rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta
          name="keywords"
          content="custom software development, bespoke software solutions, software development services, Rootficus Information Technology"
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="canonical"
          href="https://www.rootficus.com/custom-software-development"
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

      <div className="custom-software-development">
        <section className="rf-development-banner">
          <div className="container">
            <div className="row align-items-center justify-content-end">
              <div className="col-xl-6">
                <div className="content">
                  <Breadcrumbs obj={breadcrumbs}></Breadcrumbs>

                  <h2>
                    Unlock Innovation with <span>India's</span> Premier{' '}
                    <span>Custom Software Development</span>
                  </h2>
                  <p>
                    Elevate your brand's performance with tailored software
                    development solutions. Our cutting-edge designs and
                    intuitive interfaces guarantee a seamless user experience,
                    empowering your business to thrive.
                  </p>
                  <div className="banner-btn">
                    <a href="#form">
                      Consult Our Development Team{' '}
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
                  Deploy <span>Custom Software Development</span> Team with{' '}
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
                  <NextImage src="/images/Group238557.png" alt="" />
                </div>
              </div>
              <div className="col-xl-6">
                <div className="content">
                  <h2>
                    <span>Empower Your Vision with Our</span> Custom Software
                    Development <span>Team</span>
                  </h2>
                  <p>
                    Unlock the potential of your web projects through our expert
                    guidance! Ready to elevate your solution and secure a
                    competitive edge? Let's collaborate for success – take the
                    next step towards enhanced user experiences and digital
                    excellence!
                  </p>
                  <div className="start-project-btn">
                    <a href="#form">
                      Start Your Development Project Now{' '}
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
