'use client';

import type { AnchorHTMLAttributes, MouseEvent } from 'react';

/** Troca a URL sem nova ida ao servidor: os dados vêm do cache do React Query. */
export function pushUrl(href: string): void {
  window.history.pushState(null, '', href);
}

export function ClientLink({
  href,
  onClick,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    pushUrl(href);
  }
  return <a href={href} onClick={handleClick} {...props} />;
}
