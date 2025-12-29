
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between p-4 bg-black">
      <Link href="/">
        <Image src="/logo.svg" alt="FlyTourista" width={140} height={40} />
      </Link>
      <div className="space-x-4">
        <Link href="/">Home</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </nav>
  );
}
