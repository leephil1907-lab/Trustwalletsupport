export const walletOptions = [
  "Trust Wallet",
  "MetaMask",
  "Coinbase Wallet",
  "Phantom",
  "Exodus",
  "Other",
] as const;

export type WalletOption = (typeof walletOptions)[number];

export type SupportTopic = {
  value: string;
  label: string;
  tag: string;
  description: string;
  aliases: readonly string[];
  featured: boolean;
};

/**
 * One source of truth for support categories. `value` is the stable value sent
 * to the API; `label` is the customer-facing name used on the homepage.
 */
export const supportTopics: readonly SupportTopic[] = [
  {
    value: "Wallet access or recovery",
    label: "Wallet setup & recovery",
    tag: "Getting started",
    description: "Install, restore, back up, change devices, and regain wallet access.",
    aliases: ["Wallet setup & recovery", "I need help restoring a wallet"],
    featured: true,
  },
  {
    value: "Pending or missing transaction",
    label: "Send, receive & transfers",
    tag: "Transactions",
    description: "Pending transactions, wrong networks, missing deposits, and confirmations.",
    aliases: ["My transaction is pending"],
    featured: true,
  },
  {
    value: "Missing token or balance",
    label: "Missing token or balance",
    tag: "Assets",
    description: "Find missing balances, check networks, and add custom tokens.",
    aliases: ["My balance or token is missing"],
    featured: false,
  },
  {
    value: "Buy, sell or cash out",
    label: "Buy, sell & cash out",
    tag: "Payments",
    description: "Payment providers, card purchases, limits, refunds, and cash-outs.",
    aliases: ["I can't buy crypto"],
    featured: true,
  },
  {
    value: "Swap or network fee",
    label: "Swaps, tokens & fees",
    tag: "Assets",
    description: "Failed swaps, slippage, custom tokens, balances, and network fees.",
    aliases: ["A swap failed"],
    featured: true,
  },
  {
    value: "Staking or rewards",
    label: "Staking or rewards",
    tag: "Earn",
    description: "Unstaking periods, reward estimates, validators, and claim status.",
    aliases: [],
    featured: true,
  },
  {
    value: "NFT or dApp connection",
    label: "NFTs & Web3 connections",
    tag: "Web3",
    description: "dApps, browser issues, NFT visibility, and connection permissions.",
    aliases: [],
    featured: true,
  },
  {
    value: "Security concern",
    label: "Security concern",
    tag: "Security",
    description: "Suspicious messages, unauthorized approvals, phishing, and wallet safety.",
    aliases: ["I think I've encountered a scam"],
    featured: false,
  },
  {
    value: "Other",
    label: "Other",
    tag: "Other",
    description: "Tell us about another wallet or support issue.",
    aliases: [],
    featured: false,
  },
];

export const quickRoutes = [
  { label: "My transaction is pending", topic: "Pending or missing transaction" },
  { label: "My balance or token is missing", topic: "Missing token or balance" },
  { label: "I can't buy crypto", topic: "Buy, sell or cash out" },
  { label: "A swap failed", topic: "Swap or network fee" },
  { label: "I need help restoring a wallet", topic: "Wallet access or recovery" },
  { label: "I think I've encountered a scam", topic: "Security concern" },
] as const;

/** Accept both stable values and older/customer-friendly labels from links. */
export function normalizeSupportTopic(value: string | null): string {
  if (!value) return "";
  const normalized = value.trim().toLowerCase();
  const match = supportTopics.find((topic) =>
    [topic.value, topic.label, ...topic.aliases].some(
      (candidate) => candidate.toLowerCase() === normalized,
    ),
  );
  return match?.value ?? "";
}

export function normalizeWallet(value: string | null): WalletOption {
  const normalized = value?.trim().toLowerCase();
  return walletOptions.find((wallet) => wallet.toLowerCase() === normalized) ?? "Trust Wallet";
}
