import { Snowflake } from 'lucide-react';

export default function Logo({ onClick }) {
  return (
    <a href="#top" className="logo" aria-label="Quetta Ice Depot — back to top" onClick={onClick}>
      <span className="logo__mark" aria-hidden="true">
        <Snowflake size={22} strokeWidth={2.6} />
      </span>
      <span className="logo__text">
        <strong>Quetta</strong>
        <span>Ice Depot</span>
      </span>
    </a>
  );
}
