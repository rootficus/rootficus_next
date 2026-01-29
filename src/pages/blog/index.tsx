import { Header } from '@/layout/header';
import { Footer } from '@/layout/footer';

import Head from 'next/head';
import FormTestimonial from '@/component/form/form';
import Blogs from '@/component/blogs/blogs';
import NextImage from '@/component/Image/NextImage';

export default function portfolio({ ...props }) {
  return (
    <>
      <Head>
        <title>Rootficus Information Technology - Latest Blogs</title>
        <meta
          name="description"
          content="Explore the latest blogs from Rootficus Information Technology covering IT solutions, technology trends, and industry insights."
        />

        <meta
          property="og:title"
          content="Rootficus Information Technology - Latest Blogs"
        />
        <meta
          property="og:description"
          content="Explore the latest blogs from Rootficus Information Technology covering IT solutions, technology trends, and industry insights."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:site_name"
          content="Rootficus Information Technology"
        />
        <meta property="og:url" content="https://www.rootficus.com/blog" />
        <meta
          property="og:image"
          content="https://www.rootficus.com/images/NEW-FAVICON-RF.png"
        />
        <meta property="og:image:alt" content="Rootficus Logo" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@rootficusIT" />
        <meta name="twitter:creator" content="@rootficus" />
        <meta
          name="twitter:title"
          content="Rootficus Information Technology - Latest Blogs"
        />
        <meta
          name="twitter:description"
          content="Explore the latest blogs from Rootficus Information Technology covering IT solutions, technology trends, and industry insights."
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
          content="Latest Blogs from Rootficus Information Technology"
        />
        <meta
          name="linkedin:description"
          content="Explore the latest blogs from Rootficus Information Technology covering IT solutions, technology trends, and industry insights."
        />
        <meta
          name="linkedin:image"
          content="https://www.rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta
          name="keywords"
          content="IT blogs, technology trends, industry insights, Rootficus Information Technology"
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href="https://www.rootficus.com/blog" />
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

      <div className="blog-page">
        <section className="home-banner">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-xl-5 col-md-8">
                <div className="content">
                  <h2>
                    <span>Blogs</span> of <br />
                    <span>RootFicus</span>
                  </h2>
                  <p>
                    We empower your innovative ideas by combining strategy,
                    creative genius, and cutting-edge technology, working
                    together to create success stories.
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
                  <NextImage src="/images/arrow-small-right12.svg" alt="" />
                </div>
              </div>
              <div className="col-xl-6">
                <div className="image">
                  <NextImage src="/images/blog-banner.png" alt="" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <Blogs />

        <FormTestimonial />
      </div>

      <Footer></Footer>
    </>
  );
}
