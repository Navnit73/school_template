import schoolData from "@/data/schoolData.json";
import type { SchoolData } from "@/types/school";

export type { SchoolData };
export { schoolData };

export function generateThemeVars(primaryColor: string, secondaryColor: string): string {
  return `
    --primary: ${primaryColor};
    --primary-dark: color-mix(in srgb, ${primaryColor} 80%, black);
    --primary-light: color-mix(in srgb, ${primaryColor} 90%, white);
    --secondary: ${secondaryColor};
    --secondary-dark: color-mix(in srgb, ${secondaryColor} 80%, black);
    --secondary-light: color-mix(in srgb, ${secondaryColor} 90%, white);
  `;
}

export function generateMetadata(data: Pick<SchoolData, "schoolName" | "tagline" | "website">) {
  return {
    title: data.schoolName,
    description: `${data.schoolName} - ${data.tagline}. Visit us at ${data.website}`,
    keywords: [data.schoolName, "school", "education", "CBSE"],
  };
}