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

export default function DotNetDevelopment({ ...props }) {
  const breadcrumbs: any = {
    parentFolder: 'Services',
    parentFolderLink: '/dot-net-development',
    title: '.NET Development',
  };
  return (
    <>
      <Head>
        <title>
          .NET Development Services | Rootficus Information Technology
        </title>
        <meta
          name="description"
          content="Explore our comprehensive .NET development services at Rootficus Information Technology. We specialize in building robust and scalable .NET applications tailored to meet your business objectives."
        />

        <meta
          property="og:title"
          content=".NET Development Services | Rootficus Information Technology"
        />
        <meta
          property="og:alternate:title"
          content="Top .NET Development Company"
        />
        <meta property="og:alternate:title" content="Expert .NET Developers" />
        <meta
          property="og:alternate:title"
          content="Custom .NET Application Development"
        />
        <meta property="og:alternate:title" content="Scalable .NET Solutions" />
        <meta
          property="og:description"
          content="Explore our comprehensive .NET development services at Rootficus Information Technology. We specialize in building robust and scalable .NET applications tailored to meet your business objectives."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:site_name"
          content="Rootficus Information Technology"
        />
        <meta
          property="og:url"
          content="https://www.rootficus.com/dot-net-development"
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
          content=".NET Development Services | Rootficus Information Technology"
        />
        <meta
          name="twitter:description"
          content="Explore our comprehensive .NET development services at Rootficus Information Technology. We specialize in building robust and scalable .NET applications tailored to meet your business objectives."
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
          content=".NET Development Services | Rootficus Information Technology"
        />
        <meta
          name="linkedin:description"
          content="Explore our comprehensive .NET development services at Rootficus Information Technology. We specialize in building robust and scalable .NET applications tailored to meet your business objectives."
        />
        <meta
          name="linkedin:image"
          content="https://www.rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta
          name="keywords"
          content=".NET development services, custom .NET application development, scalable .NET solutions, Rootficus Information Technology"
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="canonical"
          href="https://www.rootficus.com/dot-net-development"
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

      <div className="dot-net-development">
        <section className="rf-development-banner">
          <div className="container">
            <div className="row align-items-center justify-content-end">
              <div className="col-xl-6">
                <div className="content">
                  <Breadcrumbs obj={breadcrumbs}></Breadcrumbs>

                  <h2>
                    <span>India's Foremost</span> .NET Development{' '}
                    <span>Firm</span>
                  </h2>
                  <p>
                    Elevate your brand's performance and expansion by optimizing
                    .Net development services. Our customized solutions
                    guarantee outstanding user experiences, propelling your
                    business towards success.
                  </p>
                  <div className="banner-btn">
                    <a href="#form">
                      Consult Our .Net Development Team{' '}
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
                  Deploy <span>.Net Development</span> Team with Specific Skill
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
                  <NextImage src="/images/Image72.png" alt="" />
                </div>
              </div>
              <div className="col-xl-6">
                <div className="content">
                  <h2>
                    Partner with<span> Our Skilled</span> .NET Developers{' '}
                    <span>for Innovative Solutions</span>
                  </h2>
                  <p>
                    Ready to refine your solutions and gain a competitive edge?
                    Let's collaborate for success – embark on the journey
                    towards exceptional Java development, guaranteeing enriched
                    user experiences and digital excellence!
                  </p>
                  <div className="start-project-btn">
                    <a href="#form">
                      Start Your .Net Project Now{' '}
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
