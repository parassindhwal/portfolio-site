import { profile } from "@/content/profile";
import { ContactForm } from "../ContactForm";
import { Section } from "../ui";

export function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="mb-8 max-w-xl text-pretty text-muted">
        Have a role, project or question in mind? Send a message, or email me directly at{" "}
        <a href={`mailto:${profile.email}`} className="text-accent hover:underline">
          {profile.email}
        </a>
        .
      </p>
      <ContactForm />
    </Section>
  );
}
