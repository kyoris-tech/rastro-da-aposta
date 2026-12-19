'use client';

import { forwardRef, memo } from 'react';
import { CloseIcon, MenuIcon } from '@rastro/ui';
import { LAYOUT_LABELS } from '../labels';

const MENU_ICON_SIZE = 20;

export interface MenuButtonProps {
  open: boolean;
  controls: string;
  onToggle: () => void;
}

const MenuButtonComponent = forwardRef<HTMLButtonElement, MenuButtonProps>(function MenuButton(
  { open, controls, onToggle },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      aria-label={open ? LAYOUT_LABELS.closeMenu : LAYOUT_LABELS.openMenu}
      aria-expanded={open}
      aria-controls={controls}
      onClick={onToggle}
      className="inline-flex size-target flex-none cursor-pointer items-center justify-center rounded-full text-ink transition-[background-color,transform] duration-200 hover:bg-surface-2 active:scale-90 lg:hidden"
    >
      <span key={open ? 'close' : 'menu'} className="animate-pop-in">
        {open ? <CloseIcon size={MENU_ICON_SIZE} /> : <MenuIcon size={MENU_ICON_SIZE} />}
      </span>
    </button>
  );
});

export const MenuButton = memo(MenuButtonComponent);
