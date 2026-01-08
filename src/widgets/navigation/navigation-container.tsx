import { Navigation } from ".";
import useActiveSection from "./useActiveSection";

// fix: через json конфиг подгружать (в целях практики)
const NAV_ITEMS = [
  { href: "#about", label: "Обо мне" },
  { href: "#projects", label: "Проекты" },
  { href: "#skills", label: "Навыки" },
];

const SECTION_IDS = NAV_ITEMS.map(item => item.href);

export function NavigationContainer() {
  const activePath = useActiveSection({
    sectionIds: SECTION_IDS, // ['#hero', '#about', ...]
    threshold: 0.5,
  });

  return (
    <Navigation
      items={NAV_ITEMS}
      activePath={activePath} // '#hero'
    />
  );
}