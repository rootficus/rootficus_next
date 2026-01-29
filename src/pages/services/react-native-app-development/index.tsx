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

export default function ReactNativeAppDevelopment({ ...props }) {
  const breadcrumbs: any = {
    parentFolder: 'Services',
    parentFolderLink: '/react-native-app-development',
    title: 'React Native App Development',
  };
  return (
    <>
      <Head>
        <title>
          React Native App Development Services | Rootficus Information
          Technology
        </title>
        <meta
          name="description"
          content="Explore our React Native app development services at Rootficus Information Technology. We specialize in creating cross-platform mobile apps using React Native for a seamless user experience."
        />

        <meta
          property="og:title"
          content="React Native App Development Services | Rootficus Information Technology"
        />
        <meta
          property="og:alternate:title"
          content="Top React Native App Development Company"
        />
        <meta
          property="og:alternate:title"
          content="Expert React Native App Developers"
        />
        <meta
          property="og:alternate:title"
          content="Custom React Native Mobile Apps"
        />
        <meta
          property="og:alternate:title"
          content="Cross-Platform React Native Development"
        />
        <meta
          property="og:description"
          content="Explore our React Native app development services at Rootficus Information Technology. We specialize in creating cross-platform mobile apps using React Native for a seamless user experience."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:site_name"
          content="Rootficus Information Technology"
        />
        <meta
          property="og:url"
          content="https://www.rootficus.com/react-native-app-development"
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
          content="React Native App Development Services | Rootficus Information Technology"
        />
        <meta
          name="twitter:description"
          content="Explore our React Native app development services at Rootficus Information Technology. We specialize in creating cross-platform mobile apps using React Native for a seamless user experience."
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
          content="React Native App Development Services | Rootficus Information Technology"
        />
        <meta
          name="linkedin:description"
          content="Explore our React Native app development services at Rootficus Information Technology. We specialize in creating cross-platform mobile apps using React Native for a seamless user experience."
        />
        <meta
          name="linkedin:image"
          content="https://www.rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta
          name="keywords"
          content="React Native app development, cross-platform mobile apps, React Native development services, Rootficus Information Technology"
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="canonical"
          href="https://www.rootficus.com/react-native-app-development"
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

      <div className="react-native-app-development">
        <section className="rf-development-banner">
          <div className="container">
            <div className="row align-items-center justify-content-end">
              <div className="col-xl-6">
                <div className="content">
                  <Breadcrumbs obj={breadcrumbs}></Breadcrumbs>

                  <h2>
                    Top-Tier <span>React Native</span> App Development{' '}
                    <span>Company in India</span>
                  </h2>
                  <p>
                    We are India's leading react native app development firm
                    dedicated to empowering startups with innovative,
                    high-performance solutions for seamless user experiences.
                  </p>
                  <div className="banner-btn">
                    <a href="#form">
                      Consult Our React Native Team{' '}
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
                  Deploy <span>React Native</span> Team with{' '}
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
                        <NextImage src="/images/Ch.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>C#</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/ASP.NET.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>ASP.NET</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/MVC-Framework.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>MVC Framework</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Entity-Framework.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Entity Framework</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/ASP.NET.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>ASP.NET Web API</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Windows-Forms.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Windows Forms</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/WPF.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>WPF (Windows Presentation Foundation)</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/ASP.NET.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>ASP.NET Identity</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Azure.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Azure</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/SQL-Server.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>SQL Server</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Unit-Testing.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Unit Testing (MSTest, NUnit)</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Visual-Studio.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Visual Studio</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Dependency-Injection.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Dependency Injection (Autofac, Unity)</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/REST-and-SOAP-WebServices.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>REST and SOAP Web Services</h3>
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
                        <NextImage src="/images/CI-CD.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>
                          CI/CD (Continuous Integration/Continuous Deployment)
                        </h3>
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
                  <NextImage src="/images/Frame1261156143.png" alt="" />
                </div>
              </div>
              <div className="col-xl-6">
                <div className="content">
                  <h2>
                    <span>Why Opt for RootFicus as Your</span> Reliable Choice
                    for React Native <span>Mobile App Development?</span>.
                  </h2>
                  <p>
                    React Native eliminates the long-standing struggle for
                    budget-friendly app development. As a dedicated company, we
                    create structured, native-like UX apps swiftly and
                    efficiently.
                  </p>
                  <div className="start-project-btn">
                    <a href="#form">
                      Start Your React Native Project Now{' '}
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
