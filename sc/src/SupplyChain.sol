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
}


