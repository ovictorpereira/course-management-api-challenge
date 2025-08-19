import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { db } from "../database/client.ts";
import { courses } from "../database/schema.ts";
import { z } from "zod";
import { eq } from "drizzle-orm";
import { checkRequestJWT } from "./hooks/check-request-jwt.ts";
import { getAuthenticatedUserFromRequest } from "../utils/get-authenticated-users-from-request.ts";

export const getCourseByIdRoute: FastifyPluginAsyncZod = async (server) => {
  server.get(
    "/courses/:id",
    {
      preHandler: [checkRequestJWT],
      schema: {
        params: z.object({
          id: z.uuid(),
        }),
        tags: ["courses"],
        summary: "Get a course by ID",
        response: {
          200: z.object({
            course: z.object({
              id: z.uuid(),
              title: z.string().min(5),
              description: z.string().nullable(),
            }),
          }),
          404: z.null(),
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;
      const course = await db.select().from(courses).where(eq(courses.id, id));
      if (course.length > 0) {
        return reply.send({ course: course[0] });
      }
      return reply.status(404).send();
    }
  );
};
