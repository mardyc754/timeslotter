import { render } from "@react-email/components";
import { JSX } from "react";
import {
  ReservationCreated,
  ReservationConfirmed,
  ReservationCancelled,
  VisitStatusChanged,
  VisitDataChanged,
  VisitCancelled,
  VisitPartCancelled,
  ReservationPaid,
  VisitPaid,
} from "../emails";
import { notificationEventType } from "../utils/constants";

export async function getEmailPreview(notificationEvent: string) {
  const notificationEventMap = new Map<string, JSX.Element>([
    [
      notificationEventType.RESERVATION_CREATED,
      ReservationCreated(ReservationCreated.PreviewProps),
    ],
    [
      notificationEventType.RESERVATION_PAID,
      ReservationPaid(ReservationPaid.PreviewProps),
    ],
    [notificationEventType.VISIT_PAID, VisitPaid(VisitPaid.PreviewProps)],
    [
      notificationEventType.RESERVATION_CONFIRMED,
      ReservationConfirmed(ReservationConfirmed.PreviewProps),
    ],
    [
      notificationEventType.RESERVATION_CANCELLED,
      ReservationCancelled(ReservationCancelled.PreviewProps),
    ],
    [
      notificationEventType.VISIT_STATUS_CHANGED,
      VisitStatusChanged(VisitStatusChanged.PreviewProps),
    ],
    [
      notificationEventType.VISIT_DATA_CHANGED,
      VisitDataChanged(VisitDataChanged.PreviewProps),
    ],
    [
      notificationEventType.VISIT_CANCELLED,
      VisitCancelled(VisitCancelled.PreviewProps),
    ],
    [
      notificationEventType.VISIT_PART_CANCELLED,
      VisitPartCancelled(VisitPartCancelled.PreviewProps),
    ],
  ]);

  const Component = notificationEventMap.get(notificationEvent);

  if (!Component) {
    throw new Error("Unknown notification event type");
  }

  return await render(Component);
}
