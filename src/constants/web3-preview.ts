import type {
  CampaignWeb3Preview,
  WalletDonationPreview,
} from "@/types/web3-preview";

const DEFAULT_CAMPAIGN_WEB3_PREVIEW: CampaignWeb3Preview = {
  fundingMode: "fiat",
  walletDonationEnabled: false,
  walletRolloutStage: null,
  network: "Base Sepolia",
  registryAddress: "0x4A91f3c8B2E5D0A7eC1F7C11B908F6507B25F164",
  treasuryAddress: "0x7C28b0fD4B7a8A4f07fC1372b0c91A5a972f60D1",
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
    network: "Base Sepolia",
    registryAddress: "0x91C35d3B5e8A0bF9Cc2e7630C847f0f0b84EeF40",
    treasuryAddress: "0x39f2A11cD96EBA2458F6A611bE47AA9726F6407c",
    acceptedTokens: ["USDC", "ETH"],
    settlementModel: "Standard checkout plus wallet payments",
    receiptWindow: "30 minutes",
    walletRaisedAmount: 16350,
    walletDonorCount: 11,
  },
  "don-002": {
    fundingMode: "hybrid",
    walletDonationEnabled: true,
    walletRolloutStage: "beta",
    network: "Base Sepolia",
    registryAddress: "0x7a5E4DF4dB7C2f81A64C94f0c69428F3aA9aA225",
    treasuryAddress: "0x5DA4c77bFe29A3E4a0af2CF485F2D85A97a3bfE4",
    acceptedTokens: ["USDC", "ETH", "cbBTC"],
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
    network: "Base Sepolia",
    tokenSymbol: "USDC",
    tokenAmount: "88.20",
    walletAddress: "0x7b54E9Fa98fDd2bBeF4b745514dB6F02d1A8A2cC",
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
