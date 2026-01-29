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
    parentFolderLink: '/php-development',
    title: 'PHP Development',
  };
  return (
    <>
      <Head>
        <title>
          PHP Development Services | Rootficus Information Technology
        </title>
        <meta
          name="description"
          content="Explore our PHP development services at Rootficus Information Technology. We specialize in building dynamic and scalable web applications using PHP."
        />

        <meta
          property="og:title"
          content="PHP Development Services | Rootficus Information Technology"
        />
        <meta
          property="og:alternate:title"
          content="Top PHP Development Company"
        />
        <meta property="og:alternate:title" content="Expert PHP Developers" />
        <meta
          property="og:alternate:title"
          content="Custom PHP Application Development"
        />
        <meta property="og:alternate:title" content="Scalable PHP Solutions" />
        <meta
          property="og:description"
          content="Explore our PHP development services at Rootficus Information Technology. We specialize in building dynamic and scalable web applications using PHP."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:site_name"
          content="Rootficus Information Technology"
        />
        <meta
          property="og:url"
          content="https://www.rootficus.com/php-development"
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
          content="PHP Development Services | Rootficus Information Technology"
        />
        <meta
          name="twitter:description"
          content="Explore our PHP development services at Rootficus Information Technology. We specialize in building dynamic and scalable web applications using PHP."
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
          content="PHP Development Services | Rootficus Information Technology"
        />
        <meta
          name="linkedin:description"
          content="Explore our PHP development services at Rootficus Information Technology. We specialize in building dynamic and scalable web applications using PHP."
        />
        <meta
          name="linkedin:image"
          content="https://www.rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta
          name="keywords"
          content="PHP development services, custom PHP application development, scalable PHP solutions, Rootficus Information Technology"
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="canonical"
          href="https://www.rootficus.com/php-development"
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

      <div className="php-development">
        <section className="rf-development-banner">
          <div className="container">
            <div className="row align-items-center justify-content-end">
              <div className="col-xl-6">
                <div className="content">
                  <Breadcrumbs obj={breadcrumbs}></Breadcrumbs>

                  <h2>
                    India's<span> Leading</span> PHP Development{' '}
                    <span> Company </span>
                  </h2>
                  <p>
                    Unlock unparalleled growth and innovation for your brand
                    through our top-tier PHP development solutions. Meticulously
                    crafted, our services ensure exceptional user experiences,
                    propelling your business towards remarkable success.
                  </p>
                  <div className="banner-btn">
                    <a href="#form">
                      Consult Our PHP Development Team{' '}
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
                        <NextImage src="/images/Laravel.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Laravel</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Symfony.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Symfony</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/CodeIgniter.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>CodeIgniter</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Yiifamework.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Yiifamework</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/PHP-Unit.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>PHP Unit</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Phaicon.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Phaicon</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Cake-PHP.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Cake PHP</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Ice-Framework.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Ice Framework</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/PHP.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Query PHP</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Dash.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Dash</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Zest-Framework.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Zest-Framework</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Roduck.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Roduck</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/MODX.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>MODX</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/UserFrosting.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>UserFrosting</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Red-Cat.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Red Cat</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Elefant-cms.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Elefant cms</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Cross-PHP.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Cross PHP</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Mockery.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Mockery</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/PHP-Spec.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>PHP Spec</h3>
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
                  <NextImage src="/images/Image76.png" alt="" />
                </div>
              </div>
              <div className="col-xl-6">
                <div className="content">
                  <h2>
                    <span>Drive Your Growth with Our Skilled</span> PHP
                    Development <span>Team</span>
                  </h2>
                  <p>
                    In our development agency, we engineer resilient and
                    versatile PHP applications that drive your online expansion.
                    From adaptive web designs to engaging user interfaces, we
                    prioritize delivering seamless user experiences that engage
                    and retain your audience
                  </p>
                  <div className="start-project-btn">
                    <a href="#form">
                      Start Your PHP Project Now{' '}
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
