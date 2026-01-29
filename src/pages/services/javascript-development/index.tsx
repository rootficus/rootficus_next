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

export default function JavaScriptDevelopment({ ...props }) {
  const breadcrumbs: any = {
    parentFolder: 'Services',
    parentFolderLink: '/javascript-development',
    title: 'JavaScript Development',
  };
  return (
    <>
      <Head>
        <title>
          JavaScript Development Services | Rootficus Information Technology
        </title>
        <meta
          name="description"
          content="Explore our JavaScript development services at Rootficus Information Technology. We specialize in creating dynamic and interactive web applications using the latest JavaScript technologies."
        />

        <meta
          property="og:title"
          content="JavaScript Development Services | Rootficus Information Technology"
        />
        <meta
          property="og:alternate:title"
          content="Top JavaScript Development Company"
        />
        <meta
          property="og:alternate:title"
          content="Expert JavaScript Developers"
        />
        <meta
          property="og:alternate:title"
          content="Custom JavaScript Application Development"
        />
        <meta
          property="og:alternate:title"
          content="Innovative JavaScript Solutions"
        />
        <meta
          property="og:description"
          content="Explore our JavaScript development services at Rootficus Information Technology. We specialize in creating dynamic and interactive web applications using the latest JavaScript technologies."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:site_name"
          content="Rootficus Information Technology"
        />
        <meta
          property="og:url"
          content="https://www.rootficus.com/javascript-development"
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
          content="JavaScript Development Services | Rootficus Information Technology"
        />
        <meta
          name="twitter:description"
          content="Explore our JavaScript development services at Rootficus Information Technology. We specialize in creating dynamic and interactive web applications using the latest JavaScript technologies."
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
          content="JavaScript Development Services | Rootficus Information Technology"
        />
        <meta
          name="linkedin:description"
          content="Explore our JavaScript development services at Rootficus Information Technology. We specialize in creating dynamic and interactive web applications using the latest JavaScript technologies."
        />
        <meta
          name="linkedin:image"
          content="https://www.rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta
          name="keywords"
          content="JavaScript development services, custom JavaScript application development, innovative JavaScript solutions, Rootficus Information Technology"
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="canonical"
          href="https://www.rootficus.com/javascript-development"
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

      <div className="javascript-development">
        <section className="rf-development-banner">
          <div className="container">
            <div className="row align-items-center justify-content-end">
              <div className="col-xl-6">
                <div className="content">
                  <Breadcrumbs obj={breadcrumbs}></Breadcrumbs>

                  <h2>
                    India's<span> Foremost</span> JavaScript Development{' '}
                    <span>Firm</span>
                  </h2>
                  <p>
                    Experience unparalleled growth and innovation for your brand
                    with our cutting-edge JavaScript development solutions.
                    Tailored to perfection, our services promise exceptional
                    user experiences, paving the way for your business's
                    remarkable success.
                  </p>
                  <div className="banner-btn">
                    <a href="#form">
                      Consult Our JavaScript Development Team{' '}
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
                  Deploy <span>JavaScript Development</span> Team with Specific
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
                        <NextImage src="/images/React.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>React</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/AngularJS.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>AngularJS</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Vue-js.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Vue.js</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Ember-js.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Ember.js</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Preact.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Preact</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Svelte.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Svelte</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Backbone-js.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Backbone.js</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Alpine-js.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Alpine.js</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Node-js.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Node-js</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Next-js.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Next.js</h3>
                      </div>
                    </div>
                  </div>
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
                        <NextImage src="/images/Nuxt.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Nuxt</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Gatsby.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Gatsby</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Meteor-js.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Meteor.js</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Jest.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Jest</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Mocha.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Mocha</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Storybook.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Storybook</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Cypress.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Cypress</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Jasmine.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Jasmine</h3>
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
                  <NextImage src="/images/Image75.png" alt="" />
                </div>
              </div>
              <div className="col-xl-6">
                <div className="content">
                  <h2>
                    Empower<span> Your Growth with Our</span> Expert JavaScript
                    Development <span>Team</span>
                  </h2>
                  <p>
                    At our development firm, we craft dynamic and robust
                    JavaScript applications that fuel your digital growth. From
                    responsive web designs to interactive user interfaces, we
                    prioritize seamless user experiences that captivate and
                    retain audiences.
                  </p>
                  <div className="start-project-btn">
                    <a href="#form">
                      Start Your JavaScript Project Now{' '}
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
