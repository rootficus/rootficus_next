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

export default function DjangoDevelopment({ ...props }) {
  const breadcrumbs: any = {
    parentFolder: 'Services',
    parentFolderLink: '/django-development',
    title: 'Django Development',
  };
  return (
    <>
      <Head>
        <title>
          Django Development Services | Rootficus Information Technology
        </title>
        <meta
          name="description"
          content="Explore our Django development services at Rootficus Information Technology. Our skilled Django developers deliver robust and scalable solutions tailored to your specific business requirements."
        />

        <meta
          property="og:title"
          content="Django Development Services | Rootficus Information Technology"
        />
        <meta
          property="og:alternate:title"
          content="Top Django Development Company"
        />
        <meta
          property="og:alternate:title"
          content="Expert Django Developers"
        />
        <meta property="og:alternate:title" content="Custom Django Solutions" />
        <meta
          property="og:alternate:title"
          content="Scalable Django App Development"
        />
        <meta
          property="og:description"
          content="Explore our Django development services at Rootficus Information Technology. Our skilled Django developers deliver robust and scalable solutions tailored to your specific business requirements."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:site_name"
          content="Rootficus Information Technology"
        />
        <meta
          property="og:url"
          content="https://www.rootficus.com/django-development"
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
          content="Django Development Services | Rootficus Information Technology"
        />
        <meta
          name="twitter:description"
          content="Explore our Django development services at Rootficus Information Technology. Our skilled Django developers deliver robust and scalable solutions tailored to your specific business requirements."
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
          content="Django Development Services | Rootficus Information Technology"
        />
        <meta
          name="linkedin:description"
          content="Explore our Django development services at Rootficus Information Technology. Our skilled Django developers deliver robust and scalable solutions tailored to your specific business requirements."
        />
        <meta
          name="linkedin:image"
          content="https://www.rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta
          name="keywords"
          content="Django development services, Django app development, Django solutions, Rootficus Information Technology"
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="canonical"
          href="https://www.rootficus.com/django-development"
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

      <div className="django-development">
        <section className="rf-development-banner">
          <div className="container">
            <div className="row align-items-center justify-content-end">
              <div className="col-xl-6">
                <div className="content">
                  <Breadcrumbs obj={breadcrumbs}></Breadcrumbs>

                  <h2>
                    <span> India's Leading-Edge </span> Django Development{' '}
                    <span> Company </span>
                  </h2>
                  <p>
                    Experience unparalleled innovation with our top-tier Django
                    development services. Our carefully tailored solutions
                    ensure seamless performance and scalability, setting the
                    stage for your business's success.
                  </p>
                  <div className="banner-btn">
                    <a href="#form">
                      Consult Our Django Development Team{' '}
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
                  Deploy <span>Django Development</span> Team with Specific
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
                        <NextImage src="/images/Python.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Python</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Django-Framework.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Django Framework</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Django-REST-Framework.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Django REST Framework</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/HTML5.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>HTML, CSS, and JavaScript</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Django-Framework.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>ORM (Object-Relational Mapping)</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/SQL.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>SQL and Database Design</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/RESTful-API-Development.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>RESTful API Development</h3>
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
                        <NextImage
                          src="/images/Linux-Unix-Administration.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Linux/Unix Command Line Basics</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/AngularJS.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>
                          Front-end Frameworks (React, Angular, Vue.js) - Basic
                          Understanding
                        </h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Testing-Tools.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Testing Tools (PyTest, Django's Test Framework)</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Celery-for-Asynchronous.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Celery for Asynchronous Task Processing</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Docker.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Docker</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Version-Control-Systems.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Version Control Systems</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/MVC-and-MVT.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>MVC and MVT Architectures</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Security-Best-Practices.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Security Best Practices in Web Development</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Virtual-Environments.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Virtual Environments (venv, pipenv)</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Deployment-and-Hosting.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Deployment and Hosting</h3>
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
                  <NextImage src="/images/Image61.png" alt="" />
                </div>
              </div>
              <div className="col-xl-6">
                <div className="content">
                  <h2>
                    <span> Revolutionize Your Business with Exceptional </span>{' '}
                    Django Development <span> Solutions</span>{' '}
                  </h2>
                  <p>
                    Empower Your Business with Top-tier Django Development
                    Solutions Embark on a journey of unparalleled growth and
                    innovation for your brand through our state-of-the-art
                    Django development services. Meticulously crafted, our
                    solutions guarantee exceptional operational experiences,
                    paving the path for your business's remarkable success.
                  </p>
                  <div className="start-project-btn">
                    <a href="#form">
                      Start Your Django Project Now{' '}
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
