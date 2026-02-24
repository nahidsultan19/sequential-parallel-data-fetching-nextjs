import Link from "next/link";

const Header = () => {
  return (
    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      <Link href="/sequential/posts">
        <h2 className="box box-2 text-center">Sequential Data Fetching</h2>
      </Link>
      <Link href="/parallel/posts">
        <h2 className="box box-2 text-center">Parallel Data Fetching</h2>
      </Link>
    </div>
  );
};

export default Header;
