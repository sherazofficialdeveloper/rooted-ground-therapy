import React from 'react';
import { ABOUT_CONTENT, CredentialItem } from '../../config/aboutContent';
import { Award, Clock, Users, Shield } from 'lucide-react';

interface CredentialsProps {
  isVisible: boolean;
  prefersReducedMotion?: boolean;
}

export const Credentials: React.FC<CredentialsProps> = ({
  isVisible,
  prefersReducedMotion = false,
}) => {
  const { credentials } = ABOUT_CONTENT;

  const getIcon = (id: string) => {
    switch (id) {
      case 'license':
        return <Award className="w-4 h-4 text-emerald-400" />;
      case 'experience':
        return <Clock className="w-4 h-4 text-emerald-400" />;
      case 'modalities':
        return <Users className="w-4 h-4 text-emerald-400" />;
      default:
        return <Shield className="w-4 h-4 text-emerald-400" />;
    }
  };

  return (
    <div
      className={`pt-2 transition-all duration-700 delay-300 ${
        isVisible || prefersReducedMotion
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-6'
      }`}
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {credentials.map((item: CredentialItem) => (
          <div
            key={item.id}
            className="p-3.5 rounded-xl bg-[#09120e]/80 border border-emerald-950/80 hover:border-emerald-800/60 transition-colors shadow-sm"
          >
            <div className="flex items-center gap-2 mb-1">
              <div className="p-1 rounded-md bg-emerald-950/80 border border-emerald-800/40">
                {getIcon(item.id)}
              </div>
              <span className="text-[10px] uppercase font-mono tracking-wider text-emerald-400 font-semibold">
                {item.label}
              </span>
            </div>

            <div className="font-serif text-sm sm:text-base font-bold text-white tracking-wide">
              {item.value}
            </div>

            {item.detail && (
              <div className="text-[11px] text-zinc-400 mt-0.5 leading-snug">
                {item.detail}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
