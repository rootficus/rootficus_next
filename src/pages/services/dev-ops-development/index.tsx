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

export default function DevOpsDevelopment({ ...props }) {
  const breadcrumbs: any = {
    parentFolder: 'Services',
    parentFolderLink: '/dev-ops-development',
    title: 'DevOps Development',
  };
  return (
    <>
      <Head>
        <title>
          DevOps Development Services | Rootficus Information Technology
        </title>
        <meta
          name="description"
          content="Explore our comprehensive DevOps development services at Rootficus Information Technology. We specialize in implementing DevOps practices to enhance your software development lifecycle."
        />

        <meta
          property="og:title"
          content="DevOps Development Services | Rootficus Information Technology"
        />
        <meta
          property="og:alternate:title"
          content="Top DevOps Development Company"
        />
        <meta property="og:alternate:title" content="Expert DevOps Engineers" />
        <meta
          property="og:alternate:title"
          content="DevOps Implementation Services"
        />
        <meta
          property="og:alternate:title"
          content="Enhance Software Development with DevOps"
        />
        <meta
          property="og:description"
          content="Explore our comprehensive DevOps development services at Rootficus Information Technology. We specialize in implementing DevOps practices to enhance your software development lifecycle."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:site_name"
          content="Rootficus Information Technology"
        />
        <meta
          property="og:url"
          content="https://www.rootficus.com/dev-ops-development"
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
          content="DevOps Development Services | Rootficus Information Technology"
        />
        <meta
          name="twitter:description"
          content="Explore our comprehensive DevOps development services at Rootficus Information Technology. We specialize in implementing DevOps practices to enhance your software development lifecycle."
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
          content="DevOps Development Services | Rootficus Information Technology"
        />
        <meta
          name="linkedin:description"
          content="Explore our comprehensive DevOps development services at Rootficus Information Technology. We specialize in implementing DevOps practices to enhance your software development lifecycle."
        />
        <meta
          name="linkedin:image"
          content="https://www.rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta
          name="keywords"
          content="DevOps development services, DevOps implementation, software development lifecycle, Rootficus Information Technology"
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="canonical"
          href="https://www.rootficus.com/dev-ops-development"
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

      <div className="dev-ops-development">
        <section className="rf-development-banner">
          <div className="container">
            <div className="row align-items-center justify-content-end">
              <div className="col-xl-6">
                <div className="content">
                  <Breadcrumbs obj={breadcrumbs}></Breadcrumbs>

                  <h2>
                    <span>India's Premier</span> DevOps{' '}
                    <span> Solutions Provider </span>
                  </h2>
                  <p>
                    Embark on a journey of unmatched growth and innovation for
                    your brand with our state-of-the-art DevOps solutions.
                    Meticulously crafted, our services guarantee exceptional
                    operational experiences, paving the path for your business's
                    remarkable success.
                  </p>
                  <div className="banner-btn">
                    <a href="#form">
                      Consult Our DevOps Development Team{' '}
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
                  Deploy <span>DevOps Development</span> Team with Specific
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
                        <NextImage
                          src="/images/Linux-Unix-Administration.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Linux/Unix Administration</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Scripting.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Scripting</h3>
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
                        <NextImage src="/images/Kubernetes.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Kubernetes</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Jenkins.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Jenkins</h3>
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
                        <NextImage src="/images/Cake-PHP.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>CI/CD Pipelines</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Configuration-Management.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Configuration Management</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Cloud-Services.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Cloud Services</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Terraform.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Terraform</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Monitoring-Tools.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Monitoring Tools</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Logging-Tools.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Logging Tools</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Network-Security-and-Firewalls.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Network Security and Firewalls</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Infrastructure-as-Code.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Infrastructure as Code</h3>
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
                        <NextImage src="/images/VMware.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>VMware</h3>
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
                  <NextImage src="/images/Image-78.png" alt="" />
                </div>
              </div>
              <div className="col-xl-6">
                <div className="content">
                  <h2>
                    Empower<span> Your Growth with </span> Our Expert DevOps{' '}
                    <span>Team</span>
                  </h2>
                  <p>
                    At our development firm, we specialize in implementing
                    DevOps practices that drive digital growth. From crafting
                    responsive web designs to engineering interactive user
                    interfaces, our focus remains on delivering seamless user
                    experiences that captivate and retain audiences.
                  </p>
                  <div className="start-project-btn">
                    <a href="#form">
                      Start Your DevOps Project Now{' '}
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
