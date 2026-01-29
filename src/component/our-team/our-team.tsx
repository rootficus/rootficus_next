import NextImage from '../Image/NextImage';

export default function OurTeam() {
  return (
    <section className="our-team">
      <div className="container">
        <div className="row">
          <div className="col-xl-6">
            <div className="content">
              <h2>
                Insights from our teams.{' '}
                <span>
                  <NextImage src="/images/arrow-down.svg" alt="" />
                </span>
              </h2>
              <p>
                We spend a lot of time analyzing the mobile app development
                industry, so that you don't haveto. Click the white papers below
                for an executive summary on trends, mistakes, projections
                anddata from the mobile app world.
              </p>
              <div className="inner-content">
                <h3>Top-Rated Mobile App Development Company in California</h3>
                <p>
                  Our tailored mobile app development services have earned us
                  the position of the best company in California. Our skilled
                  product engineers are dedicated to driving the best results
                  that can exceed your expectations.
                </p>
                <div className="our-team-btns">
                  <a className="know-more btn-effect-two" href="">
                    <span>Know More</span>
                  </a>
                  <a className="meet btn-effect" href="">
                    <span>Meet with Industry Expert</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xl-6">
            <div className="image">
              <NextImage src="/images/our-team.png" alt="Rootficus Team" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
