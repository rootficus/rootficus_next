import NextImage from '../Image/NextImage';

export default function Achievements() {
  return (
    <section className="our-achievements">
      <div className="head-content">
        <h2>
          <span>Our</span> Achievements
        </h2>{' '}
        <NextImage
          src="/images/arrow-down-yellow.svg"
          alt="Rootficus Achievements"
        />
      </div>
      <div className="container">
        <div className="row">
          <div className="col-xl-3 col-6">
            <div className="achievement">
              <NextImage src="/images/Apps-Deployed.png" alt="Apps Deployed" />
              <h3>500+</h3>
              <p>Apps Deployed</p>
            </div>
          </div>
          <div className="col-xl-3 col-6">
            <div className="achievement">
              <NextImage
                src="/images/Projects-Delivered.png"
                alt="Rootficus Delivered Projects"
              />
              <h3>700+</h3>
              <p>Projects Delivered</p>
            </div>
          </div>
          <div className="col-xl-3 col-6">
            <div className="achievement">
              <NextImage
                src="/images/Revenue-Delivered.png"
                alt="Root Ficus Delivered Revenue"
              />
              <h3>170K+</h3>
              <p>Revenue Delivered</p>
            </div>
          </div>
          <div className="col-xl-3 col-6">
            <div className="achievement">
              <NextImage
                src="/images/Consumer-Satisfaction.png"
                alt="Root Ficus Consumer Satisfaction"
              />
              <h3>95% +</h3>
              <p>Consumer Satisfaction</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
