import getParsedAppKeysFromSlug from "@calcom/app-store/_utils/getParsedAppKeysFromSlug";
import { appKeysSchema } from "@calcom/app-store/stripepayment/zod";

export const getStripeAppKeys = () => getParsedAppKeysFromSlug("stripe", appKeysSchema);
