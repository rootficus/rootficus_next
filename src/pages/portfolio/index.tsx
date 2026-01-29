import { Header } from '@/layout/header';
import { Footer } from '@/layout/footer';

import Head from 'next/head';
import FormTestimonial from '@/component/form/form';
import Blogs from '@/component/blogs/blogs';
import OurTeam from '@/component/our-team/our-team';

import PortfolioSection from '@/component/portfolio/portfolio';

export default function portfolio({ ...props }) {
  return (
    <>
      <Head>
        <title>Rootficus Information Technology - Portfolio</title>
        <meta
          name="description"
          content="Explore our portfolio showcasing innovative IT solutions, mobile apps, web development, and more at Rootficus Information Technology."
        />

        <meta
          property="og:title"
          content="Rootficus Information Technology - Portfolio"
        />
        <meta
          property="og:description"
          content="Explore our portfolio showcasing innovative IT solutions, mobile apps, web development, and more at Rootficus Information Technology."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:site_name"
          content="Rootficus Information Technology"
        />
        <meta property="og:url" content="https://www.rootficus.com/portfolio" />
        <meta
          property="og:image"
          content="https://www.rootficus.com/images/NEW-FAVICON-RF.png"
        />
        <meta property="og:image:alt" content="Rootficus Logo" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@rootficusIT" />
        <meta name="twitter:creator" content="@rootficus" />
        <meta
          name="twitter:title"
          content="Rootficus Information Technology - Portfolio"
        />
        <meta
          name="twitter:description"
          content="Explore our portfolio showcasing innovative IT solutions, mobile apps, web development, and more at Rootficus Information Technology."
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
          content="Portfolio - Rootficus Information Technology"
        />
        <meta
          name="linkedin:description"
          content="Explore our portfolio showcasing innovative IT solutions, mobile apps, web development, and more at Rootficus Information Technology."
        />
        <meta
          name="linkedin:image"
          content="https://www.rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta
          name="keywords"
          content="IT portfolio, mobile app portfolio, web development portfolio, Rootficus Information Technology"
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href="https://www.rootficus.com/portfolio" />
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

      <div className="portfolio-page">
        <section className="portfolio-banner">
          <div className="container">
            <div className="content-wrapper">
              <h2>Discover Our Diverse Project Portfolio of Innovation!</h2>
              <p>
                Experience innovation in action through our diverse project
                portfolio. Witness the fusion of technology and creativity,
                shaping the future. Explore our showcase and envision your next
                milestone with us.
              </p>
              <div className="performance">
                <div className="content">
                  <h3>
                    200<span>+</span>
                  </h3>
                  <p>Projects Delivered</p>
                </div>
                <div className="content">
                  <h3>
                    90<span>+</span>
                  </h3>
                  <p>Experts on board</p>
                </div>
                <div className="content">
                  <h3>
                    2<span>+</span>
                  </h3>
                  <p>Years on the market</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <PortfolioSection />

        <OurTeam />

        <Blogs />

        <FormTestimonial />
      </div>

      <Footer></Footer>
    </>
  );
}
