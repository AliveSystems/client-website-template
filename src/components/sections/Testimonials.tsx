const testimonials = [
  { name: "[CLIENT_NAME_1]", text: "[TESTIMONIAL_1]", stars: 5 },
  { name: "[CLIENT_NAME_2]", text: "[TESTIMONIAL_2]", stars: 5 },
  { name: "[CLIENT_NAME_3]", text: "[TESTIMONIAL_3]", stars: 5 },
];

export default function Testimonials() {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">What Our Customers Say</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-white rounded-xl p-6 shadow-sm">
              <p className="text-yellow-500 text-lg mb-3">{"★".repeat(t.stars)}</p>
              <p className="text-gray-700 mb-4 italic">"{t.text}"</p>
              <p className="font-semibold text-gray-900">— {t.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
