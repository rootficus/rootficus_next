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

export default function KotlinDevelopment({ ...props }) {
  const breadcrumbs: any = {
    parentFolder: 'Services',
    parentFolderLink: '/kotlin-development',
    title: 'Kotlin Development',
  };
  return (
    <>
      <Head>
        <title>
          Kotlin Development Services | Rootficus Information Technology
        </title>
        <meta
          name="description"
          content="Elevate your projects with our Kotlin development services at Rootficus Information Technology. Our expert Kotlin developers create efficient and scalable solutions tailored to your business needs."
        />

        <meta
          property="og:title"
          content="Kotlin Development Services | Rootficus Information Technology"
        />
        <meta
          property="og:alternate:title"
          content="Top Kotlin Development Company"
        />
        <meta
          property="og:alternate:title"
          content="Expert Kotlin Developers"
        />
        <meta property="og:alternate:title" content="Custom Kotlin Solutions" />
        <meta
          property="og:alternate:title"
          content="Scalable Kotlin App Development"
        />
        <meta
          property="og:description"
          content="Elevate your projects with our Kotlin development services at Rootficus Information Technology. Our expert Kotlin developers create efficient and scalable solutions tailored to your business needs."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:site_name"
          content="Rootficus Information Technology"
        />
        <meta
          property="og:url"
          content="https://www.rootficus.com/kotlin-development"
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
          content="Kotlin Development Services | Rootficus Information Technology"
        />
        <meta
          name="twitter:description"
          content="Elevate your projects with our Kotlin development services at Rootficus Information Technology. Our expert Kotlin developers create efficient and scalable solutions tailored to your business needs."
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
          content="Kotlin Development Services | Rootficus Information Technology"
        />
        <meta
          name="linkedin:description"
          content="Elevate your projects with our Kotlin development services at Rootficus Information Technology. Our expert Kotlin developers create efficient and scalable solutions tailored to your business needs."
        />
        <meta
          name="linkedin:image"
          content="https://www.rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta
          name="keywords"
          content="Kotlin development services, Kotlin app development, Kotlin solutions, Rootficus Information Technology"
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="canonical"
          href="https://www.rootficus.com/kotlin-development"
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

      <div className="kotlin-development">
        <section className="rf-development-banner">
          <div className="container">
            <div className="row align-items-center justify-content-end">
              <div className="col-xl-6">
                <div className="content">
                  <Breadcrumbs obj={breadcrumbs}></Breadcrumbs>

                  <h2>
                    <span>India's Leading Provider of Advanced </span> Kotlin{' '}
                    <span> Solutions </span>
                  </h2>
                  <p>
                    Embark on an extraordinary journey of unparalleled growth
                    and innovation for your brand with our meticulously designed
                    Kotlin solutions. Our services promise exceptional
                    operational experiences, paving the way for your business's
                    remarkable success.
                  </p>
                  <div className="banner-btn">
                    <a href="#form">
                      Consult Our Kotlin Development Team{' '}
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
                  Deploy <span>Kotlin Development</span> Team with Specific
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
                        <NextImage src="/images/Kotlin.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Kotlin Language Proficiency</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Android-SDK.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Android Development</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Android-Studio.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Android Studio</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Android-SDK.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Android SDK</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Gradle.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Gradle</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Coroutines.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Coroutines for Asynchronous Programming</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Jetpack-Compose.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Jetpack Compose</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/MVVM-Architecture.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>MVVM Architecture</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/RESTful-APIs.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>RESTful API Integration</h3>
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
                        <NextImage
                          src="/images/DependencyInjection.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Dependency Injection (Dagger, Hilt)</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Room-Persistence-Library.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Room Persistence Library</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Android-Jetpack.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>LiveData and Flow</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Retrofit.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Retrofit</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/XML.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>XML for Layout Design</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Material-Design-Principles.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Material Design Principles</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Unit-Testing.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Unit Testing (JUnit, Espresso)</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Firebase.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Firebase</h3>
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
                  <NextImage src="/images/Image60.png" alt="" />
                </div>
              </div>
              <div className="col-xl-6">
                <div className="content">
                  <h2>
                    <span> Empower Your </span> Growth{' '}
                    <span> with Our Expert</span> Kotlin Team
                  </h2>
                  <p>
                    At our development firm, we specialize in implementing
                    Kotlin practices that drive digital growth. From crafting
                    responsive web designs to engineering interactive user
                    interfaces, our focus remains on delivering seamless user
                    experiences that captivate and retain audiences.
                  </p>
                  <div className="start-project-btn">
                    <a href="#form">
                      Start Your Kotlin Project Now{' '}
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
