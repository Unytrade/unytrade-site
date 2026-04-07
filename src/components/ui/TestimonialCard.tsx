interface TestimonialCardProps {
  quote: string;
  name: string;
  company: string;
}

export default function TestimonialCard({
  quote,
  name,
  company,
}: TestimonialCardProps) {
  return (
    <div className="min-w-[350px] max-w-[400px] bg-white rounded-[16px] p-8 shadow-sm border border-gray-100 flex-shrink-0">
      <div className="text-primary-blue text-3xl mb-4">&ldquo;</div>
      <p className="text-body text-[15px] leading-relaxed mb-6 italic">
        {quote}
      </p>
      <div>
        <p className="font-semibold text-heading text-sm">{name}</p>
        <p className="text-muted text-sm">{company}</p>
      </div>
    </div>
  );
}
