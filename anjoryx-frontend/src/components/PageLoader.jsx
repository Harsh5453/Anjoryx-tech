export default function PageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center" role="status">
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-line border-t-brand" aria-hidden="true" />
      <span className="sr-only">Loading page</span>
    </div>
  );
}
