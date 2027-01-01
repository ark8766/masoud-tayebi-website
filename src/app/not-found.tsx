import Link from "next/link";

export default function NotFound() {
  return (
    <div style={{ padding: "4rem 1rem", textAlign: "center", color: "#f5f5f5" }}>
      <h1>404</h1>
      <p>صفحه مورد نظر یافت نشد.</p>
      <Link href="/fa" style={{ color: "#d4af37", textDecoration: "underline" }}>
        بازگشت به صفحه اصلی
      </Link>
    </div>
  );
}
