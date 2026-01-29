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

export default function SecurityEngineers({ ...props }) {
  const breadcrumbs: any = {
    parentFolder: 'Services',
    parentFolderLink: '/security-engineers',
    title: 'Security Engineers',
  };
  return (
    <>
      <Head>
        <title>Security Engineers | Rootficus Information Technology</title>
        <meta
          name="description"
          content="Enhance your cybersecurity with our skilled security engineers at Rootficus Information Technology. We provide comprehensive security solutions to protect your digital assets and ensure a secure online environment."
        />

        <meta
          property="og:title"
          content="Security Engineers | Rootficus Information Technology"
        />
        <meta property="og:alternate:title" content="Top Security Engineers" />
        <meta
          property="og:alternate:title"
          content="Expert Cybersecurity Solutions"
        />
        <meta
          property="og:alternate:title"
          content="Digital Security Services"
        />
        <meta
          property="og:alternate:title"
          content="Secure Online Environment"
        />
        <meta
          property="og:description"
          content="Enhance your cybersecurity with our skilled security engineers at Rootficus Information Technology. We provide comprehensive security solutions to protect your digital assets and ensure a secure online environment."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:site_name"
          content="Rootficus Information Technology"
        />
        <meta
          property="og:url"
          content="https://www.rootficus.com/security-engineers"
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
          content="Security Engineers | Rootficus Information Technology"
        />
        <meta
          name="twitter:description"
          content="Enhance your cybersecurity with our skilled security engineers at Rootficus Information Technology. We provide comprehensive security solutions to protect your digital assets and ensure a secure online environment."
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
          content="Security Engineers | Rootficus Information Technology"
        />
        <meta
          name="linkedin:description"
          content="Enhance your cybersecurity with our skilled security engineers at Rootficus Information Technology. We provide comprehensive security solutions to protect your digital assets and ensure a secure online environment."
        />
        <meta
          name="linkedin:image"
          content="https://www.rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta
          name="keywords"
          content="security engineers, cybersecurity solutions, digital security services, Rootficus Information Technology"
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="canonical"
          href="https://www.rootficus.com/security-engineers"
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

      <div className="security-engineers">
        <section className="rf-development-banner">
          <div className="container">
            <div className="row align-items-center justify-content-end">
              <div className="col-xl-6">
                <div className="content">
                  <Breadcrumbs obj={breadcrumbs}></Breadcrumbs>

                  <h2>
                    <span> India's Premier </span> Security Engineering{' '}
                    <span> Firm </span>
                  </h2>
                  <p>
                    Embark on a path of unparalleled security innovation with
                    our top-notch expertise in security engineering. Our
                    meticulously designed solutions ensure robust protection and
                    resilience, establishing a secure foundation for your
                    business's success.
                  </p>
                  <div className="banner-btn">
                    <a href="#form">
                      Consult Our Security Engineers{' '}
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
                  Deploy <span>Security Engineering</span> Team with Specific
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
                        <NextImage src="/images/Network-Security.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Network Security</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Firewall-Management.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Firewall Management</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Intrusion-Detection-Systems.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Intrusion Detection Systems (IDS)</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Intrusion-Prevention-Systems.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Intrusion Prevention Systems (IPS)</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Cryptography.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Cryptography</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Risk-Assessment.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Risk Assessment and Management</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/SIEM.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>
                          Security Information and Event Management (SIEM)
                        </h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Penetration-Testing.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Penetration Testing</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Vulnerability-Assessment.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Vulnerability Assessment</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Incident-Response.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Incident Response and Forensics</h3>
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
                  <NextImage src="/images/Image65.png" alt="" />
                </div>
              </div>
              <div className="col-xl-6">
                <div className="content">
                  <h2>
                    <span> Collaborate with Our Expert </span> Security
                    Engineers <span> for Advanced Security Solutions</span>{' '}
                  </h2>
                  <p>
                    Ready to fortify your systems and make a substantial impact
                    in the industry? Let's unite for success – explore the world
                    of exceptional security engineering, ensuring fortified
                    protection and technological excellence!
                  </p>
                  <div className="start-project-btn">
                    <a href="#form">
                      Start Your Security Engineering Project Now{' '}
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
