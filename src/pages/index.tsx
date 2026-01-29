import { Header } from "@/layout/header";
import { Footer } from "@/layout/footer";

import Head from "next/head";
import SliderOurSuccess from "@/component/slideroursuccess/SliderOurSucces";
import TechnologiesTab from "@/component/technologiestab/TechnologiesTab";
import FormTestimonial from "@/component/form/form";
import Blogs from "@/component/blogs/blogs";
import OurTeam from "@/component/our-team/our-team";
import FrequentlyAsk from "@/component/frequently-ask/frequently-ask";
import NextImage from "@/component/Image/NextImage";

const jsonLdData = {
  "@context": "http://schema.org",
  "@type": "Organization",
  name: "Rootficus Information Technology",
  description: "Provider of IT solutions for businesses",
  url: "https://www.rootficus.com",
  logo: "https://www.rootficus.com/images/NEW-RF-WHITE.png",
  contactPoint: {
    "@type": "ContactPoint",
    email: "rootficus@gmail.com",
    telephone: "+91 9992593105",
    contactType: "Clients Support",
  },
};

export default function Home({ ...props }) {
  return (
    <>
      <Head>
        <title>
          Rootficus Information Technology | IT Solutions for Businesses
        </title>
        <meta
          name="description"
          content="Rootficus | Elevating Businesses with Innovative IT Solutions. Discover cutting-edge IT services for your business at Rootficus Information Technology."
        />
        <meta
          name="keywords"
          content="it companies in mohali, it company in mohali, Web development company, Web development services, web development services in india, Best Website Development company in India, Best Website Development company in Punjab, Best Website Development company in Mohali, Best Website Development company in Sahibzada Ajit Singh Nagar, Root Ficus, Rootficus, Rootficus IT Company, Root Ficus It Company"
        />
        <meta property="og:title" content="Rootficus Information Technology" />
        <meta
          property="og:alternate:title"
          content="Root Ficus Information Technology"
        />
        <meta property="og:alternate:title" content="Root Ficus IT Company" />
        <meta property="og:alternate:title" content="Root Ficus" />
        <meta
          property="og:alternate:title"
          content="Best IT Solutions Company"
        />
        <meta
          property="og:alternate:title"
          content="Best IT Solutions Company in India"
        />
        <meta
          property="og:alternate:title"
          content="Best IT Solutions Company in Punjab"
        />
        <meta
          property="og:alternate:title"
          content="Best IT Solutions Company in Mohali"
        />
        <meta
          property="og:alternate:title"
          content="Best It Solutions Company in Sahibzada Ajit Singh Nagar"
        />
        <meta
          property="og:description"
          content="Discover innovative IT solutions with Rootficus, where technology meets creativity. We specialize in providing cutting-edge IT services to elevate your business. Unleash the potential of your digital journey with Rootficus - Your Partner in Progress."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:site_name"
          content="Rootficus Information Technology"
        />
        <meta
          property="og:alternate:site_name"
          content="Root Ficus Information Technology"
        />
        <meta
          property="og:alternate:site_name"
          content="Root Ficus IT Company"
        />
        <meta property="og:alternate:site_name" content="Root Ficus" />
        <meta property="og:url" content="https://rootficus.com/" />
        <meta
          property="og:image"
          content="https://rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@rootficusIT" />
        <meta name="twitter:creator" content="@rootficus" />
        <meta
          name="twitter:title"
          content="Rootficus Information Technology - IT Solutions for Businesses"
        />
        <meta
          name="twitter:description"
          content="Discover innovative IT solutions with Rootficus, where technology meets creativity. We specialize in providing cutting-edge IT services to elevate your business. Unleash the potential of your digital journey with Rootficus - Your Partner in Progress."
        />
        <meta
          name="twitter:image"
          content="https://rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta name="instagram:card" content="summary_large_image" />
        <meta name="instagram:site" content="@rootficus" />
        <meta name="instagram:creator" content="@rootficus" />
        <meta
          name="instagram:title"
          content="Rootficus Information Technology - IT Solutions for Businesses"
        />
        <meta
          name="instagram:description"
          content="Discover innovative IT solutions with Rootficus, where technology meets creativity. We specialize in providing cutting-edge IT services to elevate your business. Unleash the potential of your digital journey with Rootficus - Your Partner in Progress."
        />
        <meta
          name="instagram:image"
          content="https://rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta name="linkedin:card" content="summary_large_image" />
        <meta name="linkedin:site" content="@rootficus" />
        <meta name="linkedin:creator" content="@rootficus" />
        <meta
          name="linkedin:title"
          content="IT Services and IT Consulting Mohali, Punjab"
        />
        <meta
          name="linkedin:description"
          content="Discover innovative IT solutions with Rootficus, where technology meets creativity. We specialize in providing cutting-edge IT services to elevate your business. Unleash the potential of your digital journey with Rootficus - Your Partner in Progress."
        />
        <meta
          name="linkedin:image"
          content="https://rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta
          name="keywords"
          content="IT services, software development, Root Ficus, Rootficus, Root Ficus IT Company, web design, technology consulting, digital solutions, iOS App Development, Android App Development, React Native App Development, Web Development, WordPress Web Development, Flutter Development, Custom Software Development, Augmented Reality, Front End Development, Cloud Computing, Angular Development, Python Development, Swift Development, Azure Development"
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href="https://www.rootficus.com" />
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
        />
      </Head>
      <Header></Header>
      <section className="home-banner">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-xl-5 col-md-8">
              <div className="content">
                <h1>
                  <span>Let's Create</span> Your Dream <br /> Mobile App{" "}
                  <span>Together</span>
                </h1>
                <p>
                  We empower your innovative ideas by combining strategy,
                  creative genius, and cutting-edge technology, working together
                  to create success stories.
                </p>
                <div className="banner-btns">
                  <div>
                    <a className="sec-btn btn-effect" href="/portfolio">
                      View Portfolio
                    </a>
                  </div>
                  <div>
                    <a className="main-btn btn-effect" href="#form">
                      Schedule A Free Call
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-1 col-md-4">
              <div className="arrow">
                <NextImage
                  src="/images/arrow-small-right12.svg"
                  alt="Rootficus"
                />
              </div>
            </div>
            <div className="col-xl-6">
              <div className="image">
                <div className="row">
                  <div className="col-xl-4 col-md-6">
                    <div className="row">
                      <div className="col-12">
                        <NextImage
                          className="image-one"
                          src="/images/Hand-Blk-demo 1.png"
                          alt="Professional IT Solutions for Businesses"
                        />
                      </div>
                      <div className="col-12">
                        <NextImage
                          className="image-two"
                          src="/images/image-2.jpg"
                          alt="Person using a mobile app"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="row">
                      <div className="col-12">
                        <NextImage
                          className="image-three"
                          src="/images/image-3.png"
                          alt="Best Website Development Company in Mohali"
                        />
                      </div>
                      <div className="col-12">
                        <NextImage
                          className="image-four"
                          src="/images/image-4.jpg"
                          alt="Mobile app development"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="col-xl-4">
                    <div className="row">
                      <div className="col-xl-12 col-md-6">
                        <NextImage
                          className="image-five"
                          src="/images/image-5.jpg"
                          alt="Coding and programming for software development"
                        />
                      </div>
                      <div className="col-xl-12 col-md-6">
                        <NextImage
                          className="image-six"
                          src="/images/image-6.jpg"
                          alt="Rootficus IT Company"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="get-to-know">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <div className="content">
                <h2>
                  Get to know <span>RootFicus</span>
                </h2>
                <div className="arrow-icon">
                  <NextImage
                    src="/images/Component-arrow.png"
                    alt="Rootficus"
                  />
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="content">
                <h3>At RootFicus, We Transform Ideas into Digital Realities</h3>
                <p>
                  RootFicus is your premier IT partner, specializing in
                  cutting-edge custom app and web development solutions. With a
                  relentless commitment to innovation and excellence, we
                  transform your unique ideas into digital realities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="choose-us">
        <section className="choos-us-head">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-xl-6">
                <div className="content">
                  <h2>
                    Why to Choose <b>RootFicus?</b>
                  </h2>
                </div>
              </div>
              <div className="col-xl-6">
                <div className="content">
                  <p>
                    With more than 763 Mobile app realises, our development
                    teams has help organizations to build new technical
                    capabilities, modernize products and services, optimize
                    internal processes, increase business agility, and improve
                    customer experiences
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="choose-us-content">
          <div className="container">
            <div className="row">
              <div className="col-xl-4 col-md-6">
                <div className="item">
                  <div className="icon">
                    <NextImage
                      src="/images/ic_plat_android 1.svg"
                      alt="Tailored Solutions"
                    />
                  </div>
                  <h2>Tailored Solutions</h2>
                  <p>
                    We understand that one size does not fit all. RootFicus
                    crafts bespoke applications and websites that precisely
                    align with your specific needs and objectives.
                  </p>
                </div>
              </div>
              <div className="col-xl-4 col-md-6">
                <div className="item">
                  <div className="icon">
                    <NextImage
                      src="/images/ic_plat_ios 1.svg"
                      alt="Innovation"
                    />
                  </div>
                  <h2>Innovation at Its Core</h2>
                  <p>
                    We thrive on challenges and innovation. RootFicus stays at
                    the forefront of industry trends and emerging technologies
                    to deliver solutions that are visionary.
                  </p>
                </div>
              </div>
              <div className="col-xl-4 col-md-6">
                <div className="item">
                  <div className="icon">
                    <NextImage
                      src="/images/ic_plat_ios 2.svg"
                      alt="Cross-Platform"
                    />
                  </div>
                  <h2>Cross-Platform Expertise</h2>
                  <p>
                    Whether it's iOS, Android, or web, RootFicus has mastered
                    the art of creating seamless, cross-platform experiences.
                    Your users will love the consistency.
                  </p>
                </div>
              </div>
              <div className="col-xl-4 col-md-6">
                <div className="item">
                  <div className="icon">
                    <NextImage
                      src="/images/ic_plat_back 1.svg"
                      alt="Scalability and Performance"
                    />
                  </div>
                  <h2>Scalability and Performance</h2>
                  <p>
                    Our solutions are built for the long haul. We ensure
                    scalability and optimize performance to accommodate your
                    growth and evolving demands
                  </p>
                </div>
              </div>
              <div className="col-xl-4 col-md-6">
                <div className="item">
                  <div className="icon">
                    <NextImage
                      src="/images/ic_plat_back 2.svg"
                      alt="Security"
                    />
                  </div>
                  <h2>Security First</h2>
                  <p>
                    Security is non-negotiable. RootFicus integrates robust
                    security measures into every project, safeguarding your data
                    and user trust.
                  </p>
                </div>
              </div>
              <div className="col-xl-4 col-md-6">
                <div className="item">
                  <div className="icon">
                    <NextImage
                      src="/images/ic_plat_back-flutter.svg"
                      alt="Flutter"
                    />
                  </div>
                  <h2>Experienced Team</h2>
                  <p>
                    Our team of seasoned developers, designers, and strategists
                    work collaboratively to bring your vision to life. We're
                    here to guide you from concept to deployment.
                  </p>
                </div>
              </div>
              <div className="col-xl-4 col-md-6">
                <div className="item">
                  <div className="icon">
                    <NextImage
                      src="/images/Mask group (2).png"
                      alt="Client-Centric"
                    />
                  </div>
                  <h2>Client-Centric Approach</h2>
                  <p>
                    Your success is our success. RootFicus believes in
                    transparent communication, on-time delivery, and exceptional
                    support, fostering strong, long-lasting partnerships.
                  </p>
                </div>
              </div>
              <div className="col-xl-4 col-md-6">
                <div className="item">
                  <div className="icon">
                    <NextImage
                      src="/images/ic_plat_cross-plat 1.svg"
                      alt="Mobile App Maintance"
                    />
                  </div>
                  <h2>Mobile App Maintance</h2>
                  <p>
                    We offer bespoke application development services that
                    adequately address specific business operations and users’
                    needs.{" "}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </section>

      <section className="discover">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-xxl-2 col-md-2">
              <div className="image-wrapper-left">
                <NextImage src="/images/Group 1261154668.png" alt="Rootficus" />
              </div>
            </div>
            <div className="col-xxl-8 col-md-8">
              <div className="content">
                <h2>Discover the RootFicus difference</h2>
                <p>
                  where innovation meets precision in custom app and web
                  development. Elevate your digital presence with us today. Your
                  vision, our expertise, boundless possibilities.
                </p>
                <div className="connect">
                  <a className="sec-btn btn-effect" href="#form">
                    Connect with an Expert{" "}
                    <NextImage
                      src="/images/right-angle-arrow.png"
                      alt="Rootficus IT Company"
                    />
                  </a>
                </div>
              </div>
            </div>
            <div className="col-xxl-2 col-md-2">
              <div className="image-wrapper-right">
                <NextImage
                  src="/images/Group 1261154667.png"
                  alt="Rootficus Information Technology"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="development-service">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-xl-4 ">
              <div className="content">
                <h2>
                  Our Software <b>Development</b> <span>Services</span>
                </h2>
              </div>
            </div>
            <div className="col-xl-2 ">
              <div className="arrow-icon">
                <NextImage
                  src="/images/Component-arrow-right.png"
                  alt="Rootficus"
                />
              </div>
            </div>
            <div className="col-xl-6 ">
              <div className="content">
                <h3>
                  Our services are designed to bring your digital concepts to
                  life while ensuring the highest quality, security, and
                  performance. We collaborate closely with our clients at every
                  stage of the process to ensure your vision is realized.
                </h3>
                <p>
                  Whether you need app development, web solutions, expert
                  consultation, staff augmentation, fintech expertise, custom
                  vision solutions, or SEO services, RootFicus is your partner
                  in achieving digital success.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="services">
          <div className="container">
            <div className="row">
              <div className="col-xl-4 col-md-6">
                <div className="service">
                  <div className="icon">
                    <NextImage
                      src="./images/IMAGE.svg"
                      alt="Best Custom App Development Company"
                    />
                  </div>
                  <h2>Custom App Development</h2>
                  <p>
                    Crafted to your specifications, our custom app development
                    services cover iOS, Android, and cross-platform
                    solutions.{" "}
                  </p>
                </div>
              </div>
              <div className="col-xl-4 col-md-6">
                <div className="service active">
                  <div className="icon">
                    <NextImage
                      src="/images/webdevelopment-icon.svg"
                      alt="Best Web Development Company"
                    />
                  </div>
                  <h2>Web Development</h2>
                  <p>
                    RootFicus specializes in web development, delivering dynamic
                    and responsive websites that engage users and drive results
                  </p>
                </div>
              </div>
              <div className="col-xl-4 col-md-6">
                <div className="service">
                  <div className="icon">
                    <NextImage
                      src="/images/ux-design.svg"
                      alt="Best UI/UX Design Company"
                    />
                  </div>
                  <h2>UI/UX Design</h2>
                  <p>
                    We believe that design is at the heart of user satisfaction.
                    Our UI/UX design services ensure that your digital products
                    are not only functional but also visually captivating.
                  </p>
                </div>
              </div>
              <div className="col-xl-4 col-md-6">
                <div className="service">
                  <div className="icon">
                    <NextImage
                      src="/images/software-development.svg"
                      alt="Best Software Development Company"
                    />
                  </div>
                  <h2>Software Development</h2>
                  <p>
                    Our software development expertise covers a wide range of
                    applications, from business software to automation tools.
                  </p>
                </div>
              </div>
              <div className="col-xl-4 col-md-6">
                <div className="service">
                  <div className="icon">
                    <NextImage
                      src="/images/e-commerce.svg"
                      alt="Best E-commerce Solutions Company"
                    />
                  </div>
                  <h2>E-commerce Solutions</h2>
                  <p>
                    We design and develop online stores that are secure,
                    user-friendly, and optimized for increased sales and
                    customer satisfaction.
                  </p>
                </div>
              </div>
              <div className="col-xl-4 col-md-6">
                <div className="service">
                  <div className="icon">
                    <NextImage
                      src="/images/mobile-app.svg"
                      alt="Best Mobile App Consultation Company"
                    />
                  </div>
                  <h2>Mobile App Consultation</h2>
                  <p>
                    We help you shape your app idea, outline a roadmap, and make
                    informed decisions for a successful app project.
                  </p>
                </div>
              </div>
              <div className="col-xl-4 col-md-6">
                <div className="service">
                  <div className="icon">
                    <NextImage
                      src="/images/staff.svg"
                      alt="Best Staff Augmentation Company"
                    />
                  </div>
                  <h2>Staff Augmentation</h2>
                  <p>
                    We offer staff augmentation services to extend your team's
                    capabilities, providing skilled professionals to meet your
                    project needs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <SliderOurSuccess />

      <section className="technologies">
        <div className="container">
          <TechnologiesTab />
        </div>
      </section>

      <section className="partner">
        <div className="container-fluid">
          <div className="inner-container">
            <div className="row align-items-center">
              <div className="col-md-6">
                <div className="content">
                  <p>
                    Partner with <span>Experts</span> to Build Next-gen
                    Applications.
                  </p>
                </div>
              </div>
              <div className="col-md-6">
                <div className="content">
                  <div className="start-btn">
                    <a href="#form">Start a Project Now</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FrequentlyAsk />

      <OurTeam />

      <Blogs />

      <FormTestimonial />

      <Footer></Footer>
    </>
  );
}
