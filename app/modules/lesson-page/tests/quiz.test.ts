import { beforeEach, describe, expect, it, vi } from "vitest";
import { createTestDb, seedBaseData, type TestDb } from "~/test/setup";
import * as schema from "~/db/schema";

let testDb: TestDb;

vi.mock("~/db", () => ({
  get db() {
    return testDb;
  },
}));

const { getQuizInLesson } = await import("../quiz.server");

let lessonIds: number[];
let quizId: number;

beforeEach(() => {
  testDb = createTestDb();
  const base = seedBaseData(testDb);
  const module = testDb
    .insert(schema.modules)
    .values({ courseId: base.course.id, title: "Basics", position: 1 })
    .returning()
    .get();
  lessonIds = [1, 2].map(
    (position) =>
      testDb
        .insert(schema.lessons)
        .values({ moduleId: module.id, title: `Lesson ${position}`, position })
        .returning()
        .get().id
  );
  quizId = testDb
    .insert(schema.quizzes)
    .values({ lessonId: lessonIds[0], title: "Check", passingScore: 0.7 })
    .returning()
    .get().id;
});

describe("getQuizInLesson", () => {
  it("finds a Quiz in the Lesson it belongs to", () => {
    expect(getQuizInLesson(quizId, lessonIds[0])).toMatchObject({
      id: quizId,
      lessonId: lessonIds[0],
    });
  });

  it("does not reach a Quiz from another Lesson", () => {
    expect(getQuizInLesson(quizId, lessonIds[1])).toBeUndefined();
  });

  it("does not find a Quiz that does not exist", () => {
    expect(getQuizInLesson(quizId + 1, lessonIds[0])).toBeUndefined();
  });
});
