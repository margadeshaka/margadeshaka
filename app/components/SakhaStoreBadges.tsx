import { sakhaStore } from '../lib/company';
import { Apple, GooglePlay } from './icons';

function StoreBadge({
  href,
  icon,
  kicker,
  name,
  variant,
}: {
  href: string;
  icon: React.ReactNode;
  kicker: string;
  name: string;
  /** 'play' sets the caps-and-tracking kicker Google's badge uses. */
  variant?: 'play';
}) {
  const live = !!href;
  const inner = (
    <>
      <span className="store-badge-icon">{icon}</span>
      <span className="store-badge-text">
        <span className="store-badge-kicker">{live ? kicker : 'Coming soon to'}</span>
        <span className="store-badge-name">{name}</span>
      </span>
    </>
  );
  // The variant only styles the live badge; `is-soon` keeps the handoff's look.
  const cls = ['store-badge', variant === 'play' && 'store-badge--play']
    .filter(Boolean)
    .join(' ');
  if (!live) {
    return (
      <span className="store-badge is-soon" aria-disabled="true">
        {inner}
      </span>
    );
  }
  return (
    <a className={cls} href={href} target="_blank" rel="noopener noreferrer">
      {inner}
    </a>
  );
}

/**
 * The two store badges, side by side. Used in the download modal and on the
 * home page, so both stores are one tap away on any device.
 */
export default function SakhaStoreBadges({ className }: { className?: string }) {
  return (
    <div className={['sakha-modal-badges', className].filter(Boolean).join(' ')}>
      <StoreBadge href={sakhaStore.appStore} icon={<Apple />} kicker="Download on the" name="App Store" />
      <StoreBadge
        href={sakhaStore.playStore}
        icon={<GooglePlay />}
        kicker="Get it on"
        name="Google Play"
        variant="play"
      />
    </div>
  );
}
