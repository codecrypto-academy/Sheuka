// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract SupplyChain {
    enum UserStatus {
        Pending,
        Approved,
        Rejected,
        Canceled
    }

    enum TransferStatus {
        Pending,
        Accepted,
        Rejected
    }

    struct Token {
        uint256 id;
        address creator;
        string name;
        uint256 totalSupply;
        string features; // JSON string
        uint256 parentId;
        uint256 dateCreated;
        mapping(address => uint256) balance;
    }

    struct Transfer {
        uint256 id;
        address from;
        address to;
        uint256 tokenId;
        uint256 dateCreated;
        uint256 amount;
        TransferStatus status;
    }

    struct User {
        uint256 id;
        address userAddress;
        string role;
        UserStatus status;
    }

    address public admin;
    uint256 public nextTokenId = 1;
    uint256 public nextTransferId = 1;
    uint256 public nextUserId = 1;

    mapping(uint256 => Token) public tokens;
    mapping(uint256 => Transfer) public transfers;
    mapping(uint256 => User) public users;
    mapping(address => uint256) public addressToUserId;

    event TokenCreated(uint256 indexed tokenId, address indexed creator, string name, uint256 totalSupply);
    event TransferRequested(uint256 indexed transferId, address indexed from, address indexed to, uint256 tokenId, uint256 amount);
    event TransferAccepted(uint256 indexed transferId);
    event TransferRejected(uint256 indexed transferId);
    event UserRoleRequested(address indexed user, string role);
    event UserStatusChanged(address indexed user, UserStatus status);

    constructor() {
        admin = msg.sender;
    }

    function requestUserRole(string memory role) public {
        emit UserRoleRequested(msg.sender, role);
    }

    function createToken(string memory name, uint256 totalSupply, string memory features, uint256 parentId) public {
        uint256 newId = nextTokenId;
        nextTokenId = newId + 1;
        Token storage t = tokens[newId];
        t.id = newId;
        t.creator = msg.sender;
        t.name = name;
        t.totalSupply = totalSupply;
        t.features = features;
        t.parentId = parentId;
        t.dateCreated = block.timestamp;
        t.balance[msg.sender] = totalSupply;
        emit TokenCreated(newId, msg.sender, name, totalSupply);
    }

    function transfer(address to, uint256 tokenId, uint256 amount) public {
        uint256 newTransferId = nextTransferId;
        nextTransferId = newTransferId + 1;
        emit TransferRequested(newTransferId, msg.sender, to, tokenId, amount);
    }
}


