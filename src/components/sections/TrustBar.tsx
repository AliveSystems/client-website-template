const badges = ["[BADGE_1]", "[BADGE_2]", "[BADGE_3]", "[YEARS_IN_BUSINESS]+ Years"];

export default function TrustBar() {
  return (
    <div className="bg-gray-100 py-6 px-4">
      <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-8">
        {badges.map((badge) => (
          <span key={badge} className="text-gray-700 font-semibold text-sm uppercase tracking-wide">
            ✓ {badge}
          </span>
        ))}
      </div>
    </div>
  );
}
