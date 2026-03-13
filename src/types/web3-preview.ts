export type CampaignFundingMode = "fiat" | "hybrid";

export type WalletRolloutStage = "beta" | "live";

export type WalletDonationChainStatus = "pending" | "confirmed";

export type CampaignWeb3Preview = {
  fundingMode: CampaignFundingMode;
  walletDonationEnabled: boolean;
  walletRolloutStage: WalletRolloutStage | null;
  network: string;
  registryAddress: string;
  treasuryAddress: string;
  acceptedTokens: readonly string[];
  settlementModel: string;
  receiptWindow: string;
  walletRaisedAmount: number;
  walletDonorCount: number;
};

export type WalletDonationPreview = {
  donationId: string;
  network: string;
  tokenSymbol: string;
  tokenAmount: string;
  walletAddress: string;
  txHash: string;
  blockReference: string;
  chainStatus: WalletDonationChainStatus;
};
