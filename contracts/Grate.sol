// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.30;

import {UUPSUpgradeable} from "@openzeppelin/contracts/proxy/utils/UUPSUpgradeable.sol";
import {Initializable} from "@openzeppelin/contracts/proxy/utils/Initializable.sol";

contract Grate is UUPSUpgradeable, Initializable  {

    address public u1;
    uint256 public u2;

    function initialize(address _u1, uint256 _u2) initializer public {
        u1 = _u1;
        u2 = _u2;
    }

    function _authorizeUpgrade(address) internal override {}
}
