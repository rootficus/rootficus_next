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

export default function NodeJSDevelopment({ ...props }) {
  const breadcrumbs: any = {
    parentFolder: 'Services',
    parentFolderLink: '/node-js-development',
    title: 'Node.js Development',
  };
  return (
    <>
      <Head>
        <title>
          Node.js Development Services | Rootficus Information Technology
        </title>
        <meta
          name="description"
          content="Explore our Node.js development services at Rootficus Information Technology. We specialize in building scalable and efficient Node.js applications tailored to meet your business needs."
        />

        <meta
          property="og:title"
          content="Node.js Development Services | Rootficus Information Technology"
        />
        <meta
          property="og:alternate:title"
          content="Top Node.js Development Company"
        />
        <meta
          property="og:alternate:title"
          content="Expert Node.js Developers"
        />
        <meta
          property="og:alternate:title"
          content="Custom Node.js Application Development"
        />
        <meta
          property="og:alternate:title"
          content="Scalable Node.js Solutions"
        />
        <meta
          property="og:description"
          content="Explore our Node.js development services at Rootficus Information Technology. We specialize in building scalable and efficient Node.js applications tailored to meet your business needs."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:site_name"
          content="Rootficus Information Technology"
        />
        <meta
          property="og:url"
          content="https://www.rootficus.com/node-js-development"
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
          content="Node.js Development Services | Rootficus Information Technology"
        />
        <meta
          name="twitter:description"
          content="Explore our Node.js development services at Rootficus Information Technology. We specialize in building scalable and efficient Node.js applications tailored to meet your business needs."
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
          content="Node.js Development Services | Rootficus Information Technology"
        />
        <meta
          name="linkedin:description"
          content="Explore our Node.js development services at Rootficus Information Technology. We specialize in building scalable and efficient Node.js applications tailored to meet your business needs."
        />
        <meta
          name="linkedin:image"
          content="https://www.rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta
          name="keywords"
          content="Node.js development services, custom Node.js application development, scalable Node.js solutions, Rootficus Information Technology"
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="canonical"
          href="https://www.rootficus.com/node-js-development"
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

      <div className="node-js-development">
        <section className="rf-development-banner">
          <div className="container">
            <div className="row align-items-center justify-content-end">
              <div className="col-xl-6">
                <div className="content">
                  <Breadcrumbs obj={breadcrumbs}></Breadcrumbs>

                  <h2>
                    <span>India's Leading</span> Node.js Development{' '}
                    <span>Firm</span>
                  </h2>
                  <p>
                    Enhance your brand's performance and growth with our
                    top-tier Node.js development services. Our tailored
                    solutions promise exceptional user experiences, driving your
                    business towards triumphant success.
                  </p>
                  <div className="banner-btn">
                    <a href="#form">
                      Consult Our Node.JS Development Team{' '}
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
                  Deploy <span>Node.JS Development</span> Team with Specific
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
                        <NextImage src="/images/Express-js.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Express.js</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/AdonisJ.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>AdonisJ</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/MeteorJS.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>MeteorJS</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/NestJS.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>NestJS</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/SailsJS.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>SailsJS</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Hapi-js.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Hapi.js</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Loopback-io.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Loopback.io</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Feathers-js.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Feathers.js</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/MEAN-JS.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>MEAN.JS</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/KoaJS.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>KoaJS</h3>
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
                  <NextImage src="/images/Image73.png" alt="" />
                </div>
              </div>
              <div className="col-xl-6">
                <div className="content">
                  <h2>
                    Partner<span> with Our Skilled</span> Node.js Developers{' '}
                    <span>for Next-Generation Solutions</span>
                  </h2>
                  <p>
                    Are you prepared to elevate your solutions and stand out in
                    the market? Let's join forces for success – venture into the
                    realm of exceptional Node.js development, ensuring enhanced
                    user experiences and digital prowess!
                  </p>
                  <div className="start-project-btn">
                    <a href="#form">
                      Start Your Node.JS Project Now{' '}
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
