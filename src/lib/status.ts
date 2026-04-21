export type StoredRsvpStatus = "pending" | "confirmed" | "declined";
export type EffectiveRsvpStatus = StoredRsvpStatus | "ignored";

type GetEffectiveRsvpStatusInput = {
  status: StoredRsvpStatus;
  rsvpDeadlineAt: Date;
  now?: Date;
};

export function getEffectiveRsvpStatus({
  status,
  rsvpDeadlineAt,
  now = new Date(),
}: GetEffectiveRsvpStatusInput): EffectiveRsvpStatus {
  if (status !== "pending") {
    return status;
  }

  return now >= rsvpDeadlineAt ? "ignored" : "pending";
}

export function isRsvpClosed(rsvpDeadlineAt: Date, now = new Date()) {
  return now >= rsvpDeadlineAt;
}

