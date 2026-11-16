import Link from "next/link";

/** IB's "ib" mark from ibsobayo.com, linking home. The alt text names the link. */
export function Logo() {
  return (
    <Link href="/" style={{ display: "inline-flex", borderRadius: 4 }}>
      <img src="/logo.png" alt="IB Sobayo, home" width={30} height={30} style={{ display: "block", borderRadius: 4 }} />
    </Link>
  );
}
