import { contact } from "@/app/lib/contact";

export default function ContactLinks({ className }: { className?: string }) {
  return Object.values(contact).map(({ label, link }) => (
    <a key={link.href} className={className} {...link}>{label}</a>
  ));
}
