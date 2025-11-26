// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.30;

import {UUPSUpgradeable} from "@openzeppelin/contracts/proxy/utils/UUPSUpgradeable.sol";
import {Initializable} from "@openzeppelin/contracts/proxy/utils/Initializable.sol";
import {ERC1967Utils} from "@openzeppelin/contracts/proxy/ERC1967/ERC1967Utils.sol";
import {StorageSlot} from "@openzeppelin/contracts/utils/StorageSlot.sol";

interface IEmptyUpgradeable {
    function getAdmin() external view returns (address);
}

contract EmptyUpgradeable is UUPSUpgradeable, Initializable {
    bytes32 private constant _ADMIN_STORAGE_LOCATION =
    0x509783e1a58a9e90733726afb25902abc2d9ea28bcce5532c5734dc1dbfbf700;

    modifier onlyProxyAdmin() {
        _onlyProxyAdmin();
        _;
    }

    /// @custom:oz-upgrades-unsafe-allow constructor
    constructor() {
        StorageSlot.getAddressSlot(_ADMIN_STORAGE_LOCATION).value = msg.sender;
        _disableInitializers();
    }

    function initialize() public initializer onlyProxyAdmin {
    }

    function _authorizeUpgrade(address newImplementation) internal override onlyProxyAdmin {}

    function getAdmin() public view returns (address) {
        return StorageSlot.getAddressSlot(_ADMIN_STORAGE_LOCATION).value;
    }

    function _onlyProxyAdmin() internal view {
        require(
            getAdmin() == msg.sender || IEmptyUpgradeable(ERC1967Utils.getImplementation()).getAdmin() == msg.sender,
            "EmptyUpgradeable: not proxy admin"
        );
    }
}
