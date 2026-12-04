import { describe, it, expect } from "vitest";
import { landingStats } from "../index";

describe("landingStats", () => {
  it("lists courses, categories and the self-paced promise, in that order", () => {
    expect(landingStats({ totalCourses: 4, totalCategories: 5 })).toEqual([
      { value: "4", label: "courses" },
      { value: "5", label: "categories" },
      { value: "Self-paced", label: "on your schedule" },
    ]);
  });

  it("uses the singular label for a count of one", () => {
    const [courses, categories] = landingStats({
      totalCourses: 1,
      totalCategories: 1,
    });
    expect(courses).toEqual({ value: "1", label: "course" });
    expect(categories).toEqual({ value: "1", label: "category" });
  });

  it("uses the plural label for an empty catalogue", () => {
    const [courses, categories] = landingStats({
      totalCourses: 0,
      totalCategories: 0,
    });
    expect(courses).toEqual({ value: "0", label: "courses" });
    expect(categories).toEqual({ value: "0", label: "categories" });
  });
});
