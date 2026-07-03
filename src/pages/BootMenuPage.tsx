export default function BootMenuPage() {
  return (
    <div className="p-4 h-full bg-[#1f67b1] font-segoe">
      <h1 className="text-[46px] font-light mb-8">Advanced options</h1>
      <div className="flex flex-wrap gap-6">
        <Tile
          title="System Restore"
          description="Use a restore point recorded on your PC to restore Windows"
          icon="I"
        />
        <Tile
          title="System Restore"
          description="Use a restore point recorded on your PC to restore Windows"
          icon="I"
        />
        <Tile
          title="System Restore"
          description="Use a restore point recorded on your PC to restore Windows"
          icon="I"
        />
        <Tile
          title="System Restore"
          description="Use a restore point recorded on your PC to restore Windows"
          icon="I"
        />
        <Tile
          title="System Restore"
          description="Use a restore point recorded on your PC to restore Windows"
          icon="I"
        />
        <Tile
          title="System Restore"
          description="Use a restore point recorded on your PC to restore Windows"
          icon="I"
        />
      </div>
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function Tile(params: {title: string, description: string, icon: any}) {
  const { title, description, icon } = params;

  return (
    <div className="flex gap-2">
      <div className="flex items-center justify-center size-22 bg-[#4da7dc] shrink-0">
        { icon }
      </div>
      <div className="">
        <h2 className="text-[24px] leading-5 font-light mb-1">{ title }</h2>
        <p className="text-[14px]">{ description }</p>
      </div>
    </div>
  );
}
