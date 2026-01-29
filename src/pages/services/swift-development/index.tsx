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

export default function SwiftDevelopment({ ...props }) {
  const breadcrumbs: any = {
    parentFolder: 'Services',
    parentFolderLink: '/swift-development',
    title: 'Swift Development',
  };
  return (
    <>
      <Head>
        <title>
          Swift Development Services | Rootficus Information Technology
        </title>
        <meta
          name="description"
          content="Explore our Swift development services at Rootficus Information Technology. Our skilled Swift developers deliver efficient and innovative solutions tailored to your iOS app development needs."
        />

        <meta
          property="og:title"
          content="Swift Development Services | Rootficus Information Technology"
        />
        <meta
          property="og:alternate:title"
          content="Top Swift Development Company"
        />
        <meta property="og:alternate:title" content="Expert Swift Developers" />
        <meta
          property="og:alternate:title"
          content="Custom Swift App Development"
        />
        <meta
          property="og:alternate:title"
          content="Innovative Swift Solutions"
        />
        <meta
          property="og:description"
          content="Explore our Swift development services at Rootficus Information Technology. Our skilled Swift developers deliver efficient and innovative solutions tailored to your iOS app development needs."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:site_name"
          content="Rootficus Information Technology"
        />
        <meta
          property="og:url"
          content="https://www.rootficus.com/swift-development"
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
          content="Swift Development Services | Rootficus Information Technology"
        />
        <meta
          name="twitter:description"
          content="Explore our Swift development services at Rootficus Information Technology. Our skilled Swift developers deliver efficient and innovative solutions tailored to your iOS app development needs."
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
          content="Swift Development Services | Rootficus Information Technology"
        />
        <meta
          name="linkedin:description"
          content="Explore our Swift development services at Rootficus Information Technology. Our skilled Swift developers deliver efficient and innovative solutions tailored to your iOS app development needs."
        />
        <meta
          name="linkedin:image"
          content="https://www.rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta
          name="keywords"
          content="Swift development services, iOS app development, Swift app development, Rootficus Information Technology"
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="canonical"
          href="https://www.rootficus.com/swift-development"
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

      <div className="swift-development">
        <section className="rf-development-banner">
          <div className="container">
            <div className="row align-items-center justify-content-end">
              <div className="col-xl-6">
                <div className="content">
                  <Breadcrumbs obj={breadcrumbs}></Breadcrumbs>

                  <h2>
                    <span> India's Premier </span> Swift Development{' '}
                    <span> Firm </span>
                  </h2>
                  <p>
                    Embark on a journey of unmatched innovation with our
                    high-caliber Swift development services. Our meticulously
                    crafted solutions guarantee flawless performance and
                    expandability, laying the groundwork for your business
                    triumph.
                  </p>
                  <div className="banner-btn">
                    <a href="#form">
                      Consult Our Swift Development Team{' '}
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
                  Deploy <span>Swift Development</span> Team with Specific Skill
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
                        <NextImage src="/images/Xcode.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Xcode</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/iOS-SDK.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>iOS SDK</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/UIKit.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>UIKit</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/SwiftUI.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>SwiftUI</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Core-Data.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Core Data</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Cocoa-Touch.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Cocoa Touch</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Auto-Layout.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Auto Layout</h3>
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
                        <NextImage src="/images/swift-2.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>MVVM and MVC Architectures</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Unit-and-UI-Testing.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Unit and UI Testing (XCTest)</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Core-Animation.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Core Animation</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Push-Notifications.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Push Notifications</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/ARKit.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>ARKit (for augmented reality)</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/SiriKit.jpg" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>SiriKit</h3>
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
                  <NextImage src="/images/Image63.png" alt="" />
                </div>
              </div>
              <div className="col-xl-6">
                <div className="content">
                  <h2>
                    <span> Collaborate with Our Expert </span> Swift Developers{' '}
                    <span> for Cutting-Edge Solutions</span>{' '}
                  </h2>
                  <p>
                    Ready to take your solutions to new heights and make a mark
                    in the market? Let's team up for success – explore the world
                    of exceptional Swift development, ensuring superior user
                    experiences and digital excellence!
                  </p>
                  <div className="start-project-btn">
                    <a href="#form">
                      Start Your Swift Project Now{' '}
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
