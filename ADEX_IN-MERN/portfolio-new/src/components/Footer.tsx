import { copy } from '../data/mockData';
import { useClock } from '../hooks/useClock';

interface FooterProps {
  readonly location: string;
  readonly tagline: string;
}

export function Footer({ location, tagline }: FooterProps) {
  const time = useClock();

  return (
    <footer>
      <div className="wrap">
        <span>{location} · <time>{time}</time> IST</span>
        <span>{tagline}</span>
        <a className="to-top" href="#top">{copy.backToTop} <span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  );
}
