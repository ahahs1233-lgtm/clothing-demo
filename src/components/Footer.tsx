import React from 'react';
import { Instagram } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-8 border-t border-[#111111]/12 bg-[#E9DFD0]/55 pt-10 pb-28 sm:pb-28">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:px-6 sm:text-right">
        <div className="space-y-1.5">
          <p className="font-display text-2xl font-bold text-[#111111]">نسيج</p>
          <p className="text-xs text-[#111111]/65">
            نموذج تجريبي من أحمد ديجتل · دار أزياء عراقية معاصرة
          </p>
        </div>

        <div className="flex flex-col items-center gap-2 sm:items-end">
          <div className="flex items-center gap-2 text-sm font-bold text-[#111111]">
            <span>تصميم وتطوير</span>
            <span className="text-[#E4472B]">«أحمد ديجتل»</span>
          </div>
          <a
            href="https://instagram.com/ahmed.digital.iq"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl border border-[#111111]/12 bg-[#F6F1E9] px-4 text-xs font-bold text-[#111111] transition-colors hover:border-[#E4472B] hover:text-[#E4472B]"
          >
            <Instagram className="h-4 w-4 text-[#E4472B]" />
            <span dir="ltr">ahmed.digital.iq</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
