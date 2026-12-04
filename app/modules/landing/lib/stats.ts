export type LandingStat = { value: string; label: string };

export type CatalogueCounts = {
  totalCourses: number;
  totalCategories: number;
};

function countLabel(count: number, singular: string, plural: string) {
  return count === 1 ? singular : plural;
}

export function buildLandingStats({
  totalCourses,
  totalCategories,
}: CatalogueCounts): LandingStat[] {
  return [
    {
      value: String(totalCourses),
      label: countLabel(totalCourses, "course", "courses"),
    },
    {
      value: String(totalCategories),
      label: countLabel(totalCategories, "category", "categories"),
    },
    { value: "Self-paced", label: "on your schedule" },
  ];
}
