import { ReoccurrenceType } from "../prisma/generated/prisma";

export const defaultCreatedFrequencies = [
  {
    name: "Once",
    reoccurrence: 1,
    reoccurrenceType: null,
  },
  {
    name: "Once a week",
    reoccurrence: 1,
    reoccurrenceType: ReoccurrenceType.WEEK,
  },
  {
    name: "Every 2 weeks",
    reoccurrence: 2,
    reoccurrenceType: ReoccurrenceType.WEEK,
  },
  {
    name: "Once a month",
    reoccurrence: 1,
    reoccurrenceType: ReoccurrenceType.MONTH,
  },
];
