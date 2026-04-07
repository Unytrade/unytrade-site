interface ProcessStepProps {
  number: number;
  title: string;
  description: string;
  isLast?: boolean;
}

export default function ProcessStep({
  number,
  title,
  description,
  isLast = false,
}: ProcessStepProps) {
  return (
    <div className="flex gap-6">
      <div className="flex flex-col items-center">
        <div className="w-12 h-12 rounded-full bg-primary-blue text-white flex items-center justify-center font-bold text-lg flex-shrink-0">
          {number}
        </div>
        {!isLast && <div className="w-0.5 flex-1 dotted-line mt-2" />}
      </div>
      <div className={`${isLast ? "" : "pb-12"}`}>
        <h4 className="font-semibold text-xl text-heading mb-2">{title}</h4>
        <p className="text-muted leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
