export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-sky-50">
      {/* Image - Circle with ring */}
      <img
        src="/front.jpg"
        alt="Home"
        width={160}
        height={160}
        className="rounded-full ring-4 ring-sky-400 shadow-xl mb-6"
      />
      <h1 className="text-4xl font-extrabold text-sky-800">Home Page</h1>
      <p className="mt-4 text-gray-700 max-w-md text-center leading-relaxed">
        Welcome to the homepage of our Next.js app.  
        Built with TypeScript and TailwindCSS, it’s fast and flexible.
      </p>
    </main>
  );
}
