// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "forge-std/Test.sol";
import {SupplyChain} from "../src/SupplyChain.sol";

contract SupplyChainTest is Test {
    SupplyChain sc;

    function setUp() public {
        sc = new SupplyChain();
    }

    function testUserRegisteredEvent() public {
        vm.expectEmit(true, false, false, true);
        emit SupplyChain.UserRoleRequested(address(this), "Producer");
        sc.requestUserRole("Producer");
    }

    function testTokenCreatedEvent() public {
        vm.expectEmit(true, true, false, true);
        emit SupplyChain.TokenCreated(1, address(this), "Raw", 100);
        sc.createToken("Raw", 100, "{}", 0);
    }

    function testTransferInitiatedEvent() public {
        vm.expectEmit(true, true, true, true);
        emit SupplyChain.TransferRequested(1, address(this), address(0xBEEF), 1, 10);
        sc.transfer(address(0xBEEF), 1, 10);
    }
}
