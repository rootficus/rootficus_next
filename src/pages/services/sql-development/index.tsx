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

export default function SQLDevelopment({ ...props }) {
  const breadcrumbs: any = {
    parentFolder: 'Services',
    parentFolderLink: '/sql-development',
    title: 'SQL Development',
  };
  return (
    <>
      <Head>
        <title>
          SQL Development Services | Rootficus Information Technology
        </title>
        <meta
          name="description"
          content="Unlock the power of databases with our SQL development services at Rootficus Information Technology. Our expert SQL developers provide robust and scalable database solutions tailored to your business needs."
        />

        <meta
          property="og:title"
          content="SQL Development Services | Rootficus Information Technology"
        />
        <meta
          property="og:alternate:title"
          content="Top SQL Development Company"
        />
        <meta property="og:alternate:title" content="Expert SQL Developers" />
        <meta
          property="og:alternate:title"
          content="Custom SQL Database Solutions"
        />
        <meta
          property="og:alternate:title"
          content="Scalable SQL Development"
        />
        <meta
          property="og:description"
          content="Unlock the power of databases with our SQL development services at Rootficus Information Technology. Our expert SQL developers provide robust and scalable database solutions tailored to your business needs."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:site_name"
          content="Rootficus Information Technology"
        />
        <meta
          property="og:url"
          content="https://www.rootficus.com/sql-development"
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
          content="SQL Development Services | Rootficus Information Technology"
        />
        <meta
          name="twitter:description"
          content="Unlock the power of databases with our SQL development services at Rootficus Information Technology. Our expert SQL developers provide robust and scalable database solutions tailored to your business needs."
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
          content="SQL Development Services | Rootficus Information Technology"
        />
        <meta
          name="linkedin:description"
          content="Unlock the power of databases with our SQL development services at Rootficus Information Technology. Our expert SQL developers provide robust and scalable database solutions tailored to your business needs."
        />
        <meta
          name="linkedin:image"
          content="https://www.rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta
          name="keywords"
          content="SQL development services, SQL database solutions, expert SQL developers, Rootficus Information Technology"
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="canonical"
          href="https://www.rootficus.com/sql-development"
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

      <div className="sql-development">
        <section className="rf-development-banner">
          <div className="container">
            <div className="row align-items-center justify-content-end">
              <div className="col-xl-6">
                <div className="content">
                  <Breadcrumbs obj={breadcrumbs}></Breadcrumbs>

                  <h2>
                    <span> India's Foremost </span> SQL Development{' '}
                    <span> Company </span>
                  </h2>
                  <p>
                    Embark on a journey of unparalleled data management
                    innovation with our high-quality SQL development services.
                    Our intricately designed solutions assure seamless
                    performance and scalability, laying a strong foundation for
                    your business success.
                  </p>
                  <div className="banner-btn">
                    <a href="#form">
                      Consult Our SQL Development Team{' '}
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
                  Deploy <span>SQL Development</span> Team with Specific Skill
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
                        <NextImage src="/images/SQL-Proficiency.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>SQL Proficiency</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Database-Design.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Database Design</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/SQL-Server.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>SQL Server/MySQL/PostgreSQL</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Stored-Procedures.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Stored Procedures</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Query-Optimization.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Query Optimization</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Data-Warehousing.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Data Warehousing</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/ETL-Processes.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>ETL Processes</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Reporting-Tools.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Reporting Tools</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Database-Security.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Database Security</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Indexing-and-Partitioning.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Indexing and Partitioning</h3>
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
                  <NextImage src="/images/Image64.png" alt="" />
                </div>
              </div>
              <div className="col-xl-6">
                <div className="content">
                  <h2>
                    <span> Collaborate with Our Expert </span> SQL Developers{' '}
                    <span> for Advanced Database Solutions</span>{' '}
                  </h2>
                  <p>
                    Ready to elevate your data solutions and create a
                    significant impact in the market? Let's partner together for
                    success – delve into the realm of exceptional SQL
                    development, ensuring robust data management and
                    technological excellence!
                  </p>
                  <div className="start-project-btn">
                    <a href="#form">
                      Start Your SQL Project Now{' '}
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
