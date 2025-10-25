// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Script, console} from "forge-std/Script.sol";
import {SupplyChain} from "../src/SupplyChain.sol";

contract DeployScript is Script {
    function run() external {
        // 1. Leer la clave privada desde Foundry (parámetro o variable de entorno)
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");

        // 2. Iniciar la transacción
        vm.startBroadcast(deployerPrivateKey);

        // 3. Desplegar el contrato
        SupplyChain supplyChain = new SupplyChain();

        // 4. Registrar la dirección desplegada
        console.log(unicode"✅ SupplyChain contract deployed at:", address(supplyChain));

        // 5. Finalizar la transmisión
        vm.stopBroadcast();
    }
}
