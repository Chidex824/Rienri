import './BrandLogo.css';

export default function BrandLogo({ className = '' }) {
  return (
    <span className={`brand-logo ${className}`.trim()}>
      <svg className="brand-logo-mark" viewBox="0 0 40 40" aria-hidden="true">
        <path d="M9 15h22l-2.2 17H11.2L9 15Z" fill="currentColor" />
        <path d="M14 15a6 6 0 0 1 12 0" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <path d="M20 6c-4 0-6 2-6 5 4 0 6-2 6-5Z" fill="#4b9b50" />
        <path d="M20 11V8" fill="none" stroke="#4b9b50" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M15 20v7m5-7v7m5-7v7" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <span className="brand-logo-name">Rienri</span>
    </span>
  );
}
