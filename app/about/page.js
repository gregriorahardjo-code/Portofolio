import { redirect } from "next/navigation";

// The About section lives on the home page.
export default function About() {
  redirect("/#about");
}
