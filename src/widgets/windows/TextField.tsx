export default function WindowsTextField({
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
    <div className="flex items-center gap-2 pl-2.5 pr-1 py-1 rounded-sm border-b-2 border-red-500 bg-[#1b2a20] w-fit">
      <input
        type="password"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        onKeyDown={(e) => { if (e.key === "Enter") onSubmit?.(); }}
        className="outline-0 text-[14px] w-40"
      />
      <button
        onClick={onSubmit}
        className="rounded-full bg-white p-0.5 cursor-pointer"
      >
        <svg className="fill-black" width="16" height="16" viewBox="0 0 24 24">
          <path d="M9.29 15.88L13.17 12 9.29 8.12a1 1 0 0 1 1.41-1.41l4.59 4.59a1 1 0 0 1 0 1.41L10.7 17.3a1 1 0 0 1-1.41-1.41z" />
        </svg>
      </button>
    </div>
  );
}
