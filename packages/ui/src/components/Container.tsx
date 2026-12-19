import { memo, type HTMLAttributes } from 'react';
import { cn } from '../lib/cn.js';

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  className?: string;
}

function ContainerComponent({ className, ...props }: ContainerProps) {
  return <div className={cn('mx-auto w-full max-w-page px-6', className)} {...props} />;
}

export const Container = memo(ContainerComponent);
