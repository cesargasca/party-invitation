import { isRsvpClosed } from "@/lib/status";

export function canSubmitRsvp(deadline: Date, now = new Date()) {
  return !isRsvpClosed(deadline, now);
}

export function validateAttendeeCounts(input: {
  adultsCount: number;
  childrenCount: number;
  maxAdults: number;
  maxChildren: number;
}) {
  const { adultsCount, childrenCount, maxAdults, maxChildren } = input;

  if (adultsCount < 0 || childrenCount < 0) {
    return { valid: false, message: "Los asistentes no pueden ser negativos." };
  }

  if (adultsCount === 0 && childrenCount === 0) {
    return {
      valid: false,
      message: "Debes indicar al menos un asistente para confirmar.",
    };
  }

  if (adultsCount > maxAdults) {
    return {
      valid: false,
      message: `El maximo de adultos permitidos es ${maxAdults}.`,
    };
  }

  if (childrenCount > maxChildren) {
    return {
      valid: false,
      message: `El maximo de ninos permitidos es ${maxChildren}.`,
    };
  }

  return { valid: true, message: null };
}

