import Skeleton from '../../../common/Skeleton';

const ROW_GRID = 'grid-cols-[20px_1.5fr_1fr_1fr_1fr_1.2fr_1fr_1fr_1fr_auto] gap-4 items-center px-6';

const ReportSkeletonRow = () => (
  <>
  <div className="lg:hidden px-4 sm:px-6 py-4 space-y-2 animate-pulse">
    <Skeleton className="h-4 w-3/4" />
    <Skeleton className="h-3 w-1/2" />
    <Skeleton className="h-3 w-1/3" />
  </div>
  <div className={`hidden lg:grid ${ROW_GRID} py-4 animate-pulse`}>
    <Skeleton className="h-4 w-4 rounded" />
    <Skeleton className="h-4 w-3/4" />
    <Skeleton className="h-4 w-16" />
    <Skeleton className="h-4 w-10" />
    <Skeleton className="h-6 rounded-full w-20" />
    <Skeleton className="h-4 w-28" />
    <Skeleton className="h-4 w-24" />
    <Skeleton className="h-4 w-20" />
    <Skeleton className="h-4 w-20" />
    <div className="flex gap-2">
      <Skeleton className="h-8 w-8" />
      <Skeleton className="h-8 w-8" />
    </div>
  </div>
  </>
);

export default ReportSkeletonRow;
