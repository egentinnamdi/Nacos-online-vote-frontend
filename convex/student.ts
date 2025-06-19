import { mutation, query } from "./_generated/server";
import studentData from "../class-list.json";
import { ConvexError, v } from "convex/values";

export const insertStudents = mutation({
  handler: async (ctx) => {
    const studentIds = [];
    const studentDataArr = Array.from(studentData);

    for (const student of studentDataArr) {
      const { password, name, set, matriculation_no } = student;
      const inserted = await ctx.db.insert("students", {
        password,
        name,
        set,
        matriculationNumber: matriculation_no,
      });
      studentIds.push(inserted);
    }
    console.log("Data inserted successfully...");

    return { count: studentIds.length, ids: studentIds };
  },
});

export const retrieveStudent = query({
  args: { matriculationNumber: v.string(), password: v.string() },
  handler: async (ctx, args) => {
    try {
      const student = await ctx.db
        .query("students")
        .filter((q) =>
          q.and(
            q.eq(args.matriculationNumber, q.field("matriculationNumber")),
            q.eq(args.password, q.field("password"))
          )
        )
        .first();
      if (!student) {
        throw new ConvexError({
          code: "NOT_FOUND",
          message:
            "Invalid credentials. Please check your matriculation number and password.",
        });
      }
      return { status: "success", data: student };
    } catch (err) {
      const error = err as Error;
      return { status: "error", message: error.message };
    }
  },
});
