export function ErrorBanner({ message }: { message: string }) {
  return (
    <div className="rounded-2xl border border-rose-400/30 bg-rose-500/10 p-4 text-sm text-rose-100" role="alert">
      <p className="font-semibold">Unable to load Sportmicro data</p>
      <p className="mt-1 text-rose-100/90">{message}</p>
    </div>
  );
}
