import Legal from "@/components/Legal";
import WorkCourse from "./WorkCourse";

export const metadata = {
  title: "AI for Your Job: a $15 mini-course",
  description: "Eight short lessons on using ChatGPT, Claude, Gemini or Copilot safely and well for email, documents, meetings, spreadsheets and research. First two lessons free.",
  alternates: { canonical: "/work" },
};

export default function Work() {
  return (
    <Legal dated={false} title="AI for Your Job">
      <p>
        Eight short lessons on using AI assistants like ChatGPT, Claude, Gemini and Copilot for the work you already do: email, documents, meetings,
        spreadsheets and research. No coding. About an hour in total.
      </p>
      <p className="small">$15 once. The first two lessons are free. Included at no charge with the full AI Builder Academy course. 14-day refund, no questions asked.</p>
      <WorkCourse />
    </Legal>
  );
}
