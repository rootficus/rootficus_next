import { Header } from '@/layout/header';
import { Footer } from '@/layout/footer';

import Head from 'next/head';
import FormTestimonial from '@/component/form/form';
import Blogs from '@/component/blogs/blogs';
import OurTeam from '@/component/our-team/our-team';
import NextImage from '@/component/Image/NextImage';

export default function PrivacyPolicy({ ...props }) {
  return (
    <>
      <Head>
        <title>Privacy Policy - Rootficus Information Technology</title>
        <meta
          name="description"
          content="Read our privacy policy to understand how Rootficus Information Technology collects, uses, and protects your personal information."
        />

        <meta
          name="keywords"
          content="privacy policy, data protection, Rootficus Information Technology"
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta property="og:type" content="website" />
        <meta
          property="og:site_name"
          content="Rootficus Information Technology"
        />
        <meta property="og:url" content="https://rootficus.com/" />
        <meta property="og:image" content="./images/NEW-FAVICON-RF.png"></meta>
        <link rel="canonical" href="https://www.rootficus.com/privacy-policy" />
        <link
          rel="icon"
          href="./images/NEW-FAVICON-RF.png"
          type="image/x-icon"
        />
        <link
          rel="shortcut icon"
          href="./images/NEW-FAVICON-RF.png"
          type="image/x-icon"
        />
      </Head>
      <Header></Header>
      <div className="rf-privacy-policy">
        <section className="home-banner">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-xl-5 col-md-8">
                <div className="content">
                  <h2>
                    <span>Privacy Policy</span> of <br />
                    <span>RootFicus</span>
                  </h2>
                  <p>
                    RootFicus is firmly committed to keeping you safe. We does
                    not share any information with third parties unless you
                    grant permission.
                  </p>
                  <div className="banner-btns">
                    <div>
                      <a className="sec-btn btn-effect" href="">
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
                  <NextImage src="/images/arrow-small-right12.svg" alt="" />
                </div>
              </div>
              <div className="col-xl-6">
                <div className="image">
                  <NextImage src="/images/privacy-policy.png" alt="" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="tnc-content">
          <div className="container">
            <div className="content">
              <p>Last Updated:</p>
            </div>
            <div className="content">
              <p>
                Welcome to RootFicus Information Technology Private Limited
                ("RootFicus," "we," "us," or "our"). This Privacy Policy aims to
                provide transparency about how we collect, use, disclose, and
                safeguard your personal information when you use our website and
                services. Information We Collect
              </p>
            </div>
            <div className="content">
              <h2>Personal Information:</h2>
              <ol>
                <li>
                  <p>
                    <b>Contact Information:</b> We may collect your name, email
                    address, phone number, and other contact details.
                  </p>
                </li>
                <li>
                  <p>
                    <b>Business Information:</b> If applicable, we may collect
                    information about your company or business.
                  </p>
                </li>
              </ol>
            </div>
            <div className="content">
              <h2>Usage Information:</h2>
              <ol>
                <li>
                  <p>
                    <b>Log Data:</b> We collect information that your browser or
                    device sends whenever you visit our website. This may
                    include your IP address, browser type, device type, and the
                    pages you visit.
                  </p>
                </li>
                <li>
                  <p>
                    <b>Cookies: </b> We use cookies and similar tracking
                    technologies to enhance your experience on our website.
                  </p>
                </li>
              </ol>
            </div>
            <div className="content">
              <h2>How We Use Your Information</h2>
              <ol>
                <li>
                  <p>
                    <b>Provide Services:</b> We use your information to provide
                    the services you request, including app and web development.
                  </p>
                </li>
                <li>
                  <p>
                    <b>Communication:</b> We may use your contact information to
                    communicate with you about our services, updates, and
                    promotions.
                  </p>
                </li>
                <li>
                  <p>
                    <b>Analytics:</b> We use analytics tools to understand how
                    users interact with our website and improve its
                    functionality.
                  </p>
                </li>
              </ol>
            </div>
            <div className="content">
              <h2>Information Sharing</h2>
              <p>
                We do not sell, trade, or otherwise transfer your personal
                information to third parties without your consent, except as
                described in this Privacy Policy.
              </p>
              <ol>
                <li>
                  <p>
                    <b>Service Providers:</b> We may share your information with
                    third-party service providers who assist us in providing our
                    services.
                  </p>
                </li>
                <li>
                  <p>
                    <b>Legal Compliance:</b> We may disclose your information to
                    comply with applicable laws, regulations, or legal
                    processes.
                  </p>
                </li>
              </ol>
            </div>
            <div className="content">
              <h2>Security</h2>
              <p>
                We take reasonable measures to protect your personal information
                from unauthorized access, disclosure, alteration, and
                destruction.
              </p>
            </div>
            <div className="content">
              <h2>Your Rights</h2>
              <p>
                You have various rights, including the right to access, modify,
                or delete your personally identifiable information. For details
                on your privacy rights, please review our policy.
              </p>
            </div>
            <div className="content">
              <h2>Contact Us</h2>
              <p>
                If you have any questions about this Privacy Policy, please
                contact us at:
              </p>
              <p>RootFicus Information Technology Private Limited</p>
              <p>
                Jubilee Walk, Sector 70, Mohali, Floor 6, RootFicus, Mohali,
                Punjab
              </p>
              <p>
                Email:
                <a href="mailto:support@rootficus.com">
                  {' '}
                  support@rootficus.com
                </a>
              </p>
            </div>
            <div className="content">
              <h2>Policy Change Notification</h2>
              <p>
                This policy may change from time to time, so please check back
                periodically for updates or changes.
              </p>
            </div>
          </div>
          <div className="container bottom-gradient"></div>
        </section>

        <OurTeam />

        <Blogs />

        <FormTestimonial />
      </div>
      <Footer></Footer>
    </>
  );
}
