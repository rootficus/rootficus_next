import Image from 'next/image';
import { Inter } from 'next/font/google';
import { Header } from '@/layout/header';
import { Footer } from '@/layout/footer';
import Link from 'next/link';
import Slider from 'react-slick';
import NextImage from '../Image/NextImage';

export default function TestimonialsSlider() {
  var settings: any = {
    dots: false,
    arrows: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 4000,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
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
      <section className="homesec">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <h3 className="heading01">Testmonials</h3>

              <p>
                Our clients have poured down their hearts as a thank you note.
                just take a look what they say:
              </p>
            </div>
          </div>
          <div className="row pt-4 service-slider">
            <Slider {...settings}>
              <div>
                <div className="review-box rounded-border service-box">
                  <div className="client-card">
                    <div className="client-img">
                      <NextImage
                        className="img-fluid rounded-border"
                        src="/images/Mockup-img3.png"
                        alt="111"
                      />
                    </div>
                    <div className="client-info">
                      <h4> Sal P.</h4>
                      {/* <p>Lorem ipsum</p> */}
                    </div>
                  </div>
                  <p>
                    Totally satisfied with the workmanship and communication.
                    Highly recommend B-Cheema Roofing.
                  </p>
                </div>
              </div>

              <div>
                <div className="review-box rounded-border service-box">
                  <div className="client-card">
                    <div className="client-img">
                      <NextImage
                        className="img-fluid rounded-border"
                        src="/images/Mockup-img3.png"
                        alt="111"
                      />
                    </div>
                    <div className="client-info">
                      <h4>Oscar P.</h4>
                      {/* <p>Lorem ipsum</p> */}
                    </div>
                  </div>
                  <p>
                    This is a professional company starting form Paul to his
                    crew, they did and excellent job in explaining and executing
                    the work to the letter. They are honest, dependable and
                    highly recommended.
                  </p>
                </div>
              </div>

              <div>
                <div className="review-box rounded-border service-box">
                  <div className="client-card">
                    <div className="client-img">
                      <NextImage
                        className="img-fluid rounded-border"
                        src="/images/Mockup-img3.png"
                        alt="111"
                      />
                    </div>
                    <div className="client-info">
                      <h4> Sandra W.</h4>
                      {/* <p>Lorem ipsum</p> */}
                    </div>
                  </div>
                  <p>Good job & resopnsible workers.</p>
                </div>
              </div>

              <div>
                <div className="review-box rounded-border service-box">
                  <div className="client-card">
                    <div className="client-img">
                      <NextImage
                        className="img-fluid rounded-border"
                        src="/images/Mockup-img3.png"
                        alt="111"
                      />
                    </div>
                    <div className="client-info">
                      <h4>Fujikawa K.</h4>
                      {/* <p>Lorem ipsum</p> */}
                    </div>
                  </div>
                  <p>
                    Thank you for the wonderful job! Your crew was very friendly
                    and made sure we were safe if anything fell down! Such hard
                    workers, great team work. Thanks, we'll definitely recommend
                    you.
                  </p>
                </div>
              </div>

              <div>
                <div className="review-box rounded-border service-box">
                  <div className="client-card">
                    <div className="client-img">
                      <NextImage
                        className="img-fluid rounded-border"
                        src="/images/Mockup-img3.png"
                        alt="111"
                      />
                    </div>
                    <div className="client-info">
                      <h4>Peter T.</h4>
                      {/* <p>Lorem ipsum</p> */}
                    </div>
                  </div>
                  <p>
                    Excellent re-roofing, quality workers. The little extras
                    were impressive. Roof installed quickly and on time.
                  </p>
                </div>
              </div>
            </Slider>
          </div>

          <div className="row mt-5">
            <div className="col-md-12">
              <Link className="btn btn-primary" href="/testimonials">
                See all Testmonials
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
