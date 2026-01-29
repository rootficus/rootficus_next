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

export default function CloudComputing({ ...props }) {
  const breadcrumbs: any = {
    parentFolder: 'Services',
    parentFolderLink: '/cloud-computing',
    title: 'Cloud Computing',
  };
  return (
    <>
      <Head>
        <title>
          Cloud Computing Services | Rootficus Information Technology
        </title>
        <meta
          name="description"
          content="Explore our comprehensive cloud computing services for businesses. Secure, scalable, and efficient solutions to meet your IT infrastructure needs."
        />

        <meta
          property="og:title"
          content="Cloud Computing Services | Rootficus Information Technology"
        />
        <meta
          property="og:alternate:title"
          content="Leading Cloud Computing Services Provider"
        />
        <meta
          property="og:alternate:title"
          content="Best Cloud Computing Solutions"
        />
        <meta
          property="og:alternate:title"
          content="Secure and Scalable Cloud Services"
        />
        <meta
          property="og:alternate:title"
          content="Top Cloud Service Provider in India"
        />
        <meta
          property="og:alternate:title"
          content="Trusted Cloud Computing Firm"
        />
        <meta
          property="og:alternate:title"
          content="Cloud Services in Mohali"
        />
        <meta
          property="og:alternate:title"
          content="Cloud Solutions in Punjab"
        />
        <meta
          property="og:alternate:title"
          content="Cloud Computing Expertise in Mohali"
        />
        <meta
          property="og:alternate:title"
          content="Innovative Cloud Services"
        />
        <meta
          property="og:description"
          content="Explore our comprehensive cloud computing services for businesses. Secure, scalable, and efficient solutions to meet your IT infrastructure needs."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:site_name"
          content="Rootficus Information Technology"
        />
        <meta
          property="og:url"
          content="https://www.rootficus.com/cloud-computing"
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
          content="Cloud Computing Services | Rootficus Information Technology"
        />
        <meta
          name="twitter:description"
          content="Explore our comprehensive cloud computing services for businesses. Secure, scalable, and efficient solutions to meet your IT infrastructure needs."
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
          content="Cloud Computing Services | Rootficus Information Technology"
        />
        <meta
          name="linkedin:description"
          content="Explore our comprehensive cloud computing services for businesses. Secure, scalable, and efficient solutions to meet your IT infrastructure needs."
        />
        <meta
          name="linkedin:image"
          content="https://www.rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta
          name="keywords"
          content="cloud computing, cloud services, IT infrastructure, scalable solutions, secure cloud, business technology, Rootficus Information Technology"
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="canonical"
          href="https://www.rootficus.com/cloud-computing"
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

      <div className="cloud-computing">
        <section className="rf-development-banner">
          <div className="container">
            <div className="row align-items-center justify-content-end">
              <div className="col-xl-6">
                <div className="content">
                  <Breadcrumbs obj={breadcrumbs}></Breadcrumbs>

                  <h2>
                    <span>Unleash Innovation with Our </span> Foremost Cloud
                    Computing <span> Solutions </span>
                  </h2>
                  <p>
                    Elevate your brand's capabilities through our tailored cloud
                    computing solutions. Our advanced infrastructure and
                    intuitive platforms ensure seamless operations, empowering
                    your business to flourish in the digital sphere.
                  </p>
                  <div className="banner-btn">
                    <a href="#form">
                      Consult Our Cloud Computing Team{' '}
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
                  Deploy <span>Cloud Computing</span> Team with{' '}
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
                  <NextImage src="/images/Group1261156143.png" alt="" />
                </div>
              </div>
              <div className="col-xl-6">
                <div className="content">
                  <h2>
                    <span>Unlock Growth with Our Dynamic</span> Cloud Computing{' '}
                    <span>Solutions</span>
                  </h2>
                  <p>
                    Unlock the full potential of your projects in the cloud with
                    our expert guidance! Ready to elevate your solutions and
                    gain a competitive edge? Let's collaborate for success –
                    take the next step toward enriched operations and digital
                    excellence!
                  </p>
                  <div className="start-project-btn">
                    <a href="#form">
                      Start Your Cloud Computing Project Now{' '}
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
