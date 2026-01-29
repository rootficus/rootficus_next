import NextImage from '../Image/NextImage';

export default function Blogs() {
  return (
    <section className="blogs">
      <div className="container">
        <div className="row">
          <div className="col-xl-4 col-md-6">
            <div className="blog">
              <div className="blog-img">
                <NextImage src="/images/blog-img.png" alt="Rootficus Blog" />
              </div>
              <h2 className="blog-heading">
                An Exhaustive Guidebook for Developing a Payment Gateway App
              </h2>
              <p className="discription">
                <span className="text">
                  The phenomenal advancements in technology that are regularly
                  taking place at a lightning speed have
                </span>{' '}
                <span className="ellips">
                  ... <i className="fa-solid fa-arrow-right"></i>
                </span>
              </p>
            </div>
          </div>
          <div className="col-xl-4 col-md-6">
            <div className="blog">
              <div className="blog-img">
                <NextImage src="/images/blog-img-2.png" alt="Rootficus Blog" />
              </div>
              <h2 className="blog-heading">
                How to migrate an Android App to iOS App?
              </h2>
              <p className="discription">
                If you are scouting for the ways to convert an android app to
                iOS or vice versa, well then you are{' '}
              </p>
            </div>
          </div>
          <div className="col-xl-4 col-md-6">
            <div className="blog">
              <div className="blog-img">
                <NextImage src="/images/blog-img-3.png" alt="Root Ficus Blog" />
              </div>
              <h2 className="blog-heading">
                How to make easy and Cool Analytics in your Mobile apps?
              </h2>
              <p className="discription">
                <span className="text">
                  Mobile phones have become a multi-purpose gadget for us, and
                  mobile app development is the reason
                </span>{' '}
                <span className="ellips">
                  ... <i className="fa-solid fa-arrow-right"></i>
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
