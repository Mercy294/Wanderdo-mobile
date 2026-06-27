import { Star, Clock, MapPin, Heart } from 'lucide-react';
import { Experience } from '@/lib/types';

interface Props {
  exp: Experience;
  onView: (exp: Experience) => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

export default function ExperienceCard({ exp, onView, isFavorite, onToggleFavorite }: Props) {
  return (
    <div
      onClick={() => onView(exp)}
      className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={exp.image_url}
          alt={exp.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur text-xs font-semibold text-gray-800">
          {exp.category}
        </span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(exp.id);
          }}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur flex items-center justify-center hover:scale-110 transition"
          aria-label="Save"
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : 'text-gray-700'}`} />
        </button>
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-bold text-gray-900 leading-snug line-clamp-1">{exp.title}</h3>
          <span className="flex items-center gap-1 text-sm font-semibold text-gray-900 shrink-0">
            <Star className="w-3.5 h-3.5 fill-orange-400 text-orange-400" /> {exp.rating}
          </span>
        </div>
        <p className="text-sm text-gray-500 flex items-center gap-1 mt-1.5">
          <MapPin className="w-3.5 h-3.5" /> {exp.location}
        </p>
        <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
          <Clock className="w-3.5 h-3.5" /> {exp.duration} · {exp.reviews_count} reviews
        </p>
        <div className="flex items-end justify-between mt-3 pt-3 border-t border-gray-50">
          <div>
            <span className="text-lg font-extrabold text-gray-900">${exp.price}</span>
            <span className="text-sm text-gray-500"> / person</span>
          </div>
          <span className="text-sm font-bold text-orange-600 group-hover:underline">View</span>
        </div>
      </div>
    </div>
  );
}
