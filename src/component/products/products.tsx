import Link from 'next/link';
import NextImage from '../Image/NextImage';

export default function Products({ ...props }) {
  return (
    <>
      {props?.item?.list?.map((item: any, idx: any) => (
        <div className="col-xl-4">
          <div className="product-box">
            <div className="card">
              <Link href={'/products/' + item?.slug}>
                <NextImage
                  src={item?.featuredImage}
                  className="card-img-top img-fluid rounded-border"
                  alt={item?.name}
                />
                <div className="card-body">
                  <h5 className="card-title">{item?.name}</h5>
                  <h6>{item?.shortDescription}</h6>
                  <div
                    className="card-text"
                    dangerouslySetInnerHTML={{
                      __html: item?.longDescription,
                    }}
                  ></div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
