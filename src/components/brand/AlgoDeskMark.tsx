import type { SVGProps } from 'react';

export const PK_MARK_PATHS = [
  'M14 14 H36 C49 14 57 22 57 34.5 C57 47 49 55 36 55 H23.5 V86 H14 Z M23.5 23.5 V45.5 H35.5 C43.5 45.5 47.5 41 47.5 34.5 C47.5 28 43.5 23.5 35.5 23.5 Z',
  'M46 57.5 C50 56 53 53 55 50 V86 H46 Z',
  'M55 44 L76.5 14 H88 L55 59 Z',
  'M60 55 L66 47.5 L88 86 H77 Z',
] as const;

interface Props extends Omit<SVGProps<SVGSVGElement>, 'children'> {
  size?: number;
  slashColor?: string;
}

/** Exact vector PK monogram extracted from PK AlgoDesk Options Terminal/src/lib/brand/logo.ts */
export default function AlgoDeskMark({ size = 28, slashColor = '#E85D22', className = '', ...rest }: Props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      {...rest}
    >
      <path d={PK_MARK_PATHS[0]} />
      <path d={PK_MARK_PATHS[1]} />
      <path d={PK_MARK_PATHS[2]} fill={slashColor} />
      <path d={PK_MARK_PATHS[3]} />
    </svg>
  );
}
