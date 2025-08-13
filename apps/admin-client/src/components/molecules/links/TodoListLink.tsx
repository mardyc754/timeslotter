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
      className="hover:bg-accent/50 flex items-center items-start gap-3 rounded-lg border p-3 has-aria-checked:border-blue-600 has-aria-checked:bg-blue-50 dark:has-aria-checked:border-blue-900 dark:has-aria-checked:bg-blue-950"
    >
      <div className="flex">
        <TodoStatusIndicator status={status} />
      </div>
      <div className="grid gap-1.5 font-normal">
        <p className="text-sm leading-none font-medium">{title}</p>
        <p className="text-muted-foreground text-sm">{description}</p>
      </div>
    </Link>
  );
};
