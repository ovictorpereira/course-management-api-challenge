import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { db } from "../database/client.ts";
import { courses } from "../database/schema.ts";
import { z } from "zod";
import { checkRequestJWT } from "./hooks/check-request-jwt.ts";
import { checkUserRole } from "./hooks/check-user-role.ts";
import { eq } from "drizzle-orm";

export const createCourseRoute: FastifyPluginAsyncZod = async (server) => {
  server.post(
    "/courses",
    {
      preHandler: [checkRequestJWT, checkUserRole("manager")],
      schema: {
        tags: ["courses"],
        summary: "Create a new course",
        description: "This route allows you to create a new course.",
        body: z.object({
          title: z.string().min(5, "Title must be at least 5 characters long"),
        }),
        response: {
          201: z
            .object({
              courseId: z.uuid(),
            })
            .describe("The ID of the created course"),
          409: z
            .object({
              message: z.string(),
            })
            .describe("Course with this title already exists"),
        },
      },
    },
    async (request, reply) => {
      const { title } = request.body;

      const existingCourse = await db
        .select()
        .from(courses)
        .where(eq(courses.title, title));

      if (existingCourse.length > 0) {
        return reply.status(409).send({ message: "Course already exists" });
      }

      const result = await db
        .insert(courses)
        .values({ title: title })
        .returning();
      return reply.status(201).send({ courseId: result[0].id });
    }
  );
};
