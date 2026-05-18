import { getLocationGroupedOptions } from "@calcom/app-store/server";
import { getTranslation } from "@calcom/i18n/server";
import type { TrpcSessionUser } from "@calcom/trpc/server/types";


type LocationOptionsOptions = {
  ctx: {
    user: NonNullable<TrpcSessionUser>;
  };
};

export const locationOptionsHandler = async ({ ctx }: LocationOptionsOptions) => {
  const t = await getTranslation(ctx.user.locale ?? "en", "common");

  const locationOptions = await getLocationGroupedOptions({ userId: ctx.user.id }, t);
  // If it is a team event then move the "use host location" option to top

  return locationOptions;
};
