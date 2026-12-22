
import type { BetterAuthClientPlugin, BetterAuthPlugin } from "better-auth";
import { createAuthEndpoint } from "better-auth/api";
import { z } from "zod";

export const getUserPlugin = () =>
  ({
    id: "get-user",
    endpoints: {
        getUser: createAuthEndpoint(
            "/get-user",
            {
                method: "GET",
                query: z.object({
                    id: z.string(),
                }),
            },
            async (ctx): Promise<{name: string, image: string | null | undefined, bio: string} | null> => {
                const user = await ctx.context.internalAdapter.findUserById(
                    ctx.query.id,
                );

                if (user) {
                    return ctx.json({
                        id: user.id,
                        name: user.name,
                        image: user.image,
                        // @ts-ignore
                        bio: user.bio
                    });
                } else {
                    return null
                }
            },
        ),
    },
}) satisfies BetterAuthPlugin;

export const getUserClient = () =>
({
    id: "get-user",
    $InferServerPlugin: {} as ReturnType<typeof getUserPlugin>,
}) satisfies BetterAuthClientPlugin;
