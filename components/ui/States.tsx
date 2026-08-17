import { MapPinOff, SearchX, WifiOff, RotateCw } from "lucide-react";

export function EmptyState({
  icon = SearchX,
  title,
  description,
  action
}: {
  icon?: typeof SearchX;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  const Icon = icon;
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-navy-900/15 bg-white/60 px-6 py-14 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
        <Icon className="h-7 w-7" aria-hidden />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-navy-900">{title}</h3>
      {description && <p className="mt-2 max-w-sm text-sm leading-relaxed text-navy-600">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function ErrorState({
  title,
  description,
  onRetry,
  icon = WifiOff
}: {
  title: string;
  description?: string;
  onRetry?: () => void;
  icon?: typeof WifiOff;
}) {
  const Icon = icon;
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-red-100 bg-red-50/60 px-6 py-12 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100 text-red-600">
        <Icon className="h-7 w-7" aria-hidden />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-navy-900">{title}</h3>
      {description && <p className="mt-2 max-w-md text-sm leading-relaxed text-navy-600">{description}</p>}
      {onRetry && (
        <button onClick={onRetry} className="btn-secondary mt-5">
          <RotateCw className="h-4 w-4" aria-hidden /> Retry
        </button>
      )}
    </div>
  );
}

/** Map-specific fallback: list still works without map tiles. */
export function MapUnavailable({ onBrowseList }: { onBrowseList?: () => void }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-navy-50 px-6 text-center">
      <MapPinOff className="h-10 w-10 text-navy-400" aria-hidden />
      <h3 className="mt-3 text-base font-semibold text-navy-900">Map temporarily unavailable</h3>
      <p className="mt-1 max-w-xs text-sm text-navy-600">You can still browse offices using list view.</p>
      {onBrowseList && (
        <button onClick={onBrowseList} className="btn-primary mt-4">
          Browse List View
        </button>
      )}
    </div>
  );
}
