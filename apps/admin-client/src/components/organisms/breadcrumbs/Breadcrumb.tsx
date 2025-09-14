'use client';

import {
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Breadcrumb as ShadcnBreadcumb
} from '@timeslotter/ui/components/ui/breadcrumb';
import { usePathname } from 'next/navigation';
import React from 'react';

import { kebabToTitle } from '@/utils/stringUtils';

export const Breadcrumb = () => {
  const paths = usePathname();
  const pathNames = paths.split('/').filter((path) => path);

  return (
    <ShadcnBreadcumb>
      <BreadcrumbList>
        <BreadcrumbItem className="hidden md:block">
          <BreadcrumbLink href={'/'}>Home</BreadcrumbLink>
        </BreadcrumbItem>
        {pathNames.length > 0 && (
          <BreadcrumbSeparator className="hidden md:block" />
        )}
        {pathNames.map((link, index) => {
          const href = `/${pathNames.slice(0, index + 1).join('/')}`;
          return (
            <React.Fragment key={index}>
              <BreadcrumbItem className="hidden md:block">
                {index === pathNames.length - 1 ? (
                  <BreadcrumbPage>{kebabToTitle(link)}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink href={href}>
                    {kebabToTitle(link)}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {pathNames.length !== index + 1 && (
                <BreadcrumbSeparator className="hidden md:block" />
              )}
            </React.Fragment>
          );
        })}
      </BreadcrumbList>
    </ShadcnBreadcumb>
  );
};
