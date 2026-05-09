import type {
  CampaignWeb3Preview,
  WalletDonationPreview,
} from "@/types/web3-preview";

const DEFAULT_CAMPAIGN_WEB3_PREVIEW: CampaignWeb3Preview = {
  fundingMode: "fiat",
  walletDonationEnabled: false,
  walletRolloutStage: null,
  network: "Paseo Asset Hub",
  registryAddress: "15oF4uVJwmo4TdGW7VfQxNLavjCXviqxT9S1MgbjMNHr6Sp5",
  treasuryAddress: "14Gjs1TD93gnwEBfDMHoCgsuf1s2TVKUP6Z1qKmAZnZ8cW5q",
  acceptedTokens: [],
  settlementModel: "Standard donations with public proof",
  receiptWindow: "60 minutes",
  walletRaisedAmount: 0,
  walletDonorCount: 0,
};

const CAMPAIGN_WEB3_PREVIEWS: Readonly<Record<string, CampaignWeb3Preview>> = {
  "don-001": {
    fundingMode: "hybrid",
    walletDonationEnabled: true,
    walletRolloutStage: "beta",
    network: "Paseo Asset Hub",
    registryAddress: "13UVJyLnbVp9RBZYFwFGyDvVd1y27Tt8tkntv6Q7JVPhFsTB",
    treasuryAddress: "16ZL8yLyXv3V3L3z9ofR1ovFLziyXaN1DPq4yffMAZ9czzBD",
    acceptedTokens: ["DOT", "USDC"],
    settlementModel: "Standard checkout plus wallet payments",
    receiptWindow: "30 minutes",
    walletRaisedAmount: 16350,
    walletDonorCount: 11,
  },
  "don-002": {
    fundingMode: "hybrid",
    walletDonationEnabled: true,
    walletRolloutStage: "beta",
    network: "Paseo Asset Hub",
    registryAddress: "12mP4sjCfKbDyMRAEyLpkeHeoYtS5USY4x34n9NMwQrcEyoh",
    treasuryAddress: "15rUwQbCRoZkSCFCvUTLNQfHpf8j5gC9aqiMhh7HBAYTxYey",
    acceptedTokens: ["DOT", "USDC", "USDT"],
    settlementModel: "Standard checkout plus wallet payments",
    receiptWindow: "15 minutes",
    walletRaisedAmount: 48200,
    walletDonorCount: 19,
  },
} as const;

const WALLET_DONATION_PREVIEWS: Readonly<
  Record<string, WalletDonationPreview>
> = {
  "my-don-001": {
    donationId: "my-don-001",
    network: "Paseo Asset Hub",
    tokenSymbol: "USDC",
    tokenAmount: "88.20",
    walletAddress: "14E5nqKAp3oAJcmzgZhUD2RcptBeUBScxKHnJvZJDH8R7AHB",
    txHash:
      "0x4d8ed2a9c4b1f5a2d9bfc71e80f9c746c3ea8c6a8d4bce4a11d8fd8f9d7291a5",
    blockReference: "Block 24,829,104",
    chainStatus: "confirmed",
  },
} as const;

export function getCampaignWeb3Preview(
  campaignId: string,
): CampaignWeb3Preview {
  return CAMPAIGN_WEB3_PREVIEWS[campaignId] ?? DEFAULT_CAMPAIGN_WEB3_PREVIEW;
}

export function getWalletDonationPreview(
  donationId: string,
): WalletDonationPreview | undefined {
  return WALLET_DONATION_PREVIEWS[donationId];
}

export function formatCompactIdentifier(
  value: string,
  leading = 6,
  trailing = 4,
): string {
  if (value.length <= leading + trailing) {
    return value;
  }

  return `${value.slice(0, leading)}...${value.slice(-trailing)}`;
}
