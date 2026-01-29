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

export default function JavaDevelopment({ ...props }) {
  const breadcrumbs: any = {
    parentFolder: 'Services',
    parentFolderLink: '/java-development',
    title: 'Java Development',
  };
  return (
    <>
      <Head>
        <title>
          Java Development Services | Rootficus Information Technology
        </title>
        <meta
          name="description"
          content="Explore our robust Java development services at Rootficus Information Technology. We specialize in crafting scalable and efficient Java applications to meet your business needs."
        />

        <meta
          property="og:title"
          content="Java Development Services | Rootficus Information Technology"
        />
        <meta
          property="og:alternate:title"
          content="Top Java Development Company"
        />
        <meta property="og:alternate:title" content="Expert Java Developers" />
        <meta
          property="og:alternate:title"
          content="Custom Java Application Development"
        />
        <meta property="og:alternate:title" content="Scalable Java Solutions" />
        <meta
          property="og:description"
          content="Explore our robust Java development services at Rootficus Information Technology. We specialize in crafting scalable and efficient Java applications to meet your business needs."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:site_name"
          content="Rootficus Information Technology"
        />
        <meta
          property="og:url"
          content="https://www.rootficus.com/java-development"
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
          content="Java Development Services | Rootficus Information Technology"
        />
        <meta
          name="twitter:description"
          content="Explore our robust Java development services at Rootficus Information Technology. We specialize in crafting scalable and efficient Java applications to meet your business needs."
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
          content="Java Development Services | Rootficus Information Technology"
        />
        <meta
          name="linkedin:description"
          content="Explore our robust Java development services at Rootficus Information Technology. We specialize in crafting scalable and efficient Java applications to meet your business needs."
        />
        <meta
          name="linkedin:image"
          content="https://www.rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta
          name="keywords"
          content="Java development services, custom Java application development, scalable Java solutions, Rootficus Information Technology"
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="canonical"
          href="https://www.rootficus.com/java-development"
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

      <div className="java-development">
        <section className="rf-development-banner">
          <div className="container">
            <div className="row align-items-center justify-content-end">
              <div className="col-xl-6">
                <div className="content">
                  <Breadcrumbs obj={breadcrumbs}></Breadcrumbs>

                  <h2>
                    <span>India's Premier</span> Java Development{' '}
                    <span>Company</span>
                  </h2>
                  <p>
                    Elevate your brand's performance and expansion by optimizing
                    Java development services. Our customized solutions
                    guarantee outstanding user experiences, propelling your
                    business towards success.
                  </p>
                  <div className="banner-btn">
                    <a href="#form">
                      Consult Our Java Development Team{' '}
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
                  Deploy <span>JAVA Development</span> Team with Specific Skill
                  Set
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
                        <NextImage src="/images/Vaadin.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Vaadin</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Apache-Struts-1.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Apache Struts 1</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Grails.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Grails</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Play-Framework.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Play Framework</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Apache-Wicket.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Apache Wicket</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Apache-Tapestry.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Apache Tapestry</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/JHipster.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>JHipster</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Spark.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Spark</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Eclipse-Jersey.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Eclipse Jersey</h3>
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
                        <NextImage src="/images/Apache-Sling.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Apache Sling</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Barracuda.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Barracuda</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/JBoss-Seam.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>JBoss Seam</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Apache-Cocoon.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Apache Cocoon</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/AppFuse.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>AppFuse</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Apache-Struts-1.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Apache Struts 2</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Quarkus.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Quarkus</h3>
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
                  <NextImage src="/images/Image77.png" alt="" />
                </div>
              </div>
              <div className="col-xl-6">
                <div className="content">
                  <h2>
                    Collaborate with<span> Our Expert</span> Java Developers{' '}
                    <span>for Cutting-Edge Solutions</span>
                  </h2>
                  <p>
                    Ready to refine your solutions and gain a competitive edge?
                    Let's collaborate for success – embark on the journey
                    towards exceptional Java development, guaranteeing enriched
                    user experiences and digital excellence!
                  </p>
                  <div className="start-project-btn">
                    <a href="#form">
                      Start Your Java Project Now{' '}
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
