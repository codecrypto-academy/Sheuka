export const CONTRACT_CONFIG = {
  address: "0x0000000000000000000000000000000000000000", // TODO: set deployed address
  adminAddress: "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266",
  abi: [
    // getUserInfo(address) returns (uint256 id,address userAddress,string role,uint8 status)
    {
      inputs: [{ internalType: "address", name: "userAddress", type: "address" }],
      name: "getUserInfo",
      outputs: [
        { internalType: "uint256", name: "id", type: "uint256" },
        { internalType: "address", name: "userAddress", type: "address" },
        { internalType: "string", name: "role", type: "string" },
        { internalType: "uint8", name: "status", type: "uint8" }
      ],
      stateMutability: "view",
      type: "function"
    },
    // createToken(string,uint256,string,uint256)
    {
      inputs: [
        { internalType: "string", name: "name", type: "string" },
        { internalType: "uint256", name: "totalSupply", type: "uint256" },
        { internalType: "string", name: "features", type: "string" },
        { internalType: "uint256", name: "parentId", type: "uint256" }
      ],
      name: "createToken",
      outputs: [],
      stateMutability: "nonpayable",
      type: "function"
    },
    // requestUserRole(string)
    {
      inputs: [{ internalType: "string", name: "role", type: "string" }],
      name: "requestUserRole",
      outputs: [],
      stateMutability: "nonpayable",
      type: "function"
    },
    // changeStatusUser(address,uint8)
    {
      inputs: [
        { internalType: "address", name: "userAddress", type: "address" },
        { internalType: "uint8", name: "newStatus", type: "uint8" }
      ],
      name: "changeStatusUser",
      outputs: [],
      stateMutability: "nonpayable",
      type: "function"
    }
  ]
};
