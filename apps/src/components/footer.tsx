import { ArrowUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-x-8 gap-y-2 px-5 py-8 text-[15px] text-paper-mute md:px-10">
      <p>© 2026 Sujal Gupta, Kathmandu, Nepal</p>
      <a href="#top" className="inline-flex min-h-11 items-center gap-2 text-paper transition-colors duration-200 hover:text-signal">
        Back to top
        <ArrowUp size={16} aria-hidden="true" />
      </a>
    </footer>
  );
}
