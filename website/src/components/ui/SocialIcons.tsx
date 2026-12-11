import { Send } from 'lucide-react';

/** Simple line icons for the social networks the company uses. They take the colour of the text around them. */

export function InstagramIcon({ className = 'h-[18px] w-[18px]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function TikTokIcon({ className = 'h-[18px] w-[18px]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M19.6 7.1a5.5 5.5 0 0 1-4.1-4.8V2h-3.8v13.7a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9a7 7 0 1 0 5.8 6.9V9a9.2 9.2 0 0 0 5.4 1.7V6.9c-.5.1-.9.2-1.3.2Z" />
    </svg>
  );
}

export function TelegramIcon({ className = 'h-[18px] w-[18px]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M21.5 3.5 18.3 20c-.2 1.2-.9 1.5-1.8.9l-5-3.7-2.4 2.3c-.3.3-.6.6-1.2.6l.4-5.1 9.3-8.4c.4-.4-.1-.6-.6-.2L6.5 13.7l-4.9-1.5c-1.1-.3-1.1-1.1.2-1.6L20.9 3.1c.9-.3 1.7.2.6.4Z" />
    </svg>
  );
}
