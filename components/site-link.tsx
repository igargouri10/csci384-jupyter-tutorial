import type { AnchorHTMLAttributes } from 'react';

declare const __SITE_BASE_PATH__: string;

// Static hosting needs normal document navigation, not the framework's RSC router.
export default function SiteLink({ href = '/', ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const internal = href.startsWith('/') && !href.startsWith('//');
  const destination = internal
    ? `${__SITE_BASE_PATH__}${href === '/' ? '/' : `${href.replace(/\/$/, '')}/`}`
    : href;
  return <a {...props} href={destination} />;
}
