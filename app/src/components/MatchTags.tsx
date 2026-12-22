import {
  BadgeCheck,
  Bike,
  Building2,
  CalendarCheck,
  Cigarette,
  CigaretteOff,
  HandCoins,
  HeartHandshake,
  Laptop,
  Leaf,
  LucideIcon,
  MapPin,
  Maximize2,
  Moon,
  PawPrint,
  Sofa,
  Sun,
  Sunrise,
  Trees,
  Users,
  Wifi,
} from 'lucide-react';

const tagIcons: Record<string, LucideIcon> = {
  // Compatibility / people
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
  // Apartment highlights (seeker-facing)
  'Budget-friendly': HandCoins,
  'Pet-friendly': PawPrint,
  Furnished: Sofa,
  Balcony: Sun,
  'Bright & sunny': Sun,
  'Fast internet': Wifi,
  'Central location': MapPin,
  'Quiet courtyard': Trees,
  'Bike included': Bike,
  Elevator: Building2,
  Spacious: Maximize2,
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
