import { Header } from '@/layout/header';
import { Footer } from '@/layout/footer';

import Head from 'next/head';
import FormTestimonial from '@/component/form/form';
import Blogs from '@/component/blogs/blogs';
import OurTeam from '@/component/our-team/our-team';
import NextImage from '@/component/Image/NextImage';

export default function TermsAndConditions({ ...props }) {
  return (
    <>
      <Head>
        <title>Terms & Conditions - Rootficus Information Technology</title>
        <meta
          name="description"
          content="Read and understand the terms and conditions that govern the use of Rootficus Information Technology's website and services."
        />
        <link
          rel="canonical"
          href="https://www.rootficus.com/term-and-conditions"
        />
        <meta
          name="keywords"
          content="terms and conditions, website terms, Rootficus Information Technology"
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta property="og:type" content="website" />
        <meta
          property="og:site_name"
          content="Rootficus Information Technologies"
        />
        <meta property="og:url" content="https://rootficus.com/" />
        <meta property="og:image" content="./images/NEW-FAVICON-RF.png"></meta>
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
                    <span>Terms & Conditions</span> of <br />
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
                  <NextImage src="/images/term-and-conditions.png" alt="" />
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
                ("RootFicus," "we," "us," or "our"). These Terms and Conditions
                govern your use of our website and services. By accessing or
                using our website or services, you agree to comply with and be
                bound by these Terms and Conditions.
              </p>
            </div>
            <div className="content">
              <h2>1. Use of Services</h2>
              <p>
                1.1 <b>Scope:</b> These Terms and Conditions apply to all users
                of our website and services.
              </p>
              <p>
                1.2 <b>User Responsibilities:</b> You agree to use our services
                in compliance with applicable laws and regulations. You are
                responsible for maintaining the confidentiality of your account
                information.
              </p>
            </div>
            <div className="content">
              <h2>2. Intellectual Property</h2>
              <p>
                2.1 <b>Ownership:</b> All content on our website, including but
                not limited to text, graphics, logos, and images, is the
                property of RootFicus and is protected by intellectual property
                laws.
              </p>
              <p>
                2.2 <b>License:</b> You are granted a limited, non-exclusive,
                non-transferable license to access and use our website and
                services for personal or business purposes.
              </p>
            </div>
            <div className="content">
              <h2>3. Privacy</h2>
              <p>
                3.1 <b>Data Collection:</b> Our data collection and usage
                practices are outlined in our Privacy Policy. By using our
                services, you consent to the collection and use of your data as
                described in the Privacy Policy.
              </p>
            </div>
            <div className="content">
              <h2>4. User Conduct</h2>
              <p>
                4.1 <b>Prohibited Actions:</b> You agree not to engage in any
                conduct that may violate these Terms and Conditions, including
                but not limited to:
              </p>
              <ul>
                <li>
                  <p>Violating any applicable laws or regulations.</p>
                </li>
                <li>
                  <p>
                    Interfering with the proper functioning of our website and
                    services.
                  </p>
                </li>
                <li>
                  <p>Engaging in unauthorized access to our systems.</p>
                </li>
              </ul>
            </div>
            <div className="content">
              <h2>5. Limitation of Liability</h2>
              <p>
                5.1 <b>Disclaimer:</b> Our website and services are provided "as
                is" without any warranties, expressed or implied. We disclaim
                all liability for any damages, direct or indirect, arising out
                of your use of our services.
              </p>
              <p>
                5.2 <b>Indemnification:</b> You agree to indemnify and hold
                RootFicus harmless from any claims, damages, or losses arising
                from your use of our website and services.
              </p>
            </div>
            <div className="content">
              <h2>6. Termination</h2>
              <p>
                6.1 <b>Termination:</b> We reserve the right to terminate or
                suspend your access to our website and services at our
                discretion, without notice and for any reason.
              </p>
            </div>
            <div className="content">
              <h2>7. Governing Law</h2>
              <p>
                7.1 <b>Jurisdiction:</b> These Terms and Conditions are governed
                by the laws of the Republic of India. Any disputes arising from
                these terms will be subject to the exclusive jurisdiction of the
                courts in Mohali, Punjab.
              </p>
            </div>
            <div className="content">
              <h2>8. Changes to Terms and Conditions</h2>
              <p>
                8.1 <b>Modification:</b> We reserve the right to modify these
                Terms and Conditions at any time. The date of the latest
                revision will be indicated at the top of the page.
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
                Email:{' '}
                <a href="mailto:support@rootficus.com">support@rootficus.com</a>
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
