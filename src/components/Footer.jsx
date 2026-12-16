import { profile } from "../data/content.js";
import SocialLinks from "./SocialLinks.jsx";

export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <p className="text-sm text-muted">&copy; {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <SocialLinks />
      </div>
    </footer>
  );
}
