import Link from 'next/link';
import { useRouter } from 'next/router';
import { usePathname } from 'next/navigation';
import SubMenuContact from '../sub-menu-contact/contact';
import NextImage from '../Image/NextImage';
import { subMenu } from '@/constants';

export default function ServicesMegamenu({ }) {
  const pathname = usePathname();

  const router = useRouter();

  return (
    <div className="page-dropdown ">
      <div className="container">
        <div className="row">
          <div className="col-xl-7">
            <ul className="sub-menu">
              {subMenu.map((item, index) => (
                <li className="sub-menu-item">
                  <div className="sub-menu-link">
                    <span>
                      <NextImage src={item.imageSrc} alt="" />
                    </span>
                    <Link
                      className={` ${pathname === item.link ? 'active-menu' : ''
                        }`}
                      href={item.link}
                    >
                      {item.title}
                    </Link>
                  </div>
                </li>
              ))}
              
            </ul>
          </div>
          <div className="col-xl-5">
            <div className="drop-NextImage">
              <NextImage src="/images/make-your-vision.png" alt="" />
            </div>
            <div className="sub-menu-contact-desk">
              <SubMenuContact />
            </div>

            <div className="dropdown-banner">
              <div className="row">
                <div className="col-xl-4">
                  <NextImage src="/images/bitmap.png" alt="" />
                </div>
                <div className="col-xl-4">
                  <NextImage src="/images/Group576165.png" alt="" />
                </div>
                <div className="col-xl-4">
                  <NextImage src="/images/Rectangleih.png" alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
