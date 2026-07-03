// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function WindowsTextField(params: { placeholder?: string, trailing?: any }) {
  const { placeholder, trailing } = params;

  return (
    <div className="px-2 py-1 rounded-sm border-b-2 border-red-500 bg-[#1b2a20]">
      <input type="text" placeholder={placeholder} className="outline-0 text-[14px]" />
    </div>
  );
}
