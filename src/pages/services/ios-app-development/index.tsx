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

export default function iosAppDevelopment({ ...props }) {
  const breadcrumbs: any = {
    parentFolder: 'Services',
    parentFolderLink: '/ios-app-development',
    title: 'iOS App Development',
  };
  return (
    <>
      <Head>
        <title>
          iOS App Development Services | Rootficus Information Technology
        </title>
        <meta
          name="description"
          content="Rootficus specializes in iOS app development, creating high-quality, user-friendly, and innovative mobile applications. Partner with us for top-notch iOS app solutions."
        />

        <meta
          property="og:title"
          content="iOS App Development Services | Rootficus Information Technology"
        />
        <meta
          property="og:alternate:title"
          content="Top iOS App Development Company"
        />
        <meta
          property="og:alternate:title"
          content="Innovative iOS App Solutions"
        />
        <meta
          property="og:alternate:title"
          content="Expert iOS App Developers"
        />
        <meta
          property="og:alternate:title"
          content="Best iOS App Development Firm"
        />
        <meta
          property="og:description"
          content="Rootficus specializes in iOS app development, creating high-quality, user-friendly, and innovative mobile applications. Partner with us for top-notch iOS app solutions."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:site_name"
          content="Rootficus Information Technology"
        />
        <meta
          property="og:url"
          content="https://www.rootficus.com/ios-app-development"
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
          content="iOS App Development Services | Rootficus Information Technology"
        />
        <meta
          name="twitter:description"
          content="Rootficus specializes in iOS app development, creating high-quality, user-friendly, and innovative mobile applications. Partner with us for top-notch iOS app solutions."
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
          content="iOS App Development Services | Rootficus Information Technology"
        />
        <meta
          name="linkedin:description"
          content="Rootficus specializes in iOS app development, creating high-quality, user-friendly, and innovative mobile applications. Partner with us for top-notch iOS app solutions."
        />
        <meta
          name="linkedin:image"
          content="https://www.rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta
          name="keywords"
          content="iOS app development, mobile app development, iOS app solutions, Rootficus Information Technology"
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="canonical"
          href="https://www.rootficus.com/ios-app-development"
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

      <div className="ios-app-development">
        <section className="rf-development-banner">
          <div className="container">
            <div className="row align-items-center justify-content-end">
              <div className="col-xl-6">
                <div className="content">
                  <Breadcrumbs obj={breadcrumbs}></Breadcrumbs>
                  <h2>
                    India’s <span>Leading</span> iOS App Development{' '}
                    <span>Firm</span>
                  </h2>
                  <p>
                    Our company specializing in iOS app development crafts
                    high-quality, user-friendly applications using cutting-edge
                    technologies, effectively enabling the digital
                    transformation of enterprises.
                  </p>
                  <div className="banner-btn">
                    <a href="#form">
                      Consult Our iOS Team{' '}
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
                  Deploy iOS Team with <span>Specific Skill Set</span>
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
                        <NextImage src="/images/swift-2.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Swift</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Objective-C.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Objective-C</h3>
                      </div>
                    </div>
                  </div>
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
                          src="/images/Grand-Central-Dispatch.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Grand Central Dispatch</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/RESTful-APIs.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>RESTful APIs</h3>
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
                        <NextImage src="/images/CocoaPods.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>CocoaPods</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Core-Graphics.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Core Graphics</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/ARKit.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>ARKit</h3>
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
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/MapKit.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>MapKit</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/SceneKit.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>SceneKit</h3>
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
                  <NextImage src="/images/image 61173.png" alt="" />
                  <div className="service-type">
                    <NextImage src="images/apple.png" alt="" />
                  </div>
                  <div className="about-service">
                    <h3>Grow Your Own Business!</h3>
                    <p>There are many the best features</p>
                    <div className="grow-rate">
                      <div className="">
                        <h4>328</h4>
                        <p>Excellent</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-xl-6">
                <div className="content">
                  <h2>
                    <span>Partner with Our</span> Expert iOS Developers{' '}
                    <span>to Create Innovative Applications</span>.
                  </h2>
                  <p>
                    Unleash the potential of your iOS project through our expert
                    guidance! Are you prepared to elevate your solution and
                    secure a competitive advantage? Let's collaborate for
                    success – what's your next step?
                  </p>
                  <div className="start-project-btn">
                    <a href="#form">
                      Start Your iOS Project Now{' '}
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
