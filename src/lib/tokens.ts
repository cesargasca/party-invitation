import { randomBytes } from "node:crypto";

export function generateInvitationToken() {
  return randomBytes(18).toString("base64url");
}
