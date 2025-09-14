import { faChevronDown } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  Disclosure as HDisclosure,
  DisclosureButton as HDisclosureButton,
  DisclosurePanel as HDisclosurePanel,
  Transition
} from '@headlessui/react';

interface DisclosureProps {
  defaultOpen?: boolean;
  titleComponent: React.ReactNode;
  children: React.ReactNode;
}

export const Disclosure = ({
  titleComponent,
  children,
  defaultOpen = false
}: DisclosureProps) => {
  return (
    <HDisclosure as="div" defaultOpen={defaultOpen}>
      <HDisclosureButton
        as="div"
        className="bg-secondary ui-open:rounded-t-lg ui-open:border-b-2 ui-open:border-b-slate-200 ui-not-open:rounded-lg flex items-center justify-between gap-4 px-6 py-4 shadow-md focus:outline-hidden"
      >
        {titleComponent}
        <FontAwesomeIcon
          icon={faChevronDown}
          className="text-accent-foreground ui-open:rotate-180 h-5 w-5 transform hover:cursor-pointer"
        />
      </HDisclosureButton>
      <Transition
        enter="transition duration-100 ease-out"
        enterFrom="transform scale-95 opacity-0"
        enterTo="transform scale-100 opacity-100"
        leave="transition duration-75 ease-out"
        leaveFrom="transform scale-100 opacity-100"
        leaveTo="transform scale-95 opacity-0"
      >
        <HDisclosurePanel
          className="bg-secondary ui-open:rounded-b-lg flex items-center justify-between px-5 py-4 shadow-md focus:outline-hidden"
          // "ui-open:border-t-2 ui-open:border-t-slate-400"
        >
          {children}
        </HDisclosurePanel>
      </Transition>
    </HDisclosure>
  );
};
