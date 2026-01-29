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

export default function AzureDevelopment({ ...props }) {
  const breadcrumbs: any = {
    parentFolder: 'Services',
    parentFolderLink: '/azure-development',
    title: 'Azure Development',
  };
  return (
    <>
      <Head>
        <title>
          Azure Development Services | Rootficus Information Technology
        </title>
        <meta
          name="description"
          content="Explore our Azure development services at Rootficus Information Technology. We offer expertise in building robust and scalable applications on the Microsoft Azure cloud platform."
        />

        <meta
          property="og:title"
          content="Azure Development Services | Rootficus Information Technology"
        />
        <meta
          property="og:alternate:title"
          content="Top Azure Development Company"
        />
        <meta
          property="og:alternate:title"
          content="Microsoft Azure Cloud Solutions"
        />
        <meta
          property="og:alternate:title"
          content="Scalable Azure Applications"
        />
        <meta
          property="og:alternate:title"
          content="Secure Azure Development"
        />
        <meta
          property="og:description"
          content="Explore our Azure development services at Rootficus Information Technology. We offer expertise in building robust and scalable applications on the Microsoft Azure cloud platform."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:site_name"
          content="Rootficus Information Technology"
        />
        <meta
          property="og:url"
          content="https://www.rootficus.com/azure-development"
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
          content="Azure Development Services | Rootficus Information Technology"
        />
        <meta
          name="twitter:description"
          content="Explore our Azure development services at Rootficus Information Technology. We offer expertise in building robust and scalable applications on the Microsoft Azure cloud platform."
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
          content="Azure Development Services | Rootficus Information Technology"
        />
        <meta
          name="linkedin:description"
          content="Explore our Azure development services at Rootficus Information Technology. We offer expertise in building robust and scalable applications on the Microsoft Azure cloud platform."
        />
        <meta
          name="linkedin:image"
          content="https://www.rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta
          name="keywords"
          content="Azure development services, Microsoft Azure cloud solutions, scalable Azure applications, secure Azure development, Rootficus Information Technology"
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="canonical"
          href="https://www.rootficus.com/azure-development"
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

      <div className="azure-development">
        <section className="rf-development-banner">
          <div className="container">
            <div className="row align-items-center justify-content-end">
              <div className="col-xl-6">
                <div className="content">
                  <Breadcrumbs obj={breadcrumbs}></Breadcrumbs>

                  <h2>
                    <span> India's Premier </span> Azure Development{' '}
                    <span> Firm </span>
                  </h2>
                  <p>
                    Embark on an unparalleled innovation journey with our
                    top-tier Azure development services. Our meticulously
                    tailored solutions assure flawless performance and
                    scalability, setting the stage for your business's triumph.
                  </p>
                  <div className="banner-btn">
                    <a href="#form">
                      Consult Our Azure Development Team{' '}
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
                  Deploy <span>Azure Development</span> Team with Specific Skill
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
                        <NextImage src="/images/Azure-Services.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Azure Services</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/SQL.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Azure SQL Database</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Azure-DevOps.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Azure DevOps</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Azure-Storage-Solutions.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Azure Storage Solutions</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/ARM-Templates.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>ARM Templates</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Azure-Active-Directory.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Azure Active Directory</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/PowerShell.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>PowerShell or Azure CLI</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Azure-Kubernetes.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Azure Kubernetes Service (AKS)</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Azure-Logic-Apps.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Azure Logic Apps</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Azure-Services.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Microservices on AzureDash</h3>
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
                  <NextImage src="/images/Image67.png" alt="" />
                </div>
              </div>
              <div className="col-xl-6">
                <div className="content">
                  <h2>
                    <span> Collaborate with Our Expert </span> Azure Engineers{' '}
                    <span> for Cutting-Edge Solutions</span>{' '}
                  </h2>
                  <p>
                    Ready to elevate your solutions and stand out in the market?
                    Let's team up for success – venture into the world of
                    exceptional Azure development, ensuring top-notch cloud
                    capabilities and digital excellence!
                  </p>
                  <div className="start-project-btn">
                    <a href="#form">
                      Start Your Azure Project Now{' '}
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
