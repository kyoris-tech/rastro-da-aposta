import Link from 'next/link';
import { memo } from 'react';
import { Container, TrailMark } from '@rastro/ui';
import { COMPANY_URL, LAYOUT_LABELS, SUPPORT_PHONE_HREF } from './labels';
import { FOOTER_COLUMNS, type NavItem } from './navigation';

const FOOTER_MARK_SIZE = 22;
const INVERSE_LINK = 'font-semibold text-inverse-ink hover:text-inverse-ink';

interface FooterColumnProps {
  items: NavItem[];
}

const FooterColumn = memo(function FooterColumn({ items }: FooterColumnProps) {
  return (
    <ul className="m-0 flex list-none flex-col gap-3 p-0">
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className="text-sm font-medium text-inverse-muted no-underline transition-colors duration-300 hover:text-inverse-ink"
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
});

function SiteFooterComponent() {
  const { footer } = LAYOUT_LABELS;

  return (
    <footer className="bg-inverse-bg py-14 text-inverse-muted md:py-16">
      <Container>
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <p className="m-0 flex items-center gap-2.5 text-sm font-semibold text-inverse-ink">
              <TrailMark size={FOOTER_MARK_SIZE} />
              {footer.copyright(new Date().getFullYear())}
            </p>
            <p className="m-0 mt-2 text-sm">{footer.disclaimer}</p>
          </div>

          <nav aria-label={LAYOUT_LABELS.footerNav} className="flex gap-12 sm:gap-16">
            {FOOTER_COLUMNS.map((column) => (
              <FooterColumn key={column[0]?.href} items={column} />
            ))}
          </nav>
        </div>

        <div className="my-8 border-t border-inverse-border" />

        <div className="flex flex-col gap-2 text-xs sm:flex-row sm:items-center sm:justify-between">
          <span>
            {footer.supportBefore}
            <a href={SUPPORT_PHONE_HREF} className={INVERSE_LINK}>
              {footer.supportLink}
            </a>
            {footer.supportAfter}
          </span>
          <span>
            {footer.builtBy}
            <a
              href={COMPANY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={INVERSE_LINK}
            >
              {footer.company}
            </a>
          </span>
        </div>
      </Container>
    </footer>
  );
}

export const SiteFooter = memo(SiteFooterComponent);
