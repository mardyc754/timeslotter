import Link from 'next/link';

import { TodoStatusIndicator } from '../status-indicators/TodoStatusIndicator';

type TodoLinkProps = {
  href: string;
  title: string;
  description: string;
  status?: 'todo' | 'done' | 'unknown';
};

export const TodoListLink = ({
  href,
  title,
  description,
  status
}: TodoLinkProps) => {
  return (
    <Link
      href={href}
      className="flex items-start items-center gap-3 rounded-lg border p-3 hover:bg-accent/50 has-[[aria-checked=true]]:border-blue-600 has-[[aria-checked=true]]:bg-blue-50 dark:has-[[aria-checked=true]]:border-blue-900 dark:has-[[aria-checked=true]]:bg-blue-950"
    >
      <div className="flex">
        <TodoStatusIndicator status={status} />
      </div>
      <div className="grid gap-1.5 font-normal">
        <p className="text-sm font-medium leading-none">{title}</p>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </Link>
  );
};
