import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@timeslotter/ui/components/ui/dropdown-menu';
import { CodeIcon } from 'lucide-react';

import { Button } from '@/components/atoms/buttons/Button';
import {
  TextArea,
  type TextAreaProps
} from '@/components/molecules/form-fields/TextArea';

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
            <Button variant="secondary">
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
