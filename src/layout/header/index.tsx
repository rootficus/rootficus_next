import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { usePathname } from "next/navigation";
import CompanyMegamenu from "@/component/company-menu/megamenu";
import ServicesMegamenu from "@/component/services-menu/megamenu";
import SubMenuContact from "@/component/sub-menu-contact/contact";
import NextImage from "@/component/Image/NextImage";
import Head from "next/head";

function Header({ ...props }) {
  const pathname = usePathname();

  const router = useRouter();

  const [isHeaderActive, setIsHeaderActive] = useState(false);

  const addDropdownClass = () => {
    document.querySelectorAll(" .header").forEach((element) => {
      element.classList.add("active-dropdown");
    });
  };

  const removeDropdownClass = () => {
    document.querySelectorAll(" .header").forEach((element) => {
      element.classList.remove("active-dropdown");
    });
  };

  const showMenu = () => {
    document
      .querySelectorAll(".navbar-collapse, .menu-toggle")
      .forEach((element) => {
        element.classList.add("visible");
      });
  };
  const hideMenu = () => {
    document
      .querySelectorAll(".navbar-collapse, .menu-toggle")
      .forEach((element) => {
        element.classList.remove("visible");
      });
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const headerHeight = document.getElementById("header")?.offsetHeight || 0;

      if (scrollPosition > headerHeight) {
        setIsHeaderActive(true);
      } else {
        setIsHeaderActive(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <>
      <Head>
        <meta
          property="og:image"
          content="https://rootficus.com/images/NEW-FAVICON-RF.png"
        />
      </Head>
      <header id="header" className="header">
        <nav
          className={
            isHeaderActive
              ? "navbar navbar-expand-lg active"
              : "navbar navbar-expand-lg "
          }
        >
          <div className="container">
            <div className="row align-items-center">
              <div className="col-xl-3 col-9">
                <div className={router.pathname === "/" ? "active-menu" : ""}>
                  <Link className="navbar-brand" href="/">
                    <NextImage
                      className="logo"
                      src="/images/NEW-RF-WHITE.png"
                      alt="Rootficus Information Technology"
                    />
                    <NextImage
                      className="logo-active"
                      src="/images/NEW-RF.png"
                      alt="Rootficus Information Technology"
                    />
                  </Link>
                </div>
              </div>
              <div className="col-xl-9 col-3">
                <div className="menu-toggle">
                  <i onClick={showMenu} className="fa-solid fa-bars"></i>
                  <i onClick={hideMenu} className="fa-regular fa-xmark"></i>
                </div>

                <div
                  className="collapse navbar-collapse"
                  id="navbarNavDropdown"
                >
                  <div className="container">
                    <ul className="navbar-nav">
                      {/* <li className="nav-item">
                        <Link className={`nav-link ${pathname === '/about-us' ? 'active-menu' : ''}`} href="/about-us">
                          About Us
                        </Link>
                      </li> */}
                      <li
                        className="nav-item services company"
                        onMouseOver={addDropdownClass}
                        onMouseOut={removeDropdownClass}
                      >
                        <a className="nav-link" href="#">
                          Company
                          <span className="dropdown-arrow"> &gt; </span>
                        </a>
                        <CompanyMegamenu />
                      </li>
                      <li
                        className="nav-item services"
                        onMouseOver={addDropdownClass}
                        onMouseOut={removeDropdownClass}
                      >
                        <a className="nav-link" href="#">
                          Services
                          <span className="dropdown-arrow"> &gt; </span>
                        </a>
                        <ServicesMegamenu />
                      </li>
                      <li className="nav-item">
                        <Link className="nav-link" href="/">
                          Hire Developers
                        </Link>
                      </li>
                      <li className="nav-item">
                        <Link
                          className={`nav-link ${
                            pathname === "/portfolio" ? "active-menu" : ""
                          }`}
                          href="/portfolio"
                        >
                          Portfolio
                        </Link>
                      </li>
                      <li className="nav-item">
                        <Link
                          className={`nav-link ${
                            pathname === "/blog" ? "active-menu" : ""
                          }`}
                          href="/blog"
                        >
                          Blog
                        </Link>
                      </li>
                      {/* <li className="nav-item">
                        <Link
                          className={`nav-link ${
                            pathname === "/demo" ? "active-menu" : ""
                          }`}
                          href="/demo"
                        >
                          Demo
                        </Link>
                      </li> */}
                      <li className="nav-item sub-menu-contact-mob">
                        <SubMenuContact />
                      </li>
                      <li className="nav-item">
                        <a
                          className="nav-link main-btn btn-effect"
                          href="#form"
                        >
                          <span>
                            <NextImage
                              src="/images/calendar-days_svgrepo.com.svg"
                              alt="Rootficus IT Company"
                            />
                          </span>
                          <span>Get Free Quote</span>
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}
export { Header };
