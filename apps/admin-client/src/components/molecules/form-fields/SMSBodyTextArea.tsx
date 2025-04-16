import { CodeIcon, StarIcon } from 'lucide-react';

import { cn } from '@/lib/shadcn';

import { Button } from '@/components/atoms/buttons';
import TextArea, {
  type TextAreaProps
} from '@/components/molecules/form-fields/TextArea';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';

type TextAreaButtonData = {
  label: string;
  onClick: (e: React.MouseEvent<HTMLDivElement>) => void;
};
type TextAreaWithButtonsProps = Omit<TextAreaProps, 'middleContent'> & {
  buttonData?: TextAreaButtonData[];
};

export const SMSBodyTextArea = ({
  buttonData,
  ...props
}: TextAreaWithButtonsProps) => {
  return (
    <TextArea
      {...props}
      middleContent={
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button>
              <CodeIcon /> Select variable
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="max-h-[40vh] overflow-y-auto">
            {buttonData?.map((button, index) => (
              <DropdownMenuItem
                key={`${props.name}-${index}`}
                onClick={button.onClick}
                className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                {button.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      }
    />
  );
};
