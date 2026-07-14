type SignupProgressProps = {
  step: 1 | 2;
};

export default function SignupProgress({
  step,
}: SignupProgressProps) {
  return (
    <div className="flex items-center gap-2 mb-8">
      <div
        className={`h-1 flex-1 rounded-full ${
          step >= 1 ? "bg-primary" : "bg-border"
        }`}
      />
      <div
        className={`h-1 flex-1 rounded-full ${
          step >= 2 ? "bg-primary" : "bg-border"
        }`}
      />
    </div>
  );
}