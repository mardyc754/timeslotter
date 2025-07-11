import clsx from 'clsx';

type StatusIndicatorProps<T extends string> = {
  status: T;
  statusSource: Map<T, { label: string; style: string }>;
};

export const StatusIndicator = <T extends string>({
  status,
  statusSource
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
