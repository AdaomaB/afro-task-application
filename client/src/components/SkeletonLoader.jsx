const Shimmer = ({ className = '' }) => (
  <div className={`animate-pulse bg-gray-200 dark:bg-gray-700 rounded ${className}`} />
);

// Generic skeleton card for job/post listings
export const JobCardSkeleton = () => (
  <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-5 space-y-3">
    <div className="flex items-start justify-between">
      <Shimmer className="h-5 w-2/3" />
      <Shimmer className="h-5 w-16 rounded-full" />
    </div>
    <Shimmer className="h-4 w-1/3" />
    <Shimmer className="h-4 w-full" />
    <Shimmer className="h-4 w-5/6" />
    <div className="flex gap-2 pt-1">
      <Shimmer className="h-6 w-16 rounded-full" />
      <Shimmer className="h-6 w-20 rounded-full" />
      <Shimmer className="h-6 w-14 rounded-full" />
    </div>
    <div className="flex items-center justify-between pt-2">
      <Shimmer className="h-4 w-24" />
      <Shimmer className="h-8 w-24 rounded-lg" />
    </div>
  </div>
);

// Skeleton for post/feed cards
export const PostCardSkeleton = () => (
  <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-5 space-y-3">
    <div className="flex items-center gap-3">
      <Shimmer className="h-10 w-10 rounded-full flex-shrink-0" />
      <div className="flex-1 space-y-2">
        <Shimmer className="h-4 w-32" />
        <Shimmer className="h-3 w-20" />
      </div>
    </div>
    <Shimmer className="h-4 w-full" />
    <Shimmer className="h-4 w-5/6" />
    <Shimmer className="h-4 w-4/6" />
    <Shimmer className="h-48 w-full rounded-lg" />
    <div className="flex gap-4 pt-1">
      <Shimmer className="h-4 w-12" />
      <Shimmer className="h-4 w-12" />
      <Shimmer className="h-4 w-16" />
    </div>
  </div>
);

// Skeleton for freelancer cards
export const FreelancerCardSkeleton = () => (
  <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-5 space-y-3">
    <div className="flex items-center gap-3">
      <Shimmer className="h-14 w-14 rounded-full flex-shrink-0" />
      <div className="flex-1 space-y-2">
        <Shimmer className="h-4 w-36" />
        <Shimmer className="h-3 w-24" />
      </div>
    </div>
    <Shimmer className="h-4 w-full" />
    <Shimmer className="h-4 w-4/5" />
    <div className="flex gap-2">
      <Shimmer className="h-6 w-16 rounded-full" />
      <Shimmer className="h-6 w-20 rounded-full" />
    </div>
    <div className="flex items-center justify-between pt-1">
      <Shimmer className="h-4 w-20" />
      <Shimmer className="h-8 w-24 rounded-lg" />
    </div>
  </div>
);

// Skeleton for profile page
export const ProfileSkeleton = () => (
  <div className="space-y-6">
    {/* Cover + avatar */}
    <div className="relative">
      <Shimmer className="h-40 w-full rounded-xl" />
      <div className="absolute -bottom-8 left-6">
        <Shimmer className="h-20 w-20 rounded-full border-4 border-white dark:border-gray-900" />
      </div>
    </div>
    <div className="pt-10 px-2 space-y-2">
      <Shimmer className="h-6 w-48" />
      <Shimmer className="h-4 w-32" />
      <Shimmer className="h-4 w-full" />
      <Shimmer className="h-4 w-5/6" />
    </div>
  </div>
);

// Generic repeating grid skeleton
export const GridSkeleton = ({ count = 6, CardComponent = JobCardSkeleton }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
    {Array.from({ length: count }).map((_, i) => (
      <CardComponent key={i} />
    ))}
  </div>
);

// Feed (single column) skeleton
export const FeedSkeleton = ({ count = 4 }) => (
  <div className="space-y-4">
    {Array.from({ length: count }).map((_, i) => (
      <PostCardSkeleton key={i} />
    ))}
  </div>
);

export default Shimmer;
