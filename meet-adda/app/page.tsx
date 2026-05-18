import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <section className="px-6 py-20 text-center">
        <h1 className="text-5xl font-bold">Meet Adda</h1>

        <p className="mt-6 text-xl text-gray-600">
          Travel together. Explore together.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <Link
            href="/signup"
            className="bg-blue-600 text-white px-6 py-3 rounded-xl"
          >
            Sign Up
          </Link>

          <Link
            href="/login"
            className="border px-6 py-3 rounded-xl"
          >
            Login
          </Link>
        </div>
      </section>
    </main>
  );
}