export default function MacTextField({
  placeholder,
  value,
  onChange,
  onSubmit,
}: {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onSubmit?: () => void;
}) {
  return (
    <div className="flex items-center rounded-lg bg-white/10 backdrop-blur border border-white/20 overflow-hidden w-64">
      <input
        type="password"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        onKeyDown={(e) => { if (e.key === "Enter") onSubmit?.(); }}
        className="flex-1 bg-transparent text-white text-[13px] px-3 py-2 outline-0 placeholder-white/40"
      />
      <button
        onClick={onSubmit}
        className="px-2 py-2 text-white/60 hover:text-white cursor-pointer"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M9.29 15.88L13.17 12 9.29 8.12a1 1 0 0 1 1.41-1.41l4.59 4.59a1 1 0 0 1 0 1.41L10.7 17.3a1 1 0 0 1-1.41-1.41z"/>
        </svg>
      </button>
    </div>
  );
}
