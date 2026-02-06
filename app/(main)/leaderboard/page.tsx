import { redirect } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

import { FeedWrapper } from "@/components/feed-wrapper";
import { StickyWrapper } from "@/components/sticky-wrapper";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { UserProgress } from "@/components/user-progress";
import { getUserProgress, getUserSubscription, getLeaderboardStats } from "@/db/queries-firebase";
import { HOUSES } from "@/db/mock-data";
import { ref, get } from "firebase/database";
import { database } from "@/lib/firebase";

type Props = {
  searchParams: {
    tab?: string;
  };
};

const LeaderboardPage = async ({ searchParams }: Props) => {
  const activeTab = searchParams.tab || "global";

  const userProgressData = getUserProgress();
  const userSubscriptionData = getUserSubscription();
  const leaderboardStatsData = getLeaderboardStats();

  const [
    userProgress,
    userSubscription,
    leaderboardStats,
  ] = await Promise.all([
    userProgressData,
    userSubscriptionData,
    leaderboardStatsData,
  ]);

  const { users = [], topTen = [], clans = [] } = leaderboardStats || {};


  if (!userProgress || !userProgress.activeCourseId) {
    redirect("/courses");
  }

  // Fetch user's house directly from Firebase users path (most reliable source)
  let currentUserHouseName = (userProgress as any).house;

  // If house is not in userProgress, fetch directly from Firebase users path
  if (!currentUserHouseName && userProgress.userId) {
    try {
      const houseSnapshot = await get(ref(database, `users/${userProgress.userId}/house`));
      if (houseSnapshot.exists()) {
        currentUserHouseName = houseSnapshot.val();
        console.log('[LEADERBOARD] Fetched house directly from Firebase:', currentUserHouseName);
      }
    } catch (error) {
      console.error('[LEADERBOARD] Error fetching house from Firebase:', error);
    }
  }

  // Last resort: deterministic fallback (should rarely be used)
  if (!currentUserHouseName) {
    const charSum = userProgress.userId.split('').reduce((acc: number, char: string) => acc + char.charCodeAt(0), 0);
    currentUserHouseName = HOUSES[charSum % HOUSES.length].name;
    console.log('[LEADERBOARD] Using deterministic fallback, assigned:', currentUserHouseName);
  }

  // Normalize house name to match HOUSES array (case-insensitive)
  const normalizedHouse = HOUSES.find(h => h.name.toLowerCase() === currentUserHouseName?.toLowerCase());
  if (normalizedHouse) {
    currentUserHouseName = normalizedHouse.name;
  }

  // DEBUG: Log house values to trace the issue
  console.log('[LEADERBOARD DEBUG] Current userId:', userProgress.userId);
  console.log('[LEADERBOARD DEBUG] Final currentUserHouseName:', currentUserHouseName);


  const currentUserHouse = HOUSES.find(h => h.name === currentUserHouseName) || HOUSES[0];

  // Filter leaderboard based on active tab (case-insensitive comparison)
  let leaderboard = topTen;
  if (activeTab === "clan_members") {
    leaderboard = users.filter((u: any) => u.house?.toLowerCase() === currentUserHouseName?.toLowerCase());
    console.log('[LEADERBOARD DEBUG] Filtered leaderboard for clan_members:', leaderboard.length, 'users in house', currentUserHouseName);
  }

  // Helper to get house info
  const getHouseInfo = (houseName: string) => {
    return HOUSES.find(h => h.name === houseName) || HOUSES[0];
  };

  const renderTabs = () => (
    <div className="flex w-full gap-x-2 mb-6 bg-white/5 p-1 rounded-xl">
      <Link
        href="/leaderboard?tab=global"
        className={`flex-1 text-center py-2 rounded-lg font-bold transition-all ${activeTab === 'global' ? 'bg-blue-500 text-white shadow-lg' : 'text-neutral-400 hover:text-white'}`}
      >
        Global
      </Link>
      <Link
        href="/leaderboard?tab=clan_members"
        className={`flex-1 text-center py-2 rounded-lg font-bold transition-all ${activeTab === 'clan_members' ? 'bg-blue-500 text-white shadow-lg' : 'text-neutral-400 hover:text-white'}`}
      >
        My House
      </Link>
      <Link
        href="/leaderboard?tab=clan"
        className={`flex-1 text-center py-2 rounded-lg font-bold transition-all ${activeTab === 'clan' ? 'bg-blue-500 text-white shadow-lg' : 'text-neutral-400 hover:text-white'}`}
      >
        Standings
      </Link>
    </div>
  );


  return (
    <FeedWrapper>
      <div className="flex w-full flex-col items-center">
        <Image
          src="/leaderboard.svg"
          alt="Leaderboard"
          height={90}
          width={90}
          className="mb-6"
        />

        <h1 className="text-center text-2xl font-bold text-white mb-2">
          {activeTab === 'clan' ? 'Clan Standings' : 'Leaderboard'}
        </h1>
        <p className="mb-6 text-center text-lg text-neutral-400">
          {activeTab === 'clan' ? 'Which house will reign supreme?' : 'See where you stand among other learners in the community.'}
        </p>

        {renderTabs()}

        <Separator className="mb-4 h-0.5 rounded-full bg-border" />

        {activeTab === 'clan' ? (
          <div className="w-full space-y-4">
            {clans.map((clan, i) => (
              <div
                key={clan.name}
                className="flex w-full items-center rounded-xl p-4 border border-white/10 bg-white/5 hover:bg-white/10 transition-all group"
              >
                <p className="mr-6 font-bold text-2xl text-neutral-500 group-hover:text-amber-500 transition-colors">
                  {i + 1}
                </p>
                <div
                  className="h-14 w-14 rounded-full flex items-center justify-center text-3xl mr-6 shadow-xl"
                  style={{ backgroundColor: clan.color + '20', border: `2px solid ${clan.color}` }}
                >
                  {clan.icon}
                </div>
                <div className="flex-1">
                  <p className="font-bold text-xl text-white">
                    House {clan.name}
                  </p>
                  <p className="text-sm text-neutral-400">
                    {clan.memberCount} Members
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg text-blue-400">
                    {clan.points.toLocaleString()}
                  </p>
                  <p className="text-xs text-neutral-500 uppercase tracking-widest">
                    Total XP
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="w-full space-y-2">
            {leaderboard.map((user, i) => {
              const house = getHouseInfo(user.house);
              return (
                <div
                  key={user.userId}
                  className={`flex w-full items-center rounded-xl p-3 px-4 hover:bg-white/5 transition-colors border ${user.userId === userProgress.userId ? 'bg-blue-900/20 border-blue-500/50 shadow-blue-500/10 shadow-lg' : 'border-transparent'
                    }`}
                >
                  <p className="mr-4 font-bold text-amber-500 min-w-[20px]">
                    {i + 1}
                  </p>

                  <div className="relative">
                    <Avatar className="h-12 w-12 border-2 border-border shadow-md">
                      <AvatarImage
                        src={user.userImageSrc || "/mascot.svg"}
                        className="object-cover"
                      />
                    </Avatar>
                    <div
                      className="absolute -bottom-1 -right-1 h-6 w-6 rounded-full flex items-center justify-center text-xs border-2 border-background shadow-lg"
                      style={{ backgroundColor: house.color }}
                      title={`House ${house.name}`}
                    >
                      {house.icon}
                    </div>
                  </div>

                  <div className="ml-4 flex-1">
                    <p className="font-bold text-white flex items-center gap-x-2">
                      {user.userName}
                      {user.userId === userProgress.userId && (
                        <span className="text-[10px] bg-blue-500 px-1.5 py-0.5 rounded-sm uppercase tracking-tighter">You</span>
                      )}
                    </p>
                    <p className="text-xs font-semibold" style={{ color: house.color }}>
                      House {house.name}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="font-bold text-white">
                      {user.points} XP
                    </p>
                  </div>
                </div>
              );
            })}
            {leaderboard.length === 0 && (
              <div className="text-center py-10">
                <p className="text-neutral-500">No data found in Firebase for this category.</p>
              </div>
            )}
          </div>
        )}

      </div>
    </FeedWrapper>
  );
};

export default LeaderboardPage;

