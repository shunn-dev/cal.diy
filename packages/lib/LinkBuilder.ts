export interface LinkParams {
  uid: string;
  bookerUrl: string;
  slug?: string;
  username?: string;
  teamId?: number;
  seatReferenceUid?: string;
  isRecurring?: boolean;
}

export interface CancelLinkParams extends LinkParams {
  cancelledBy?: string | null;
}

export interface RescheduleLinkParams extends LinkParams {
  rescheduledBy?: string | null;
  allowRescheduleForCancelledBooking?: boolean;
}

export function buildCancelLink({
  bookerUrl,
  uid,
  cancelledBy,
  isRecurring,
}: {
  bookerUrl: string;
  uid: string | null | undefined;
  cancelledBy?: string | null;
  isRecurring?: boolean;
}): string {
  const cancelLink = new URL(`${bookerUrl}/booking/${uid}`);
  cancelLink.searchParams.append("cancel", "true");
  cancelLink.searchParams.append("allRemainingBookings", String(!!isRecurring));
  if (cancelledBy) {
    cancelLink.searchParams.append("cancelledBy", cancelledBy);
  }
  return cancelLink.toString();
}

export function buildRescheduleLink({
  bookerUrl,
  uid,
  rescheduledBy,
  allowRescheduleForCancelledBooking,
}: {
  bookerUrl: string;
  uid: string | null | undefined;
  rescheduledBy?: string | null;
  allowRescheduleForCancelledBooking?: boolean;
}): string {
  const url = new URL(`${bookerUrl}/reschedule/${uid}`);

  if (allowRescheduleForCancelledBooking) {
    url.searchParams.append("allowRescheduleForCancelledBooking", "true");
  }
  if (rescheduledBy) {
    url.searchParams.append("rescheduledBy", rescheduledBy);
  }

  return url.toString();
}
