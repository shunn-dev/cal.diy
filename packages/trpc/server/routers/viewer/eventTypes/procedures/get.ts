
import authedProcedure from "~/server/procedures/authedProcedure";
import { ZGetInputSchema } from "../get.schema";

export const get = authedProcedure.input(ZGetInputSchema).query(async ({ ctx, input }) => {
    const handler = (await import("../get.handler")).getHandler;

    return handler({
      ctx,
      input,
    });
  });
