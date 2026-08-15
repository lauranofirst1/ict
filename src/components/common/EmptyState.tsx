export function EmptyState({ message }: { message: string }) {
  return (
    <div className="rounded-xl border border-dashed border-borderLine bg-white p-8 text-center text-mutedText">
      {message}
    </div>
  );
}
