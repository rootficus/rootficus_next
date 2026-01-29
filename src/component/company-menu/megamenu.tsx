import Link from "next/link";
import { useRouter } from "next/router";
import { usePathname } from "next/navigation";
import SubMenuContact from "../sub-menu-contact/contact";

export default function CompanyMegamenu({}) {
  const pathname = usePathname();

  const router = useRouter();

  return (
    <div className="page-dropdown ">
      <div className="container">
        <ul className="sub-menu">
          <li className="sub-menu-item">
            <div className="sub-menu-link">
              <Link
                className={` ${pathname === "/about-us" ? "active-menu" : ""}`}
                href="/about-us"
              >
                About Us
              </Link>
            </div>
          </li>
          <li className="sub-menu-item">
            <div className="sub-menu-link">
              <Link
                className={` ${pathname === "/our-team" ? "active-menu" : ""}`}
                href="/our-team"
              >
                Our Team
              </Link>
            </div>
          </li>
          <li className="sub-menu-item">
            <div className="sub-menu-link">
              <Link
                className={` ${pathname === "/careers" ? "active-menu" : ""}`}
                href="/careers"
              >
                Careers
              </Link>
            </div>
          </li>
          <li className="sub-menu-item">
            <div className="sub-menu-link">
              <Link
                className={` ${pathname === "/demo" ? "active-menu" : ""}`}
                href="/demo"
              >
                Demo
              </Link>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}
