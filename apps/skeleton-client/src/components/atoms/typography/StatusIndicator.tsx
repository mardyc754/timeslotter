import clsx from 'clsx';

type StatusIndicatorProps<T extends string> = {
  status: T;
  statusSource: Map<T, { label: string; style: string }>;
  component?: 'div' | 'span' | 'p';
};

const StatusIndicator = <T extends string>({
  status,
  statusSource,
  component = 'span'
}: StatusIndicatorProps<T>) => {
  const statusData = statusSource.get(status);

  return (
    <span
      className={clsx(statusData?.style, 'font-emphasize text-lg font-bold')}
    >
      {statusData?.label ?? 'Unknown'}
    </span>
  );
};

export default StatusIndicator;
