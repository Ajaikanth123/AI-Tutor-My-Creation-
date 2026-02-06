
export const HOUSES = [
    { name: "Sapphire", color: "#3b82f6", icon: "💎" },
    { name: "Amber", color: "#f59e0b", icon: "🔥" },
    { name: "Slytherin", color: "#10b981", icon: "🐍" },
    { name: "Crimson", color: "#ef4444", icon: "⚔️" },
];

export const MOCK_USERS = [
    { userId: "1", userName: "Aria Shadow", userImageSrc: "/girl.svg", points: 2500, house: "Sapphire" },
    { userId: "2", userName: "Leo Blaze", userImageSrc: "/boy.svg", points: 2100, house: "Crimson" },
    { userId: "3", userName: "Luna Emerald", userImageSrc: "/woman.svg", points: 1950, house: "Slytherin" },
    { userId: "4", userName: "Felix Gold", userImageSrc: "/man.svg", points: 1800, house: "Amber" },
    { userId: "5", userName: "Nova Star", userImageSrc: "/robot.svg", points: 1750, house: "Sapphire" },
    { userId: "6", userName: "Kai Storm", userImageSrc: "/zombie.svg", points: 1600, house: "Crimson" },
    { userId: "7", userName: "Maya Leaf", userImageSrc: "/girl.svg", points: 1550, house: "Slytherin" },
    { userId: "8", userName: "Zane Sun", userImageSrc: "/boy.svg", points: 1400, house: "Amber" },
    { userId: "9", userName: "Ivy Frost", userImageSrc: "/woman.svg", points: 1350, house: "Sapphire" },
    { userId: "10", userName: "Bax Iron", userImageSrc: "/robot.svg", points: 1200, house: "Crimson" },
];

export const MOCK_CLANS = HOUSES.map(house => ({
    name: house.name,
    points: MOCK_USERS.filter(u => u.house === house.name).reduce((acc, u) => acc + u.points, 0),
    color: house.color,
    icon: house.icon,
    memberCount: MOCK_USERS.filter(u => u.house === house.name).length,
})).sort((a, b) => b.points - a.points);
