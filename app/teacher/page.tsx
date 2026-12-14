import type { Metadata } from "next";
import TeacherView from "./TeacherView";

export const metadata: Metadata = { title: "Teacher dashboard", robots: { index: false } };

export default function Teacher() {
  return <TeacherView />;
}
