import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

function Footer() {
  const pathname = usePathname();

  return (
    <>
      <footer>
        <div className="container">
          <div className="row">
            <div className="col-xl-3 col-md-6">
              <div className="footer-menu">
                <h2>Services</h2>
                <ul>
                  <li>
                    <Link
                      className={`footer-menu-link ${
                        pathname === "/ios-app-development" ? "active-menu" : ""
                      }`}
                      href="/ios-app-development"
                    >
                      iOS App Development
                    </Link>
                  </li>
                  <li>
                    <Link
                      className={`footer-menu-link ${
                        pathname === "/android-app-development"
                          ? "active-menu"
                          : ""
                      }`}
                      href="/android-app-development"
                    >
                      Android App Development
                    </Link>
                  </li>
                  <li>
                    <Link
                      className={`footer-menu-link ${
                        pathname === "/flutter-development" ? "active-menu" : ""
                      }`}
                      href="/flutter-development"
                    >
                      Flutter App Development
                    </Link>
                  </li>
                  <li>
                    <Link
                      className={`footer-menu-link ${
                        pathname === "/web-development" ? "active-menu" : ""
                      }`}
                      href="/web-development"
                    >
                      Web Development
                    </Link>
                  </li>
                  <li>
                    <a className="footer-menu-link" href="">
                      UI/UX Design
                    </a>
                  </li>
                  <li>
                    <a className="footer-menu-link" href="">
                      Quality Assurance
                    </a>
                  </li>
                  <li>
                    <Link
                      className={`footer-menu-link ${
                        pathname === "/dev-ops-development" ? "active-menu" : ""
                      }`}
                      href="/dev-ops-development"
                    >
                      DevOps Services
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-xl-3 col-md-6">
              <div className="footer-menu">
                <h2>Expertise</h2>
                <ul>
                  <li>
                    <a className="footer-menu-link" href="">
                      Healthcare
                    </a>
                  </li>
                  <li>
                    <a className="footer-menu-link" href="">
                      Logistics
                    </a>
                  </li>
                  <li>
                    <a className="footer-menu-link" href="">
                      FinTech
                    </a>
                  </li>
                  <li>
                    <a className="footer-menu-link" href="">
                      Marketplace
                    </a>
                  </li>
                  <li>
                    <a className="footer-menu-link" href="">
                      Retail
                    </a>
                  </li>
                  <li>
                    <a className="footer-menu-link" href="">
                      Education
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-xl-3 col-md-6">
              <div className="footer-menu">
                <h2>Insights</h2>
                <ul>
                  <li>
                    <a className="footer-menu-link" href="">
                      App development cost
                    </a>
                  </li>
                  <li>
                    <a className="footer-menu-link" href="">
                      How to build ridesharing
                    </a>
                  </li>
                  <li>
                    <a className="footer-menu-link" href="">
                      How to build a fitness app
                    </a>
                  </li>
                  <li>
                    <a className="footer-menu-link" href="">
                      Build a streaming app
                    </a>
                  </li>
                  <li>
                    <a className="footer-menu-link" href="">
                      CRM for Agriculture
                    </a>
                  </li>
                  <li>
                    <a className="footer-menu-link" href="">
                      How to build a CRM
                    </a>
                  </li>
                  <li>
                    <a className="footer-menu-link" href="">
                      Web design process
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-xl-3 col-md-6">
              <div className="footer-menu">
                <div className="footer-contact">
                  <h2>Offices</h2>
                  <p>
                    <a
                      href="https://www.google.com/maps/place/Rootficus+Information+Technology+Private+Limited/@30.6916284,76.7098017,17z/data=!4m6!3m5!1s0x390fef713589d9ff:0xd96b435613ca6a59!8m2!3d30.6917183!4d76.7123242!16s%2Fg%2F11vbs8_z13?entry=ttu"
                      target="_blank"
                    >
                      Office No. 611, 6th floor, Jubilee Walk, Sector 70,
                      Mohali, Punjab 160071
                    </a>
                  </p>
                </div>
                <div className="footer-emails">
                  <h2>Emails</h2>
                  <div className="row">
                    <div className="col-12">
                      <h3>Build your team:</h3>
                      <a href="mailto:rootficus@gmail.com">
                        rootficus@gmail.com
                      </a>
                    </div>
                    <div className="col-12">
                      <h3>We are hiring:</h3>
                      <a href="mailto:rootficus@gmail.com">
                        rootficus@gmail.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="social-accounts">
            <ul>
              <li>
                <Link
                  target="_blank"
                  href="https://www.facebook.com/rootficusIT"
                  aria-label="Facebook"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    height="16"
                    width="16"
                    viewBox="0 0 512 512"
                  >
                    <path d="M512 256C512 114.6 397.4 0 256 0S0 114.6 0 256C0 376 82.7 476.8 194.2 504.5V334.2H141.4V256h52.8V222.3c0-87.1 39.4-127.5 125-127.5c16.2 0 44.2 3.2 55.7 6.4V172c-6-.6-16.5-1-29.6-1c-42 0-58.2 15.9-58.2 57.2V256h83.6l-14.4 78.2H287V510.1C413.8 494.8 512 386.9 512 256h0z" />
                  </svg>
                </Link>
              </li>
              <li>
                <Link
                  target="_blank"
                  href="https://www.instagram.com/rootficus"
                  aria-label="Instagram"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    height="16"
                    width="14"
                    viewBox="0 0 448 512"
                  >
                    <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
                  </svg>
                </Link>
              </li>
              <li>
                <Link
                  target="_blank"
                  href="https://twitter.com/rootficusIT"
                  aria-label="Twitter"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    height="16"
                    width="16"
                    viewBox="0 0 512 512"
                  >
                    <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
                  </svg>
                </Link>
              </li>
              <li>
                <Link
                  target="_blank"
                  href="https://dribbble.com/RootficusIT"
                  aria-label="Dribbble"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    height="16"
                    width="16"
                    viewBox="0 0 512 512"
                  >
                    <path d="M256 8C119.3 8 8 119.3 8 256s111.3 248 248 248 248-111.3 248-248S392.7 8 256 8zm164 114.4c29.5 36 47.4 82 47.8 132-7-1.5-77-15.7-147.5-6.8-5.8-14-11.2-26.4-18.6-41.6 78.3-32 113.8-77.5 118.3-83.5zM396.4 97.9c-3.8 5.4-35.7 48.3-111 76.5-34.7-63.8-73.2-116.2-79-124 67.2-16.2 138 1.3 190.1 47.5zm-230.5-33.3c5.6 7.7 43.4 60.1 78.5 122.5-99.1 26.3-186.4 25.9-195.8 25.8C62.4 147.2 106.7 92.6 165.9 64.6zM44.2 256.3c0-2.2 0-4.3 .1-6.5 9.3 .2 111.9 1.5 217.7-30.1 6.1 11.9 11.9 23.9 17.2 35.9-76.6 21.6-146.2 83.5-180.5 142.3C64.8 360.4 44.2 310.7 44.2 256.3zm81.8 167.1c22.1-45.2 82.2-103.6 167.6-132.8 29.7 77.3 42 142.1 45.2 160.6-68.1 29-150 21.1-212.8-27.9zm248.4 8.5c-2.2-12.9-13.4-74.9-41.2-151 66.4-10.6 124.7 6.8 131.9 9.1-9.4 58.9-43.3 109.8-90.8 142z" />
                  </svg>
                </Link>
              </li>
              <li>
                <Link
                  target="_blank"
                  href="https://www.linkedin.com/company/rootficus"
                  aria-label="Linkedin"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    height="16"
                    width="14"
                    viewBox="0 0 448 512"
                  >
                    <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z" />
                  </svg>
                </Link>
              </li>
            </ul>
          </div>
          <div className="footer-bottom">
            <ul>
              <li className="copy-right">
                <a href="">
                  Copyright © 2024 RootFicus IT. All rights reserved.
                </a>
              </li>
              <li>
                <Link
                  className={`footer-menu-link ${
                    pathname === "/privacy-policy" ? "active-menu" : ""
                  }`}
                  href="/privacy-policy"
                >
                  Privacy Policy
                </Link>
                <Link
                  className={`footer-menu-link ${
                    pathname === "/cookies-policy" ? "active-menu" : ""
                  }`}
                  href="/cookies-policy"
                >
                  Cookies Policy
                </Link>
                <Link
                  className={`footer-menu-link ${
                    pathname === "/term-and-conditions" ? "active-menu" : ""
                  }`}
                  href="/term-and-conditions"
                >
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}
export { Footer };
