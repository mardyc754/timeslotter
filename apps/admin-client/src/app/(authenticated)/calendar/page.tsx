import { HydrationBoundary } from '@tanstack/react-query';

import { fetchCompanyData } from '@/server/prefetchCompanyData';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { AdminScheduler, Scheduler } from '@/components/organisms/scheduler';
import { VisitEvent } from '@/components/organisms/scheduler/Scheduler';

import { UserRole } from '@/types/enums';

const visitEvents: VisitEvent[] = [
  {
    title: 'Spotkanie z klientem A',
    start: new Date(2024, 10, 25, 10, 0),
    end: new Date(2024, 10, 25, 11, 0),
    allDay: false,
    resource: {
      visitId: 1,
      serviceFullName: 'Konsultacja biznesowa',
      reservationName: 'Jan Kowalski',
      groupId: 101
    }
  },
  {
    title: 'Wizyta kontrolna - grupa B',
    start: new Date(2024, 10, 26, 14, 0),
    end: new Date(2024, 10, 26, 15, 30),
    allDay: false,
    resource: {
      visitId: 2,
      serviceFullName: 'Usługa medyczna',
      groupId: 102
    }
  },
  {
    title: 'Warsztaty online',
    start: new Date(2024, 10, 27, 9, 0),
    end: new Date(2024, 10, 27, 12, 0),
    allDay: false,
    resource: {
      visitId: 3,
      serviceFullName: 'Szkolenie techniczne',
      reservationName: 'Grupa szkoleniowa C',
      groupId: 103
    }
  },
  {
    title: 'Konsultacja indywidualna',
    start: new Date(2024, 10, 28, 16, 0),
    end: new Date(2024, 10, 28, 17, 0),
    allDay: false,
    resource: {
      visitId: 4,
      serviceFullName: 'Doradztwo prawne',
      reservationName: 'Anna Nowak',
      groupId: 104
    }
  },
  {
    title: 'Spotkanie projektowe',
    start: new Date(2024, 10, 29, 13, 0),
    end: new Date(2024, 10, 29, 15, 0),
    allDay: false,
    resource: {
      visitId: 5,
      serviceFullName: 'Zarządzanie projektami',
      reservationName: 'Zespół D',
      groupId: 105
    }
  },
  {
    title: 'Wizyta doradcza',
    start: new Date(2024, 10, 30, 11, 0),
    end: new Date(2024, 10, 30, 12, 0),
    allDay: false,
    resource: {
      visitId: 6,
      serviceFullName: 'Audyt finansowy',
      groupId: 106
    }
  },
  {
    title: 'Webinar edukacyjny',
    start: new Date(2024, 11, 1, 18, 0),
    end: new Date(2024, 11, 1, 19, 0),
    allDay: false,
    resource: {
      visitId: 7,
      serviceFullName: 'Edukacja online',
      groupId: 107
    }
  },
  {
    title: 'Spotkanie mentoringowe',
    start: new Date(2024, 11, 2, 10, 0),
    end: new Date(2024, 11, 2, 11, 30),
    allDay: false,
    resource: {
      visitId: 8,
      serviceFullName: 'Rozwój kariery',
      reservationName: 'Marek Wiśniewski',
      groupId: 108
    }
  },
  {
    title: 'Sesja zdjęciowa',
    start: new Date(2024, 11, 3, 14, 0),
    end: new Date(2024, 11, 3, 16, 0),
    allDay: false,
    resource: {
      visitId: 9,
      serviceFullName: 'Fotografia profesjonalna',
      groupId: 109
    }
  },
  {
    title: 'Warsztaty artystyczne',
    start: new Date(2024, 11, 4, 9, 30),
    end: new Date(2024, 11, 4, 12, 30),
    allDay: false,
    resource: {
      visitId: 10,
      serviceFullName: 'Kreatywne zajęcia',
      reservationName: 'Grupa artystyczna F',
      groupId: 110
    }
  }
];

export default async function CalendarPage() {
  return (
    // <HydrationBoundary state={state.dehydratedState}>
    <WrapperWithHeading title="Calendar">
      {/* TODO: Replace with admin scheduler when authorization will be done on backend */}
      <Scheduler events={visitEvents} userRole="client" />
      {/* <AdminScheduler events={visitEvents} userRole={UserRole.ADMIN} /> */}
    </WrapperWithHeading>
    // </HydrationBoundary>
  );
}
