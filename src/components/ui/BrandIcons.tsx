type IconProps = { size?: number; className?: string };

/** Biểu tượng Telegram (máy bay giấy). */
export function TelegramIcon({ size = 22, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z" />
    </svg>
  );
}

/** Biểu tượng Zalo (bong bóng chat có chữ Zalo). */
export function ZaloIcon({ size = 22, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <path
        d="M24 5C12.4 5 3 12.9 3 22.6c0 5.6 3.1 10.6 7.9 13.8-.3 2.4-1.5 4.6-3.3 6.2 3.6.2 7.1-1 9.9-3.2 2 .5 4.2.8 6.5.8 11.6 0 21-7.9 21-17.6S35.6 5 24 5z"
        fill="currentColor"
      />
      <text
        x="24"
        y="27.5"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontWeight="800"
        fontSize="12.5"
        fill="#0068FF"
      >
        Zalo
      </text>
    </svg>
  );
}
