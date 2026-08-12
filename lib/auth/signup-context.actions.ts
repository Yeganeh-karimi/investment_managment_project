"use server";

import { getSignupContext } from "./signup-context";

export async function getSignupContextAction() {
  return getSignupContext();
}
