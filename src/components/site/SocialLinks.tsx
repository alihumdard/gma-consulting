import type { SiteSettings } from "@/lib/settings";
import { FacebookIcon, InstagramIcon, LinkedinIcon, YoutubeIcon } from "./icons";

const items = [
  { key: "facebook", label: "Facebook", Icon: FacebookIcon },
  { key: "linkedin", label: "LinkedIn", Icon: LinkedinIcon },
  { key: "youtube", label: "YouTube", Icon: YoutubeIcon },
  { key: "instagram", label: "Instagram", Icon: InstagramIcon },
] as const;

/** Social icons. Links come from settings; until they are set, icons point to "#". */
export function SocialLinks({
  links,
  className = "",
  iconClass = "size-4",
}: {
  links: SiteSettings["social_links"];
  className?: string;
  iconClass?: string;
}) {
  return (
    <ul className={`flex items-center ${className}`}>
      {items.map(({ key, label, Icon }) => (
        <li key={key}>
          <a
            href={links[key] || "#"}
            aria-label={label}
            target={links[key] ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="flex transition-colors duration-300 hover:text-gold"
          >
            <Icon className={`shrink-0 overflow-visible ${iconClass}`} />
          </a>
        </li>
      ))}
    </ul>
  );
}
