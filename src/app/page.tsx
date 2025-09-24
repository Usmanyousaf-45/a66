// src/app/page.tsx
export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen flex flex-col justify-center items-center">
      <h1 className="text-6xl font-bold">FitLife Gym</h1>
      <p className="mt-4 text-gray-400 text-center max-w-lg">
        Train hard, eat clean, and stay motivated. Join the best gym in town.
      </p>
      <a href="/membership" className="mt-6 px-6 py-3 bg-green-600 rounded-lg hover:bg-green-700">
        Join Now
      </a>
    </main>
  );
}
