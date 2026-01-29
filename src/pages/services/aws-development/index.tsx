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

export default function AWSDevelopment({ ...props }) {
  const breadcrumbs: any = {
    parentFolder: 'Services',
    parentFolderLink: '/aws-development',
    title: 'AWS Development',
  };
  return (
    <>
      <Head>
        <title>
          AWS Development Services | Rootficus Information Technology
        </title>
        <meta
          name="description"
          content="Explore our AWS development services at Rootficus Information Technology. We provide expert solutions for building scalable, secure, and efficient applications on the Amazon Web Services (AWS) platform."
        />

        <meta
          property="og:title"
          content="AWS Development Services | Rootficus Information Technology"
        />
        <meta
          property="og:alternate:title"
          content="Top AWS Development Company"
        />
        <meta property="og:alternate:title" content="AWS Cloud Solutions" />
        <meta
          property="og:alternate:title"
          content="Scalable AWS Applications"
        />
        <meta property="og:alternate:title" content="Secure AWS Development" />
        <meta
          property="og:description"
          content="Explore our AWS development services at Rootficus Information Technology. We provide expert solutions for building scalable, secure, and efficient applications on the Amazon Web Services (AWS) platform."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:site_name"
          content="Rootficus Information Technology"
        />
        <meta
          property="og:url"
          content="https://www.rootficus.com/aws-development"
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
          content="AWS Development Services | Rootficus Information Technology"
        />
        <meta
          name="twitter:description"
          content="Explore our AWS development services at Rootficus Information Technology. We provide expert solutions for building scalable, secure, and efficient applications on the Amazon Web Services (AWS) platform."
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
          content="AWS Development Services | Rootficus Information Technology"
        />
        <meta
          name="linkedin:description"
          content="Explore our AWS development services at Rootficus Information Technology. We provide expert solutions for building scalable, secure, and efficient applications on the Amazon Web Services (AWS) platform."
        />
        <meta
          name="linkedin:image"
          content="https://www.rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta
          name="keywords"
          content="AWS development services, AWS cloud solutions, scalable AWS applications, secure AWS development, Rootficus Information Technology"
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="canonical"
          href="https://www.rootficus.com/aws-development"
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

      <div className="aws-development">
        <section className="rf-development-banner">
          <div className="container">
            <div className="row align-items-center justify-content-end">
              <div className="col-xl-6">
                <div className="content">
                  <Breadcrumbs obj={breadcrumbs}></Breadcrumbs>

                  <h2>
                    <span> India's Foremost </span> AWS Solutions{' '}
                    <span> Provider </span>
                  </h2>
                  <p>
                    Embark on a journey of unparalleled cloud innovation with
                    our top-tier expertise in AWS solutions. Our meticulously
                    designed services ensure robust cloud infrastructure and
                    resilience, establishing a strong foundation for your
                    business's success.
                  </p>
                  <div className="banner-btn">
                    <a href="#form">
                      Consult AWS Developers{' '}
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
                  Deploy <span>AWS Developers</span> Team with Specific Skill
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
                        <NextImage src="/images/AWS-Services.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>AWS Services</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Amazon-DynamoDB.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Amazon DynamoDB</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/AWS-CLI.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>AWS CLI</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/CloudFormation.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>CloudFormation (IPS)</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/IAM.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>IAM (Identity and Access Management)</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Elastic-Beanstalk.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Elastic Beanstalk</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Amazon-API-Gateway.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Amazon API Gateway</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/AWS-Lambda.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>AWS Lambda</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Amazon-SNS.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Amazon SNS and SQS</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Serverless-Architecture.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Serverless Architecture</h3>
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
                  <NextImage src="/images/Image66.png" alt="" />
                </div>
              </div>
              <div className="col-xl-6">
                <div className="content">
                  <h2>
                    <span> Collaborate with Our Expert </span> AWS Architects{' '}
                    <span> for Advanced Security Solutions</span>{' '}
                  </h2>
                  <p>
                    Ready to fortify your cloud infrastructure and make a
                    substantial impact in the industry? Let's unite for success
                    – explore the world of exceptional AWS architecture,
                    ensuring fortified cloud capabilities and technological
                    excellence!
                  </p>
                  <div className="start-project-btn">
                    <a href="#form">
                      Start Your AWS Project Now{' '}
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
