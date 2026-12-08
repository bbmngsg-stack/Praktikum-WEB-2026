export type Grade = "E" | "D" | "C" | "BC" | "B" | "AB" | "A";
export const grades: Grade[] = ["E", "D", "C", "BC", "B", "AB", "A"];
export const gradeFill: Record<Grade, number> = { E: 0, D: 25, C: 50, BC: 62.5, B: 75, AB: 87.5, A: 100 };
export type Skill = { id: string; name: string; rank: number };
export type Course = { id: string; name: string; grade: Grade };
export type Project = { id: string; name: string; description: string; tarot: string; members: { name: string; image: string }[] };
export type TrackEdit = { title?: string; artist?: string; cover?: string };
export type PlayerData = {
  name: string; bio: string; photo: string; character: string; cover: string;
  skills: Skill[]; courses: Course[]; projects: Project[];
  trackEdits: Record<string, TrackEdit>; shuffle: boolean; volume: number;
};
export function validRank(value: number) { return Number.isInteger(value) && value >= 1 && value <= 10; }
