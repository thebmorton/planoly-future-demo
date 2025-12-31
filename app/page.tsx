export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-full p-8">
      <div className="max-w-2xl text-center space-y-4">
        <h1 className="text-4xl font-bold text-[#2D2A27]">
          Welcome to Planoly Future Demo
        </h1>
        <p className="text-lg text-[#6B6560]">
          This is the Future Demo - a reimagined experience for content creators and business owners.
        </p>
        <div className="mt-8 p-6 bg-[#F7F6F4] rounded-lg border border-[#E8E6E3]">
          <h2 className="text-xl font-semibold text-[#8B7355] mb-3">Getting Started</h2>
          <p className="text-[#6B6560]">
            Navigate to <span className="font-semibold text-[#D97757]">Strategy</span> in the sidebar
            to begin building your content pillars and planning your social media strategy.
          </p>
        </div>
      </div>
    </div>
  );
}
