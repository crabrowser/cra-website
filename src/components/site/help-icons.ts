import {
  AppWindow,
  Archive,
  Columns2,
  Compass,
  Download,
  FolderInput,
  FolderOpen,
  KeyRound,
  Keyboard,
  Layers,
  MessageCircleQuestion,
  PictureInPicture2,
  Pin,
  Puzzle,
  Search,
  ShieldCheck,
  Smartphone,
  SquareTerminal,
  Tv,
  Users,
  Wrench,
} from "lucide-react";
import { createElement } from "react";
import type { Icon } from "@/components/site/visual-page";

/** The icon each /help guide shows in the index and beside its title, by the name in src/content/help.ts. */
export const helpIcons: Record<string, Icon> = {
  download: Download,
  smartphone: Smartphone,
  import: FolderInput,
  compass: Compass,
  layers: Layers,
  pin: Pin,
  search: Search,
  archive: Archive,
  users: Users,
  columns: Columns2,
  appWindow: AppWindow,
  pip: PictureInPicture2,
  puzzle: Puzzle,
  key: KeyRound,
  tv: Tv,
  shield: ShieldCheck,
  keyboard: Keyboard,
  terminal: SquareTerminal,
  folder: FolderOpen,
  wrench: Wrench,
  question: MessageCircleQuestion,
};

/** A guide's icon by name, at the stroke the visual pages use. */
export function HelpIcon({ name, className }: { name: string; className?: string }) {
  return createElement(helpIcons[name] ?? MessageCircleQuestion, { className, strokeWidth: 1.75 });
}
