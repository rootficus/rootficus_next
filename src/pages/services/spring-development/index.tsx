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

export default function SpringDevelopment({ ...props }) {
  const breadcrumbs: any = {
    parentFolder: 'Services',
    parentFolderLink: '/spring-development',
    title: 'Spring Development',
  };
  return (
    <>
      <Head>
        <title>
          Spring Development Services | Rootficus Information Technology
        </title>
        <meta
          name="description"
          content="Explore our Spring development services at Rootficus Information Technology. Our experienced Spring developers deliver high-quality and scalable solutions tailored to your business needs."
        />

        <meta
          property="og:title"
          content="Spring Development Services | Rootficus Information Technology"
        />
        <meta
          property="og:alternate:title"
          content="Top Spring Development Company"
        />
        <meta
          property="og:alternate:title"
          content="Expert Spring Developers"
        />
        <meta property="og:alternate:title" content="Custom Spring Solutions" />
        <meta
          property="og:alternate:title"
          content="Scalable Spring App Development"
        />
        <meta
          property="og:description"
          content="Explore our Spring development services at Rootficus Information Technology. Our experienced Spring developers deliver high-quality and scalable solutions tailored to your business needs."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:site_name"
          content="Rootficus Information Technology"
        />
        <meta
          property="og:url"
          content="https://www.rootficus.com/spring-development"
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
          content="Spring Development Services | Rootficus Information Technology"
        />
        <meta
          name="twitter:description"
          content="Explore our Spring development services at Rootficus Information Technology. Our experienced Spring developers deliver high-quality and scalable solutions tailored to your business needs."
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
          content="Spring Development Services | Rootficus Information Technology"
        />
        <meta
          name="linkedin:description"
          content="Explore our Spring development services at Rootficus Information Technology. Our experienced Spring developers deliver high-quality and scalable solutions tailored to your business needs."
        />
        <meta
          name="linkedin:image"
          content="https://www.rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta
          name="keywords"
          content="Spring development services, Spring app development, Spring solutions, Rootficus Information Technology"
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="canonical"
          href="https://www.rootficus.com/spring-development"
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

      <div className="spring-development">
        <section className="rf-development-banner">
          <div className="container">
            <div className="row align-items-center justify-content-end">
              <div className="col-xl-6">
                <div className="content">
                  <Breadcrumbs obj={breadcrumbs}></Breadcrumbs>

                  <h2>
                    <span> Leading </span> Spring Framework Solutions{' '}
                    <span> in India's Tech Landscape </span>
                  </h2>
                  <p>
                    Discover unmatched innovation through our premier Spring
                    development services. Tailored solutions ensure seamless
                    performance and scalability, laying the groundwork for your
                    business triumph.
                  </p>
                  <div className="banner-btn">
                    <a href="#form">
                      Consult Our Spring Development Team{' '}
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
                  Deploy <span>Spring Development</span> Team with Specific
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
                        <NextImage src="/images/Javascript.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Java</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Spring-Framework.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Spring Framework</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Spring-Boot.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Spring Boot</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Spring-Framework.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Spring MVC</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Hibernate-or-JPA.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Hibernate or JPA (Java Persistence API)</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/RESTful-APIs.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>RESTful Web Services</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Spring-Security.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Spring Security</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Maven-or-Gradle.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Maven or Gradle</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/JUnit-and-Mockito.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>JUnit and Mockito for Testing</h3>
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
                          src="/images/Microservices-Architecture.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Microservices Architecture</h3>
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
                        <NextImage src="/images/Spring-Data.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Spring Data</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Spring-Cloud.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Spring Cloud</h3>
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
                        <NextImage src="/images/Jenkins-or-other.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Jenkins or other CI/CD tools</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/WebSockets.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>WebSockets</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/RabbitMQ.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>RabbitMQ or Kafka (for messaging)</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Thymeleaf.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Thymeleaf or other template engines</h3>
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
                  <NextImage src="/images/Image62.png" alt="" />
                </div>
              </div>
              <div className="col-xl-6">
                <div className="content">
                  <h2>
                    <span> Collaborate with Our Proficient </span> Spring
                    Developers <span> for Advanced Solutions</span>{' '}
                  </h2>
                  <p>
                    Ready to take your solutions to new heights and make a mark
                    in the market? Let's unite for success – delve into the
                    domain of outstanding Spring development, ensuring superior
                    user experiences and digital dominance!
                  </p>
                  <div className="start-project-btn">
                    <a href="#form">
                      Start Your Spring Project Now{' '}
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
