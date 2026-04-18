import type { NextApiRequest } from "next";

import type { BookingToDelete } from "../getBookingToDelete";

export type AppRouterRequest = { appDirRequestBody: unknown };
export type CustomRequest = (NextApiRequest | AppRouterRequest) & {
  userId?: number;
  bookingToDelete?: BookingToDelete;
};
