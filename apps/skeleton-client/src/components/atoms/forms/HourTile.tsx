import { extractHourStringFromDate } from '@timeslotter/date-utils';

import { MediumTypography } from '../typography/regular-text';

type HourTileProps = {
  value: string;
  selected?: boolean;
  available?: boolean;
  disabled?: boolean;
  included?: boolean;
  onSelect: (value: string) => void;
};

const getHourTileStyle = (
  selected: boolean,
  disabled: boolean,
  available: boolean,
  included: boolean
) => {
  if (disabled) {
    // disabled hour tile is lighter than enabled
    return available ? 'bg-accent-foreground' : 'bg-muted-foreground';
  }

  if (available) {
    if (selected) {
      return 'bg-accent';
    }

    if (included) {
      return 'bg-primary';
    }

    return 'bg-secondary';
  }

  // if the hour is inavailable
  return 'bg-muted-400';
};

/**
 * Simple hour tile component
 * It probably will be using dayjs: https://www.npmjs.com/package/dayjs
 */
const HourTile = ({
  value,
  onSelect,
  available = false,
  selected = false,
  disabled = false,
  included = false
}: HourTileProps) => {
  const hourTileBackgroundStyle = getHourTileStyle(
    selected,
    disabled,
    available,
    included
  );

  const cursorStyle =
    !disabled && available ? 'cursor-pointer' : 'cursor-default';

  const onClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (disabled || !available) {
      return;
    }

    onSelect(e.currentTarget.getAttribute('data-value')!);
  };

  return (
    <div
      role="radio"
      onClick={onClick}
      data-value={value}
      className={`flex items-center justify-center px-4 py-2 ${hourTileBackgroundStyle} ${cursorStyle}`}
      aria-checked={selected}
    >
      <MediumTypography
        className={`font-emphasize ${
          selected && !disabled ? 'text-slate-100' : 'text-black'
        }`}
      >
        {extractHourStringFromDate(value)}
      </MediumTypography>
    </div>
  );
};

export default HourTile;
