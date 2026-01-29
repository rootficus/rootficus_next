import Link from 'next/link';

interface BreadcrumbsProps {
  obj: {
    parentFolder: string;
    parentFolderLink: string;
    title?: string; // Optional title property
    // Add other properties as needed
  };
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ obj }) => {
  return (
    <nav className='breadcrumb-nav'>
      <Link href="/">
        Home
      </Link>

      {obj?.parentFolderLink && (
        <>
          <span> &gt; </span>
          <Link href={obj?.parentFolderLink}>
            {obj?.parentFolder}
          </Link>

        </>
      )}

      {obj?.title && (
        <>
          {obj?.parentFolderLink && <span> &gt; </span>}
          <span className='current-page'>{obj?.title}</span>
        </>
      )}
    </nav>
  );
}

export default Breadcrumbs;

