/**
 * Public customer portal destinations.
 * Update these values here when the portal routes change.
 * The portal currently does not expose a verified account recovery route.
 */
const portalBaseUrl = "https://online.zebrawallet.org";

export const portalLinks = {
  signUp: `${portalBaseUrl}/signup`,
  login: `${portalBaseUrl}/`,
  accountRecovery: null as string | null,
} as const;
