import {
  BadgeCheck,
  CalendarCheck,
  Cigarette,
  CigaretteOff,
  HandCoins,
  HeartHandshake,
  Laptop,
  Leaf,
  LucideIcon,
  Moon,
  PawPrint,
  Sunrise,
  Users,
} from 'lucide-react';

const tagIcons: Record<string, LucideIcon> = {
  'Similar budget': HandCoins,
  'Pets friendly': PawPrint,
  'Aligned Living Habits': HeartHandshake,
  'Verified profiles': BadgeCheck,
  'Date matched': CalendarCheck,
  'Smoking tolerant': Cigarette,
  'Early bird': Sunrise,
  'Remote worker': Laptop,
  'No smoking': CigaretteOff,
  Social: Users,
  'Night owl': Moon,
  Vegan: Leaf,
};

export function MatchTags({ tags, tone = 'cream' }: { tags: string[]; tone?: 'cream' | 'white' }) {
  return (
    <div className={`tag-list ${tone === 'white' ? 'tag-list--white' : ''}`}>
      {tags.map((tag) => {
        const Icon = tagIcons[tag] ?? BadgeCheck;
        return (
          <span className="tag" key={tag}>
            <Icon size={14} strokeWidth={1.8} aria-hidden />
            {tag}
          </span>
        );
      })}
    </div>
  );
}
