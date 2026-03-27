import Link from "next/link";

// Hero — replace [HEADLINE], [SUBHEADLINE], [CTA_TEXT]
export default function Hero() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center bg-gray-900 text-white px-4">
      <div className="max-w-3xl text-center">
        <h1 className="text-5xl font-bold mb-4">[HEADLINE]</h1>
        <p className="text-xl text-gray-300 mb-8">[SUBHEADLINE]</p>
        <Link
          href="/contact"
          className="bg-yellow-500 text-black font-bold px-8 py-4 rounded-lg text-lg hover:bg-yellow-400 transition"
        >
          [CTA_TEXT]
        </Link>
      </div>
    </section>
  );
}
