export default function Logo({ className = 'h-9 w-9' }) {
  return (
    <svg className={className} viewBox="0 0 64 64" role="img" aria-label="Logo Lecturas para Todos">
      <rect width="64" height="64" rx="14" fill="#186354" />
      <path d="M14 18c6-2 12-1 18 3v26c-6-4-12-5-18-3z" fill="#fbbf24" />
      <path d="M50 18c-6-2-12-1-18 3v26c6-4 12-5 18-3z" fill="#fef3c7" />
    </svg>
  );
}
