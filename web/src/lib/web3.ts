import { ethers } from "ethers";
import { CONTRACT_CONFIG } from "@/src/contracts/config";

export type UserInfo = {
  id: bigint;
  userAddress: string;
  role: string;
  status: number;
};

export class Web3Service {
  private provider: ethers.BrowserProvider | null;
  constructor(provider: ethers.BrowserProvider | null) {
    this.provider = provider;
  }

  private getContract() {
    if (!this.provider) throw new Error("No provider");
    if (!CONTRACT_CONFIG.address || CONTRACT_CONFIG.address === "0x0000000000000000000000000000000000000000")
      throw new Error("Contract address not configured");
    return new ethers.Contract(CONTRACT_CONFIG.address, CONTRACT_CONFIG.abi, this.provider);
  }

  async getUserInfo(address: string): Promise<UserInfo> {
    const c = this.getContract();
    const res = await c.getUserInfo(address);
    return {
      id: res.id as bigint,
      userAddress: res.userAddress as string,
      role: res.role as string,
      status: Number(res.status)
    };
  }

  async requestUserRole(role: string): Promise<void> {
    if (!this.provider) throw new Error("No provider");
    const signer = await this.provider.getSigner();
    const c = new ethers.Contract(CONTRACT_CONFIG.address, CONTRACT_CONFIG.abi, signer);
    const tx = await c.requestUserRole(role);
    await tx.wait?.();
  }

  async changeStatusUser(userAddress: string, status: number): Promise<void> {
    if (!this.provider) throw new Error("No provider");
    const signer = await this.provider.getSigner();
    const c = new ethers.Contract(CONTRACT_CONFIG.address, CONTRACT_CONFIG.abi, signer);
    const tx = await c.changeStatusUser(userAddress, status);
    await tx.wait?.();
  }

  async createToken(name: string, totalSupply: number, features: string, parentId: number): Promise<void> {
    if (!this.provider) throw new Error("No provider");
    const signer = await this.provider.getSigner();
    const c = new ethers.Contract(CONTRACT_CONFIG.address, CONTRACT_CONFIG.abi, signer);
    const tx = await c.createToken(name, BigInt(totalSupply), features, BigInt(parentId));
    await tx.wait?.();
  }

  async transfer(to: string, tokenId: number, amount: number): Promise<void> {
    if (!this.provider) throw new Error("No provider");
    const signer = await this.provider.getSigner();
    const c = new ethers.Contract(CONTRACT_CONFIG.address, CONTRACT_CONFIG.abi, signer);
    const tx = await c.transfer(to, BigInt(tokenId), BigInt(amount));
    await tx.wait?.();
  }

  async acceptTransfer(transferId: number): Promise<void> {
    if (!this.provider) throw new Error("No provider");
    const signer = await this.provider.getSigner();
    const c = new ethers.Contract(CONTRACT_CONFIG.address, CONTRACT_CONFIG.abi, signer);
    const tx = await c.acceptTransfer(BigInt(transferId));
    await tx.wait?.();
  }

  async rejectTransfer(transferId: number): Promise<void> {
    if (!this.provider) throw new Error("No provider");
    const signer = await this.provider.getSigner();
    const c = new ethers.Contract(CONTRACT_CONFIG.address, CONTRACT_CONFIG.abi, signer);
    const tx = await c.rejectTransfer(BigInt(transferId));
    await tx.wait?.();
  }

  async getUserTransfers(address: string): Promise<bigint[]> {
    const c = this.getContract();
    const ids: bigint[] = await c.getUserTransfers(address);
    return ids;
  }

  async getTransfer(transferId: number) {
    const c = this.getContract();
    return await c.getTransfer(BigInt(transferId));
  }

  async getToken(tokenId: number) {
    const c = this.getContract();
    return await c.getToken(BigInt(tokenId));
  }

  async getTokenBalance(tokenId: number, userAddress: string): Promise<bigint> {
    const c = this.getContract();
    const bal: bigint = await c.getTokenBalance(BigInt(tokenId), userAddress);
    return bal;
  }

  async getUserTokens(address: string): Promise<bigint[]> {
    const c = this.getContract();
    const ids: bigint[] = await c.getUserTokens(address);
    return ids;
  }
}
