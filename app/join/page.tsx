import Legal from "@/components/Legal";
import JoinForm from "./JoinForm";

export const metadata = {
  title: "Join your class: AI Builder Academy",
  description: "Enter the class code from your teacher to unlock the full course.",
  alternates: { canonical: "/join" },
};

export default function Join() {
  return (
    <Legal dated={false} title="Join your class">
      <p>Enter the class code your teacher gave you. You&apos;ll create a free account (or log in), and the full course unlocks.</p>
      <JoinForm />
      <p className="small">No code? Ask your teacher, or start with the free Module 0 from the homepage.</p>
    </Legal>
  );
}
