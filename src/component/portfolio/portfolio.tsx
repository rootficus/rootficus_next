import Link from "next/link";
import { useState } from "react";
import Shophem2oh from "../projects/wordpress/shophemp2oh";
import PrayerTimesandQibla from "../projects/android/prayer-times-and-qibla";
import IntegrativeTherapeutics from "../projects/wordpress/inttherapeutics";
import PartsAndPlanes from "../projects/android/partsandplanes";
import StreamHomeLoan from "../projects/wordpress/streamhomeloan";
import Swipeby from "../projects/android/swipeby";
import BC3003 from "../projects/angular/3003bc";
import EliteFOCUS from "../projects/android/elitefocus";
import NeilMed from "../projects/angular/neilmed";
import PrayerTimes from "../projects/android/prayertime";
import NationalDental from "../projects/next-js/nationaldental";
import CogFit from "../projects/android/cogfit";
import GlobalImaging from "../projects/next-js/globalimagingusa";
import BlephEX from "../projects/next-js/bleph-ex";
import ArrowRight from "../svg/arrow-right";

export default function PortfolioSection() {
  const [activeTab, setActiveTab] = useState<string>("all-projects");

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
  };

  return (
    <>
      <section className="our-success">
        <div className="container">
          {/* <div className="content">
            <h2>Our Successes <span><NextImage src="/images/arrow-down.svg" alt="" /></span></h2>
            <p>
              We Craft Unforgettable Digital Journeys, Covering Everything from
              Product Creation to Process Enhancement. We're dedicated to
              designing and building digital solutions and helping shape the
              teams and workflows that drive them to success.
            </p>
          </div> */}

          <ul className="portfolio_tab_options" id="portfolio_content_res_menu">
            <li className="portfolio_tab_menu">
              <a
                className={activeTab === "all-projects" ? "active" : ""}
                onClick={() => handleTabClick("all-projects")}
              >
                All Projects
              </a>
            </li>
            <li className="portfolio_tab_menu">
              <a
                className={activeTab === "wordpress" ? "active" : ""}
                onClick={() => handleTabClick("wordpress")}
              >
                WordPress
              </a>
            </li>
            <li className="portfolio_tab_menu">
              <a
                className={activeTab === "android" ? "active" : ""}
                onClick={() => handleTabClick("android")}
              >
                Android
              </a>
            </li>
            <li className="portfolio_tab_menu">
              <a
                className={activeTab === "ios" ? "active" : ""}
                onClick={() => handleTabClick("ios")}
              >
                iOS
              </a>
            </li>
            <li className="portfolio_tab_menu">
              <a
                className={activeTab === "angular" ? "active" : ""}
                onClick={() => handleTabClick("angular")}
              >
                Angular
              </a>
            </li>
            <li className="portfolio_tab_menu">
              <a
                className={activeTab === "nextjs" ? "active" : ""}
                onClick={() => handleTabClick("nextjs")}
              >
                Next.JS
              </a>
            </li>
          </ul>

          <div
            className={`portfolio-tabs ${
              activeTab === "all-projects" ? "active" : ""
            }`}
            id="all-projects"
          >
            {/* wordpress projects start */}

            <div
              className={`portfolio_tab_block ${
                activeTab === "wordpress" ? "active" : ""
              }`}
              id="wordpress"
            >
              <Shophem2oh />
              <div className="about-project">
                <div>
                  <h3>Shophemp2oh</h3>
                  {/* <p>
                    Lorem ipsum dolor sit amet consectetur. Enim elementum
                    mauris posuere mattis pulvinar pellentesque id lectus.
                    Facilisis condimentum.
                  </p> */}
                </div>
                <ArrowRight />
              </div>
            </div>
            <div
              className={`portfolio_tab_block ${
                activeTab === "wordpress" ? "active" : ""
              }`}
              id="wordpress"
            >
              <IntegrativeTherapeutics />
              <div className="about-project">
                <div>
                  <h3>Integrative Therapeutics, LLC</h3>
                  {/* <p>
                    Lorem ipsum dolor sit amet consectetur. Enim elementum
                    mauris posuere mattis pulvinar pellentesque id lectus.
                    Facilisis condimentum.
                  </p> */}
                </div>
                <ArrowRight />
              </div>
            </div>
            <div
              className={`portfolio_tab_block ${
                activeTab === "wordpress" ? "active" : ""
              }`}
              id="wordpress"
            >
              <StreamHomeLoan />
              <div className="about-project">
                <div>
                  <h3>Stream Home Loan</h3>
                  {/* <p>
                    Lorem ipsum dolor sit amet consectetur. Enim elementum
                    mauris posuere mattis pulvinar pellentesque id lectus.
                    Facilisis condimentum.
                  </p> */}
                </div>
                <ArrowRight />
              </div>
            </div>

            {/* wordpress projects end */}

            {/* android projects start */}

            <div
              className={`portfolio_tab_block ${
                activeTab === "android" ? "active" : ""
              }`}
              id="android"
            >
              <PrayerTimesandQibla />
              <div className="about-project">
                <div>
                  <h3>Prayer Times and Qibla</h3>
                  {/* <p>
                    Lorem ipsum dolor sit amet consectetur. Enim elementum
                    mauris posuere mattis pulvinar pellentesque id lectus.
                    Facilisis condimentum.
                  </p> */}
                </div>
                <ArrowRight />
              </div>
            </div>
            <div
              className={`portfolio_tab_block ${
                activeTab === "android" ? "active" : ""
              }`}
              id="android"
            >
              <PartsAndPlanes />
              <div className="about-project">
                <div>
                  <h3>PartsAndPlanes.com</h3>
                  {/* <p>
                    Lorem ipsum dolor sit amet consectetur. Enim elementum
                    mauris posuere mattis pulvinar pellentesque id lectus.
                    Facilisis condimentum.
                  </p> */}
                </div>
                <ArrowRight />
              </div>
            </div>
            <div
              className={`portfolio_tab_block ${
                activeTab === "android" ? "active" : ""
              }`}
              id="android"
            >
              <Swipeby />
              <div className="about-project">
                <div>
                  <h3>SWIPEBY</h3>
                  {/* <p>
                    Lorem ipsum dolor sit amet consectetur. Enim elementum
                    mauris posuere mattis pulvinar pellentesque id lectus.
                    Facilisis condimentum.
                  </p> */}
                </div>
                <ArrowRight />
              </div>
            </div>
            <div
              className={`portfolio_tab_block ${
                activeTab === "android" ? "active" : ""
              }`}
              id="android"
            >
              <EliteFOCUS />
              <div className="about-project">
                <div>
                  <h3>Elite FOCUS</h3>
                  {/* <p>
                    Lorem ipsum dolor sit amet consectetur. Enim elementum
                    mauris posuere mattis pulvinar pellentesque id lectus.
                    Facilisis condimentum.
                  </p> */}
                </div>
                <ArrowRight />
              </div>
            </div>
            <div
              className={`portfolio_tab_block ${
                activeTab === "android" ? "active" : ""
              }`}
              id="android"
            >
              <PrayerTimes />
              <div className="about-project">
                <div>
                  <h3>Prayer Times</h3>
                  {/* <p>
                    Lorem ipsum dolor sit amet consectetur. Enim elementum
                    mauris posuere mattis pulvinar pellentesque id lectus.
                    Facilisis condimentum.
                  </p> */}
                </div>
                <ArrowRight />
              </div>
            </div>
            <div
              className={`portfolio_tab_block ${
                activeTab === "android" ? "active" : ""
              }`}
              id="android"
            >
              <CogFit />
              <div className="about-project">
                <div>
                  <h3>CogFit</h3>
                  {/* <p>
                    Lorem ipsum dolor sit amet consectetur. Enim elementum
                    mauris posuere mattis pulvinar pellentesque id lectus.
                    Facilisis condimentum.
                  </p> */}
                </div>
                <ArrowRight />
              </div>
            </div>

            {/* android projects end */}

            {/* angular projects start */}

            <div
              className={`portfolio_tab_block ${
                activeTab === "angular" ? "active" : ""
              }`}
              id="angular"
            >
              <NeilMed />
              <div className="about-project">
                <div>
                  <h3>NeilMed</h3>
                  {/* <p>
                    Lorem ipsum dolor sit amet consectetur. Enim elementum
                    mauris posuere mattis pulvinar pellentesque id lectus.
                    Facilisis condimentum.
                  </p> */}
                </div>
                <ArrowRight />
              </div>
            </div>
            <div
              className={`portfolio_tab_block ${
                activeTab === "angular" ? "active" : ""
              }`}
              id="angular"
            >
              <BC3003 />
              <div className="about-project">
                <div>
                  <h3>BC3003</h3>
                  {/* <p>
                    Lorem ipsum dolor sit amet consectetur. Enim elementum
                    mauris posuere mattis pulvinar pellentesque id lectus.
                    Facilisis condimentum.
                  </p> */}
                </div>
                <ArrowRight />
              </div>
            </div>

            {/* angular projects end */}

            {/* nextjs projects start */}

            <div
              className={`portfolio_tab_block ${
                activeTab === "nextjs" ? "active" : ""
              }`}
              id="nextjs"
            >
              <NationalDental />
              <div className="about-project">
                <div>
                  <h3>NationalDental</h3>
                  {/* <p>
                    Lorem ipsum dolor sit amet consectetur. Enim elementum
                    mauris posuere mattis pulvinar pellentesque id lectus.
                    Facilisis condimentum.
                  </p> */}
                </div>
                <ArrowRight />
              </div>
            </div>
            <div
              className={`portfolio_tab_block ${
                activeTab === "nextjs" ? "active" : ""
              }`}
              id="nextjs"
            >
              <GlobalImaging />
              <div className="about-project">
                <div>
                  <h3>GLOBAL Imaging</h3>
                  {/* <p>
                    Lorem ipsum dolor sit amet consectetur. Enim elementum
                    mauris posuere mattis pulvinar pellentesque id lectus.
                    Facilisis condimentum.
                  </p> */}
                </div>
                <ArrowRight />
              </div>
            </div>
            <div
              className={`portfolio_tab_block ${
                activeTab === "nextjs" ? "active" : ""
              }`}
              id="nextjs"
            >
              <BlephEX />
              <div className="about-project">
                <div>
                  <h3>BlephEX</h3>
                  {/* <p>
                    Lorem ipsum dolor sit amet consectetur. Enim elementum
                    mauris posuere mattis pulvinar pellentesque id lectus.
                    Facilisis condimentum.
                  </p> */}
                </div>
                <ArrowRight />
              </div>
            </div>

            {/* nextjs projects end */}
          </div>
        </div>
      </section>
    </>
  );
}
