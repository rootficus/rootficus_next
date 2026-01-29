import NextImage from '@/component/Image/NextImage';
import Link from 'next/link';

export default function NationalDental() {
  return (
    <div className="slide">
      <div className="slick-slidee">
        <NextImage
          src="/images/NationalDental.png"
          className=""
          alt="lovenationaldental"
        />
        <div className="slider-content">
          <h5 className="website">
            <span className="icon">
              <NextImage src="/images/react-logo.png" alt="Rootficus Project" />
            </span>{' '}
            Next Js Project
          </h5>
          <p className="web-name">
            <span>NationalDental</span>
          </p>
        </div>
        <div className="explore-website">
          <Link href="https://www.lovenationaldental.com/" target="_blank">
            <NextImage src="/images/explore-website.png" alt="" />
          </Link>
        </div>
      </div>
    </div>
  );
}
