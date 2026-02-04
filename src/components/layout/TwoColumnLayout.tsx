export default function TwoColumnLayout({
  leftContent,
  rightContent,
  children,
}: {
  leftContent: React.ReactNode;
  rightContent: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col h-full">
      {children}
      <div className="flex gap-6 h-full">
        <div className="bg-primary-gray-white p-4 rounded-[4px] overflow-clip w-[340px] h-full">
          {leftContent}
        </div>
        <div className="bg-primary-gray-white p-4 rounded-[4px] overflow-clip w-[calc(100%-340px)] h-full">
          {rightContent}
        </div>
      </div>
    </div>
  );
}
