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

export default function PythonDevelopment({ ...props }) {
  const breadcrumbs: any = {
    parentFolder: 'Services',
    parentFolderLink: '/python-development',
    title: 'Python Development',
  };
  return (
    <>
      <Head>
        <title>
          Python Development Services | Rootficus Information Technology
        </title>
        <meta
          name="description"
          content="Explore our Python development services at Rootficus Information Technology. We specialize in building scalable and innovative Python applications to propel your business forward."
        />

        <meta
          property="og:title"
          content="Python Development Services | Rootficus Information Technology"
        />
        <meta
          property="og:alternate:title"
          content="Top Python Development Company"
        />
        <meta
          property="og:alternate:title"
          content="Expert Python Developers"
        />
        <meta
          property="og:alternate:title"
          content="Custom Python Application Development"
        />
        <meta
          property="og:alternate:title"
          content="Innovative Python Solutions"
        />
        <meta
          property="og:description"
          content="Explore our Python development services at Rootficus Information Technology. We specialize in building scalable and innovative Python applications to propel your business forward."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:site_name"
          content="Rootficus Information Technology"
        />
        <meta
          property="og:url"
          content="https://www.rootficus.com/python-development"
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
          content="Python Development Services | Rootficus Information Technology"
        />
        <meta
          name="twitter:description"
          content="Explore our Python development services at Rootficus Information Technology. We specialize in building scalable and innovative Python applications to propel your business forward."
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
          content="Python Development Services | Rootficus Information Technology"
        />
        <meta
          name="linkedin:description"
          content="Explore our Python development services at Rootficus Information Technology. We specialize in building scalable and innovative Python applications to propel your business forward."
        />
        <meta
          name="linkedin:image"
          content="https://www.rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta
          name="keywords"
          content="Python development services, custom Python application development, innovative Python solutions, Rootficus Information Technology"
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="canonical"
          href="https://www.rootficus.com/python-development"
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

      <div className="python-development">
        <section className="rf-development-banner">
          <div className="container">
            <div className="row align-items-center justify-content-end">
              <div className="col-xl-6">
                <div className="content">
                  <Breadcrumbs obj={breadcrumbs}></Breadcrumbs>

                  <h2>
                    <span>India's Premier</span> Python Development{' '}
                    <span>Company</span>
                  </h2>
                  <p>
                    Boost your brand's performance and expansion with our
                    high-quality Python development services. Our customized
                    solutions guarantee exceptional user experiences, propelling
                    your business towards resounding success.
                  </p>
                  <div className="banner-btn">
                    <a href="#form">
                      Consult Our Python Development Team{' '}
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
                  Deploy <span>Python Development</span> Team with Specific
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
                        <NextImage src="/images/Django.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Django</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Flask.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Flask</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/CherryPy.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>CherryPy</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Web2py.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Web2py</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/TurboGears.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>TurboGears</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Pylons-Project.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Pylons Project</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Grok.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Grok</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/FastAPI.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>FastAPI</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Jam-py.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Jam.py</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Quixote.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Quixote</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Nevow.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Nevow</h3>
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
                  <NextImage src="/images/Image74.png" alt="" />
                </div>
              </div>
              <div className="col-xl-6">
                <div className="content">
                  <h2>
                    Collaborate<span> with Our Proficient</span> Python
                    Developers <span>for Advanced Solutions</span>
                  </h2>
                  <p>
                    Are you ready to refine your offerings and make a mark in
                    the market? Let's collaborate for success – delve into the
                    world of superior Python development, ensuring improved user
                    experiences and digital expertise!
                  </p>
                  <div className="start-project-btn">
                    <a href="#form">
                      Start Your Python Project Now{' '}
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
