import { Fragment, memo } from 'react';
import { parseInline } from '../lib/parse-inline';

export interface InlineTextProps {
  text: string;
}

function InlineTextComponent({ text }: InlineTextProps) {
  return (
    <>
      {parseInline(text).map((segment, index) =>
        segment.strong ? (
          <strong key={index} className="font-semibold text-ink">
            {segment.text}
          </strong>
        ) : (
          <Fragment key={index}>{segment.text}</Fragment>
        ),
      )}
    </>
  );
}

export const InlineText = memo(InlineTextComponent);
