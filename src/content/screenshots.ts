export type AppScreenshot = {
  id: string;
  src: string;
  alt: string;
  title: string;
  width: number;
  height: number;
  category:
    | "home"
    | "login"
    | "register"
    | "deposit"
    | "withdraw"
    | "support"
    | "bonus"
    | "invite"
    | "brand";
};

/** Full Baji321 app screenshot library (UI captures + brand assets). */
export const SCREENSHOT_LIBRARY: AppScreenshot[] = [
  {
    id: "home-lobby",
    src: "/baji321app-game-home-lobby-aviator-jackpot.webp",
    alt: "Baji321 home lobby showing Aviator, jackpot and Hot games",
    title: "Home Lobby",
    width: 596,
    height: 1024,
    category: "home",
  },
  {
    id: "login",
    src: "/baji321app-game-login-popup-mystery.webp",
    alt: "Baji321 login popup for Pakistani mobile accounts",
    title: "Login",
    width: 596,
    height: 1024,
    category: "login",
  },
  {
    id: "register",
    src: "/baji321app-game-register-popup-mystery.webp",
    alt: "Baji321 registration popup for new Android accounts",
    title: "Register",
    width: 596,
    height: 1024,
    category: "register",
  },
  {
    id: "registration-success",
    src: "/baji321app-game-registration-success-rewards.webp",
    alt: "Baji321 registration success screen with welcome rewards",
    title: "Registration Success",
    width: 596,
    height: 1024,
    category: "register",
  },
  {
    id: "deposit-online-green",
    src: "/baji321app-game-deposit-online-methods-green.webp",
    alt: "Baji321 deposit screen with online wallet methods",
    title: "Deposit Methods",
    width: 596,
    height: 1024,
    category: "deposit",
  },
  {
    id: "deposit-online",
    src: "/baji321app-game-deposit-online-methods.webp",
    alt: "Baji321 online wallet deposit method list",
    title: "Online Wallet Deposit",
    width: 966,
    height: 1672,
    category: "deposit",
  },
  {
    id: "deposit-promotions",
    src: "/baji321app-game-deposit-promotions-list.webp",
    alt: "Baji321 deposit promotions list with bonus offers",
    title: "Deposit Promotions",
    width: 966,
    height: 1672,
    category: "deposit",
  },
  {
    id: "first-deposit-reward",
    src: "/baji321app-game-first-deposit-extra-reward-green.webp",
    alt: "Baji321 first deposit extra reward offer screen",
    title: "First Deposit Reward",
    width: 596,
    height: 1024,
    category: "deposit",
  },
  {
    id: "deposit-usdt-green",
    src: "/baji321app-game-deposit-crypto-usdt-green.webp",
    alt: "Baji321 USDT crypto deposit screen",
    title: "USDT Deposit",
    width: 596,
    height: 1024,
    category: "deposit",
  },
  {
    id: "deposit-usdt",
    src: "/baji321app-game-deposit-crypto-usdt.webp",
    alt: "Baji321 USDT deposit channel details",
    title: "USDT Channel",
    width: 966,
    height: 1672,
    category: "deposit",
  },
  {
    id: "deposit-crypto-transfer",
    src: "/baji321app-game-deposit-crypto-transfer.webp",
    alt: "Baji321 crypto transfer deposit confirmation",
    title: "Crypto Transfer",
    width: 596,
    height: 1024,
    category: "deposit",
  },
  {
    id: "deposit-erc20",
    src: "/baji321app-game-deposit-crypto-erc20.webp",
    alt: "Baji321 ERC20 crypto deposit screen",
    title: "ERC20 Deposit",
    width: 966,
    height: 1672,
    category: "deposit",
  },
  {
    id: "deposit-vip-tiers",
    src: "/baji321app-game-deposit-crypto-vip-tiers.webp",
    alt: "Baji321 crypto deposit VIP tier bonuses",
    title: "Crypto VIP Tiers",
    width: 966,
    height: 1672,
    category: "deposit",
  },
  {
    id: "withdraw-request",
    src: "/baji321app-game-request-withdrawal-normal.webp",
    alt: "Baji321 withdrawal request screen",
    title: "Withdraw Request",
    width: 964,
    height: 1654,
    category: "withdraw",
  },
  {
    id: "withdraw-password",
    src: "/baji321app-game-withdrawal-password-setup.webp",
    alt: "Baji321 withdrawal password setup screen",
    title: "Withdrawal Password",
    width: 964,
    height: 1654,
    category: "withdraw",
  },
  {
    id: "receiving-accounts",
    src: "/baji321app-game-receiving-account-methods.webp",
    alt: "Baji321 receiving account methods for cash-out",
    title: "Receiving Accounts",
    width: 964,
    height: 1654,
    category: "withdraw",
  },
  {
    id: "withdraw-crypto",
    src: "/baji321app-game-withdrawal-convert-to-crypto.webp",
    alt: "Baji321 convert withdrawal to crypto screen",
    title: "Withdraw to Crypto",
    width: 964,
    height: 1654,
    category: "withdraw",
  },
  {
    id: "withdraw-no-wallet",
    src: "/baji321app-game-withdrawal-no-wallet-link.webp",
    alt: "Baji321 withdrawal screen when no wallet is linked",
    title: "Link Wallet First",
    width: 964,
    height: 1654,
    category: "withdraw",
  },
  {
    id: "withdraw-to-deposit-bonus",
    src: "/baji321app-game-withdraw-to-deposit-bonus.webp",
    alt: "Baji321 withdraw-to-deposit bonus offer screen",
    title: "Withdraw to Deposit Bonus",
    width: 596,
    height: 1024,
    category: "withdraw",
  },
  {
    id: "support",
    src: "/baji321app-game-message-center-support.webp",
    alt: "Baji321 message center and support inbox",
    title: "Support Center",
    width: 966,
    height: 1672,
    category: "support",
  },
  {
    id: "invite-chests",
    src: "/baji321app-game-refer-friends-chests-popup.webp",
    alt: "Baji321 invite friends and chest rewards popup",
    title: "Invite & Earn",
    width: 596,
    height: 1024,
    category: "invite",
  },
  {
    id: "daily-missions",
    src: "/baji321app-game-daily-mission-invite-rewards.webp",
    alt: "Baji321 daily mission and invite rewards screen",
    title: "Daily Missions",
    width: 596,
    height: 1024,
    category: "invite",
  },
  {
    id: "bonus-wheel",
    src: "/baji321app-game-bonus-wheel-999.webp",
    alt: "Baji321 bonus wheel reward screen",
    title: "Bonus Wheel",
    width: 596,
    height: 1024,
    category: "bonus",
  },
  {
    id: "lucky-draw",
    src: "/baji321app-game-lucky-draw-wheel-green.webp",
    alt: "Baji321 lucky draw wheel promotions screen",
    title: "Lucky Draw",
    width: 596,
    height: 1024,
    category: "bonus",
  },
  {
    id: "claim-tomorrow",
    src: "/baji321app-game-available-to-claim-tomorrow.webp",
    alt: "Baji321 reward available to claim tomorrow popup",
    title: "Claim Tomorrow",
    width: 596,
    height: 1024,
    category: "bonus",
  },
  {
    id: "official-logo",
    src: "/baji321app-game-official-logo.webp",
    alt: "Baji321 official square logo",
    title: "Official Logo",
    width: 512,
    height: 512,
    category: "brand",
  },
  {
    id: "header-logo",
    src: "/baji321app-game-header-logo.webp",
    alt: "Baji321 header banner logo",
    title: "Header Logo",
    width: 1024,
    height: 310,
    category: "brand",
  },
  {
    id: "banner-logo",
    src: "/baji321app-game-baji321-banner-logo.webp",
    alt: "Baji321 compact banner logo",
    title: "Banner Logo",
    width: 330,
    height: 100,
    category: "brand",
  },
  {
    id: "finder-icons",
    src: "/baji321app-game-finder-webp-icons.webp",
    alt: "Baji321 game finder category icons strip",
    title: "Game Finder Icons",
    width: 1514,
    height: 374,
    category: "home",
  },
];

export function getScreenshot(id: string) {
  return SCREENSHOT_LIBRARY.find((shot) => shot.id === id);
}

export function getScreenshotsByCategory(
  category: AppScreenshot["category"] | AppScreenshot["category"][],
) {
  const cats = Array.isArray(category) ? category : [category];
  return SCREENSHOT_LIBRARY.filter((shot) => cats.includes(shot.category));
}

/** Phone-frame gallery used on the homepage (all core app flows). */
export const HOME_GALLERY_IDS = [
  "home-lobby",
  "login",
  "register",
  "registration-success",
  "deposit-online-green",
  "deposit-usdt-green",
  "withdraw-request",
  "withdraw-password",
  "support",
  "invite-chests",
  "bonus-wheel",
  "lucky-draw",
] as const;

export const HOME_GALLERY = HOME_GALLERY_IDS.map((id) => {
  const shot = getScreenshot(id);
  if (!shot) throw new Error(`Missing screenshot: ${id}`);
  return shot;
});
