import { Skeleton } from "../../../ui/skeleton";

const ProfileSkeleton = () => (
    <div className="flex min-h-screen bg-gray-50/50">
        {/* Sidebar Skeleton */}
        <div className="hidden md:flex w-64 flex-col border-r bg-white p-4 gap-6">
            <div className="flex items-center gap-3 px-2 mb-6">
                <Skeleton className="h-10 w-10 rounded-full" />
                <div className="space-y-2">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-3 w-16" />
                </div>
            </div>
            <div className="space-y-3">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                    <Skeleton key={i} className="h-10 w-full rounded-lg" />
                ))}
            </div>
        </div>

        {/* Main Content Skeleton */}
        <div className="flex-1 p-4 md:p-8 space-y-8 overflow-hidden">
            {/* Header Card */}
            <div className="h-48 rounded-2xl bg-gray-200 animate-pulse p-6 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-shimmer" />
                <div className="flex justify-between items-start relative z-10">
                    <div className="space-y-4">
                        <Skeleton className="h-8 w-64 bg-gray-300/50" />
                        <Skeleton className="h-4 w-40 bg-gray-300/50" />
                    </div>
                    <div className="flex gap-2">
                        <Skeleton className="h-10 w-10 rounded-lg bg-gray-300/50" />
                        <Skeleton className="h-10 w-10 rounded-lg bg-gray-300/50" />
                    </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
                    {[1, 2, 3, 4].map((i) => (
                        <Skeleton key={i} className="h-5 w-full bg-gray-300/50" />
                    ))}
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Profile Card Skeleton */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="rounded-2xl border bg-white p-6 space-y-6 shadow-sm">
                        <div className="flex flex-col items-center">
                            <Skeleton className="h-32 w-32 rounded-full ring-4 ring-gray-100" />
                            <Skeleton className="h-6 w-40 mt-4" />
                            <Skeleton className="h-4 w-24 mt-2" />
                            <div className="flex gap-2 mt-4">
                                <Skeleton className="h-6 w-20 rounded-full" />
                                <Skeleton className="h-6 w-20 rounded-full" />
                            </div>
                        </div>
                        <div className="space-y-4 pt-4 border-t">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Skeleton className="h-3 w-10" />
                                    <Skeleton className="h-4 w-full" />
                                </div>
                                <div className="space-y-2">
                                    <Skeleton className="h-3 w-10" />
                                    <Skeleton className="h-4 w-full" />
                                </div>
                                <div className="space-y-2">
                                    <Skeleton className="h-3 w-10" />
                                    <Skeleton className="h-4 w-full" />
                                </div>
                                <div className="space-y-2">
                                    <Skeleton className="h-3 w-10" />
                                    <Skeleton className="h-4 w-full" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tabs and Content Skeleton */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="grid grid-cols-3 gap-4">
                        {[1, 2, 3].map((i) => (
                            <Skeleton key={i} className="h-28 rounded-xl shadow-sm" />
                        ))}
                    </div>

                    <div className="space-y-4">
                        <div className="flex gap-2 p-1 bg-gray-100 rounded-xl w-full max-w-md">
                            <Skeleton className="h-8 flex-1 rounded-lg bg-white shadow-sm" />
                            <Skeleton className="h-8 flex-1 rounded-lg" />
                            <Skeleton className="h-8 flex-1 rounded-lg" />
                        </div>
                        <Skeleton className="h-64 w-full rounded-2xl shadow-sm" />
                    </div>
                </div>
            </div>
        </div>
    </div>
);

export default ProfileSkeleton;
