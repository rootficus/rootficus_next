import Link from 'next/link';
import Slider from 'react-slick';
import NextImage from '../Image/NextImage';

export default function ServicesSlider() {
  var settings: any = {
    dots: false,
    arrows: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 4000,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    variableWidth: true,
    // centerMode: true,
    mobileFirst: true,
    responsive: [
      {
        breakpoint: 1199,
        settings: {
          slidesToShow: 2,
          infinite: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          dots: false,
          arrows: false,
        },
      },
      {
        breakpoint: 300,
        settings: {
          slidesToShow: 1,
          dots: false,
          arrows: false,
        },
      },
    ],
  };
  return (
    <>
      <section className="homesec reviewslider">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <h3 className="heading01">Services</h3>

              <p>
                We specialize in roof repairs, replacements and maintenance.
              </p>
            </div>
          </div>
          <div className="row pt-4 service-slider">
            <Slider {...settings}>
              <div>
                <div className="service-box">
                  <Link href="/services/re-roofing">
                    <NextImage
                      className="img-fluid rounded-border"
                      src="/images/Artboard 2.jpg"
                      alt="111"
                    />
                    <span> Re-roofing</span>
                  </Link>
                </div>
              </div>

              <div>
                <div className="service-box">
                  <Link href="/services/emergency-roof-repairs">
                    <NextImage
                      className="img-fluid rounded-border"
                      src="/images/Artboard 4.jpg"
                      alt="111"
                    />
                    <span> Emergency Roof Repairs</span>
                  </Link>
                </div>
              </div>

              <div>
                <div className="service-box">
                  <Link href="/services/roof-maintenance-services">
                    <NextImage
                      className="img-fluid rounded-border"
                      src="/images/Artboard 6.jpg"
                      alt="111"
                    />
                    <span> Roof Maintenance Services</span>
                  </Link>
                </div>
              </div>
              <div>
                <div className="service-box">
                  <Link href="/services/real-estate-inspections">
                    <NextImage
                      className="img-fluid rounded-border"
                      src="/images/Artboard 6-6.jpg"
                      alt="111"
                    />
                    <span>Real Estate Inspections</span>
                  </Link>
                </div>
              </div>

              <div>
                <div className="service-box">
                  <Link href="/services/roofing-repairs">
                    <NextImage
                      className="img-fluid rounded-border"
                      src="/images/Roofing Repair_Cover.jpg"
                      alt="111"
                    />
                    <span>Roofing Repairs</span>
                  </Link>
                </div>
              </div>

              <div>
                <div className="service-box">
                  <Link href="/services/roofing-inspection">
                    <NextImage
                      className="img-fluid rounded-border"
                      src="/images/Roofing Inspection_Cover.jpg"
                      alt="111"
                    />
                    <span>Roofing Inspection</span>
                  </Link>
                </div>
              </div>
            </Slider>
          </div>

          <div className="row mt-5">
            <div className="col-md-12">
              <Link className="btn btn-primary" href="/services">
                See all Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
