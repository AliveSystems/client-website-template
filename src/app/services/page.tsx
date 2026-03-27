// Services page — replace service items with actual offerings
const services = [
  { title: "[SERVICE_1]", description: "[SERVICE_1_DESC]" },
  { title: "[SERVICE_2]", description: "[SERVICE_2_DESC]" },
  { title: "[SERVICE_3]", description: "[SERVICE_3_DESC]" },
];

export default function Services() {
  return (
    <section className="py-20 px-4 max-w-5xl mx-auto">
      <h1 className="text-4xl font-bold mb-12">Our Services</h1>
      <div className="grid md:grid-cols-3 gap-8">
        {services.map((s) => (
          <div key={s.title} className="border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-3">{s.title}</h2>
            <p className="text-gray-600">{s.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
