export default function Arrow({ external = false }: { external?: boolean }) {
  return external ? (
    <svg className="arrow" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M6 14 14 6M7 6h7v7" stroke="currentColor" strokeWidth="2" /></svg>
  ) : (
    <svg className="arrow" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3 10h13M11 5l5 5-5 5" stroke="currentColor" strokeWidth="2" /></svg>
  );
}
