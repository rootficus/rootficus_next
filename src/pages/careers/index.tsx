import { Header } from '@/layout/header';
import { Footer } from '@/layout/footer';

import Head from 'next/head';
import FrequentlyAsk from '@/component/frequently-ask/frequently-ask';
import OurTeam from '@/component/our-team/our-team';
import Blogs from '@/component/blogs/blogs';
import FormTestimonial from '@/component/form/form';
import LocationSvg from '@/component/svg/location';
import PositionSvg from '@/component/svg/position';
import BriefcaseSvg from '@/component/svg/briefcase';
import NextImage from '@/component/Image/NextImage';

export default function Careers({ ...props }) {
  return (
    <>
      <Head>
        <title>Careers at Rootficus Information Technology</title>
        <meta
          name="description"
          content="Explore exciting career opportunities at Rootficus Information Technology. Join our team and contribute to innovative IT solutions that elevate businesses."
        />

        <meta
          property="og:title"
          content="Careers at Rootficus Information Technology"
        />
        <meta
          property="og:description"
          content="Explore exciting career opportunities at Rootficus Information Technology. Join our team and contribute to innovative IT solutions that elevate businesses."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:site_name"
          content="Rootficus Information Technology"
        />
        <meta property="og:url" content="https://rootficus.com/careers" />
        <meta
          property="og:image"
          content="https://rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@rootficusIT" />
        <meta name="twitter:creator" content="@rootficus" />
        <meta
          name="twitter:title"
          content="Careers at Rootficus Information Technology"
        />
        <meta
          name="twitter:description"
          content="Explore exciting career opportunities at Rootficus Information Technology. Join our team and contribute to innovative IT solutions that elevate businesses."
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
          content="Careers at Rootficus Information Technology"
        />
        <meta
          name="instagram:description"
          content="Explore exciting career opportunities at Rootficus Information Technology. Join our team and contribute to innovative IT solutions that elevate businesses."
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
          content="Careers at Rootficus Information Technology"
        />
        <meta
          name="linkedin:description"
          content="Explore exciting career opportunities at Rootficus Information Technology. Join our team and contribute to innovative IT solutions that elevate businesses."
        />
        <meta
          name="linkedin:image"
          content="https://rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta
          name="keywords"
          content="careers, job opportunities, IT careers, Rootficus Information Technology"
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href="https://rootficus.com/careers" />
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

      <div className="our-team-page">
        <Header></Header>

        <section className="careers">
          <div className="container">
            <div className="content-wrapper">
              <p className="career-title">Careers</p>
              <h2>Join India's Premier Rapidly Expanding Team!</h2>
              <p>
                Embark on an Exciting Journey with India's #1 Growth Company,
                Where Your Career Thrives Alongside Our Success Story!
              </p>
              <div className="btn-banner">
                <a className="main-btn btn-effect-two" href="#form">
                  <span>View All Open Positions</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="jobs">
          <div className="container">
            <div className="search-jobs">
              <form className="search-here">
                <div className="field">
                  <LocationSvg /> <input type="text" placeholder="Location" />
                </div>
                <div className="field">
                  <PositionSvg /> <input type="text" placeholder="Position" />
                </div>
                <div className="field">
                  <BriefcaseSvg />{' '}
                  <input type="text" placeholder="Department" />
                </div>
                <div className="field search">
                  <input type="search" placeholder="Enter Job Title" />
                </div>
                <div className="search-btn">
                  <button className="btn-effect-two">
                    <span>Search</span>
                  </button>
                </div>
              </form>
            </div>
            <div className="latest-jobs">
              <h2>Latest jobs</h2>
              <div className="job">
                <div className="job-wrapper">
                  <div className="job-post-icon">
                    <NextImage src="/images/image93.png" alt="" />
                  </div>
                  <div className="job-title">
                    <h3>Backend software engineer</h3>
                  </div>
                  <div className="job-detail">
                    <div className="job-card">
                      <LocationSvg />
                      <h4>Remote</h4>
                    </div>
                    <div className="job-card">
                      <PositionSvg />
                      <h4>Exp: 1-2 Years</h4>
                    </div>
                    <div className="job-card">
                      <BriefcaseSvg />
                      <h4>Development</h4>
                    </div>
                  </div>
                </div>
                <div className="view-job-post">
                  <i className="fa fa-arrow-right" aria-hidden="true"></i>
                </div>
              </div>

              <div className="job">
                <div className="job-wrapper">
                  <div className="job-post-icon">
                    <NextImage src="/images/image94.png" alt="" />
                  </div>
                  <div className="job-title">
                    <h3>Frontend developer</h3>
                  </div>
                  <div className="job-detail">
                    <div className="job-card">
                      <LocationSvg />
                      <h4>Remote</h4>
                    </div>
                    <div className="job-card">
                      <PositionSvg />
                      <h4>Exp: 1-2 Years</h4>
                    </div>
                    <div className="job-card">
                      <BriefcaseSvg />
                      <h4>Development</h4>
                    </div>
                  </div>
                </div>
                <div className="view-job-post">
                  <i className="fa fa-arrow-right" aria-hidden="true"></i>
                </div>
              </div>

              <div className="job">
                <div className="job-wrapper">
                  <div className="job-post-icon">
                    <NextImage src="/images/image95.png" alt="" />
                  </div>
                  <div className="job-title">
                    <h3>UI/UX Desinger</h3>
                  </div>
                  <div className="job-detail">
                    <div className="job-card">
                      <LocationSvg />
                      <h4>Remote</h4>
                    </div>
                    <div className="job-card">
                      <PositionSvg />
                      <h4>Exp: 0-1 Years</h4>
                    </div>
                    <div className="job-card">
                      <BriefcaseSvg />
                      <h4>Design</h4>
                    </div>
                  </div>
                </div>
                <div className="view-job-post">
                  <i className="fa fa-arrow-right" aria-hidden="true"></i>
                </div>
              </div>

              <div className="job">
                <div className="job-wrapper">
                  <div className="job-post-icon">
                    <NextImage src="/images/image96.png" alt="" />
                  </div>
                  <div className="job-title">
                    <h3>Business Development Executive</h3>
                  </div>
                  <div className="job-detail">
                    <div className="job-card">
                      <LocationSvg />
                      <h4>Remote</h4>
                    </div>
                    <div className="job-card">
                      <PositionSvg />
                      <h4>Exp: 1-2 Years</h4>
                    </div>
                    <div className="job-card">
                      <BriefcaseSvg />
                      <h4>Business</h4>
                    </div>
                  </div>
                </div>
                <div className="view-job-post">
                  <i className="fa fa-arrow-right" aria-hidden="true"></i>
                </div>
              </div>

              <div className="job">
                <div className="job-wrapper">
                  <div className="job-post-icon">
                    <NextImage src="/images/image97.png" alt="" />
                  </div>
                  <div className="job-title">
                    <h3>Business Analyst</h3>
                  </div>
                  <div className="job-detail">
                    <div className="job-card">
                      <LocationSvg />
                      <h4>Remote</h4>
                    </div>
                    <div className="job-card">
                      <PositionSvg />
                      <h4>Exp: 1-2 Years</h4>
                    </div>
                    <div className="job-card">
                      <BriefcaseSvg />
                      <h4>Business</h4>
                    </div>
                  </div>
                </div>
                <div className="view-job-post">
                  <i className="fa fa-arrow-right" aria-hidden="true"></i>
                </div>
              </div>

              <div className="loadmore-btn">
                <a className="main-btn btn-effect" href="#form">
                  Load More Jobs
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="work-with-us">
          <div className="container">
            <div className="row">
              <div className="col-md-6">
                <div className="image-wrapper">
                  <NextImage src="/images/image98.png" alt="" />
                </div>
              </div>
              <div className="col-md-6">
                <div className="content-wrapper">
                  <div className="image-wrapper">
                    <NextImage src="/images/image99.png" alt="" />
                  </div>
                  <div className="work-badeg">
                    <NextImage src="/images/image100.png" alt="" />
                  </div>
                  <h2>
                    <span>Why</span> to Work with RootFicus?
                  </h2>
                  <p>
                    As an IT service provider, we specialize in collaborating
                    with a diverse array of technologies and industries. It's
                    important to mention that our expertise goes beyond what's
                    listed, so feel free to explore your unique needs with us.
                  </p>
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
      </div>
    </>
  );
}
