import { faCheck, faChevronDown } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Listbox, Transition } from '@headlessui/react';
import clsx from 'clsx';
import { Fragment } from 'react';

type DropdownOption<T> = { id: T; name: string };

export type DropdownProps<T> = {
  options: DropdownOption<T>[];
  value: DropdownOption<T> | undefined;
  className?: string;
  onChange: (value: DropdownOption<T>) => void;
};

export const Dropdown = <T,>({
  options,
  value,
  onChange,
  className = ''
}: DropdownProps<T>) => {
  return (
    <div className={`w-60 ${className}`}>
      <Listbox value={value} onChange={onChange}>
        <div className="relative mt-1">
          {/* <Listbox.Button className="relative w-full cursor-default rounded-lg bg-secondary py-2 pl-3 pr-10 text-left shadow-md focus:outline-hidden focus-visible:border-indigo-500 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-opacity-75 focus-visible:ring-offset-2 focus-visible:ring-offset-orange-300 sm:text-sm"> */}
          <Listbox.Button className="border-muted bg-secondary focus-visible:ring-opacity-75 relative w-full cursor-default rounded-lg border-2 p-2 py-2 pr-10 pl-3 text-left shadow-md shadow-xs focus:outline-hidden focus-visible:border-indigo-500 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-orange-300 sm:text-sm">
            <span className="block truncate">{value?.name}</span>
            <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
              <FontAwesomeIcon
                icon={faChevronDown}
                className="h-5 w-5 text-gray-400"
                aria-hidden="true"
              />
            </span>
          </Listbox.Button>
          <Transition
            as={Fragment}
            leave="transition ease-in duration-100"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <Listbox.Options className="bg-secondary ring-opacity-5 absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md py-1 text-base shadow-lg ring-1 ring-black focus:outline-hidden sm:text-sm">
              {options.map((option, personIdx) => (
                <Listbox.Option
                  key={personIdx}
                  className={clsx(
                    'relative cursor-default py-2 pr-4 pl-10 select-none',
                    'ui-active:bg-cyan-100 ui-active:text-cyan-900',
                    'text-gray-900'
                  )}
                  value={option}
                >
                  {({ selected }) => (
                    <>
                      <span
                        className={
                          'ui-selected:font-medium block truncate font-normal'
                        }
                      >
                        {option.name}
                      </span>
                      {selected ? (
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-cyan-600">
                          <FontAwesomeIcon
                            icon={faCheck}
                            className="h-5 w-5"
                            aria-hidden="true"
                          />
                        </span>
                      ) : null}
                    </>
                  )}
                </Listbox.Option>
              ))}
            </Listbox.Options>
          </Transition>
        </div>
      </Listbox>
    </div>
  );
};
