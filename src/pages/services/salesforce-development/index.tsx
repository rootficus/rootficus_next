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

export default function SalesforceDevelopment({ ...props }) {
  const breadcrumbs: any = {
    parentFolder: 'Services',
    parentFolderLink: '/salesforce-development',
    title: 'Salesforce Development',
  };
  return (
    <>
      <Head>
        <title>
          Salesforce Development Services | Rootficus Information Technology
        </title>
        <meta
          name="description"
          content="Empower your business with our Salesforce development services at Rootficus Information Technology. We specialize in custom Salesforce solutions to streamline your processes and boost productivity."
        />

        <meta
          property="og:title"
          content="Salesforce Development Services | Rootficus Information Technology"
        />
        <meta
          property="og:alternate:title"
          content="Top Salesforce Development Company"
        />
        <meta
          property="og:alternate:title"
          content="Expert Salesforce Developers"
        />
        <meta
          property="og:alternate:title"
          content="Custom Salesforce Solutions"
        />
        <meta
          property="og:alternate:title"
          content="Salesforce Integration Services"
        />
        <meta
          property="og:description"
          content="Empower your business with our Salesforce development services at Rootficus Information Technology. We specialize in custom Salesforce solutions to streamline your processes and boost productivity."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:site_name"
          content="Rootficus Information Technology"
        />
        <meta
          property="og:url"
          content="https://www.rootficus.com/salesforce-development"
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
          content="Salesforce Development Services | Rootficus Information Technology"
        />
        <meta
          name="twitter:description"
          content="Empower your business with our Salesforce development services at Rootficus Information Technology. We specialize in custom Salesforce solutions to streamline your processes and boost productivity."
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
          content="Salesforce Development Services | Rootficus Information Technology"
        />
        <meta
          name="linkedin:description"
          content="Empower your business with our Salesforce development services at Rootficus Information Technology. We specialize in custom Salesforce solutions to streamline your processes and boost productivity."
        />
        <meta
          name="linkedin:image"
          content="https://www.rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta
          name="keywords"
          content="Salesforce development services, Salesforce solutions, Salesforce integration, Rootficus Information Technology"
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="canonical"
          href="https://www.rootficus.com/salesforce-development"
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

      <div className="salesforce-development">
        <section className="rf-development-banner">
          <div className="container">
            <div className="row align-items-center justify-content-end">
              <div className="col-xl-6">
                <div className="content">
                  <Breadcrumbs obj={breadcrumbs}></Breadcrumbs>

                  <h2>
                    <span>India's Top-Tier </span> Salesforce Solutions{' '}
                    <span> Enabler </span>
                  </h2>
                  <p>
                    Embark on an exceptional journey of unparalleled growth and
                    innovation for your brand with our sophisticated Salesforce
                    solutions. Meticulously tailored, our services ensure
                    exceptional operational experiences, paving the way for your
                    business's extraordinary success.
                  </p>
                  <div className="banner-btn">
                    <a href="#form">
                      Consult Our Salesforce Development Team{' '}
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
                  Deploy <span>Salesforce Development</span> Team with Specific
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
                        <NextImage src="/images/Apex.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Apex</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Visualforce.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Visualforce</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Salesforce-Lightning.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Salesforce Lightning</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/SOQL-and-SOSL.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>SOQL and SOSL</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Salesforce-CRM-Knowledge.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Salesforce CRM Knowledge</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Salesforce-Object-Query-Language.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Salesforce Object Query Language (SOQL)</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Process-Builder.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Process Builder</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Workflow-Rules.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Workflow Rules</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Salesforce-APIs.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Salesforce APIs</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Data-Modeling.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Data Modeling</h3>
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
                        <NextImage src="/images/JavaScript.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>JavaScript</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/HTML5.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>HTML and CSS</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/REST-and-SOAP-APIs.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>REST and SOAP APIs</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Workflow-Rules.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Integration Experience</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Workflow-Rules.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>
                          Salesforce Platform Developer I & II Certifications
                        </h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Aura-Framework.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Aura Framework</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Salesforce-DX.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Salesforce DX</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Workflow-Rules.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Batch and Scheduled Apex</h3>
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
                  <NextImage src="/images/Image71.png" alt="" />
                </div>
              </div>
              <div className="col-xl-6">
                <div className="content">
                  <h2>
                    <span> Fuel Your Growth with Our Proficient </span>{' '}
                    Salesforce <span>Team</span>
                  </h2>
                  <p>
                    Within our development firm, we excel in implementing
                    Salesforce practices that power digital expansion. Whether
                    it involves designing responsive web interfaces or
                    engineering interactive user experiences, our primary goal
                    is delivering flawless user interactions that engage and
                    retain audiences.
                  </p>
                  <div className="start-project-btn">
                    <a href="#form">
                      Start Your Development Project Now{' '}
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
