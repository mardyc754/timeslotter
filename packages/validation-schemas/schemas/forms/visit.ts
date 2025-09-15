import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { ReservationStatus } from "../../types/enums";
import { ISOString } from "../common";

export const visitPartCreationData = z.object({
  employeeId: z.number().int(),
  serviceId: z.number().int(),
  numberOfUnits: z.number().int(),
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
  cost: z.number(),
});

export type VisitPartCreationData = z.infer<typeof visitPartCreationData>;

export const statusChangeSchema = z.object({
  status: z.nativeEnum(ReservationStatus),
  employeeId: z.number().int(),
});

export type StatusChangeData = z.infer<typeof statusChangeSchema>;

export const changeVisitDataSchema = z.object({
  startDate: z.date({
    required_error: "Select a date",
    invalid_type_error: "Select a date",
  }),
  hourDate: z.date({
    required_error: "Select an hour",
    invalid_type_error: "Select an hour",
  }),
});

export type ChangeVisitData = z.infer<typeof changeVisitDataSchema>;

export const changeVisitDataResolver = zodResolver(changeVisitDataSchema);

export const backendChangeVisitDataSchema = z.object({
  // id: z.number(),
  startDate: ISOString,
});

export type BackendChangeVisitData = z.infer<
  typeof backendChangeVisitDataSchema
>;
