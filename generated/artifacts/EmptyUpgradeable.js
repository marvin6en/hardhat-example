export const Artifact_EmptyUpgradeable = /** @type {const} **/ ({
  "contractName": "EmptyUpgradeable",
  "sourceName": "contracts/EmptyUpgradeable.sol",
  "abi": [
    {
      "inputs": [],
      "stateMutability": "nonpayable",
      "type": "constructor"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "target",
          "type": "address"
        }
      ],
      "name": "AddressEmptyCode",
      "type": "error"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "implementation",
          "type": "address"
        }
      ],
      "name": "ERC1967InvalidImplementation",
      "type": "error"
    },
    {
      "inputs": [],
      "name": "ERC1967NonPayable",
      "type": "error"
    },
    {
      "inputs": [],
      "name": "FailedCall",
      "type": "error"
    },
    {
      "inputs": [],
      "name": "InvalidInitialization",
      "type": "error"
    },
    {
      "inputs": [],
      "name": "NotInitializing",
      "type": "error"
    },
    {
      "inputs": [],
      "name": "UUPSUnauthorizedCallContext",
      "type": "error"
    },
    {
      "inputs": [
        {
          "internalType": "bytes32",
          "name": "slot",
          "type": "bytes32"
        }
      ],
      "name": "UUPSUnsupportedProxiableUUID",
      "type": "error"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": false,
          "internalType": "uint64",
          "name": "version",
          "type": "uint64"
        }
      ],
      "name": "Initialized",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "address",
          "name": "implementation",
          "type": "address"
        }
      ],
      "name": "Upgraded",
      "type": "event"
    },
    {
      "inputs": [],
      "name": "UPGRADE_INTERFACE_VERSION",
      "outputs": [
        {
          "internalType": "string",
          "name": "",
          "type": "string"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "getAdmin",
      "outputs": [
        {
          "internalType": "address",
          "name": "",
          "type": "address"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "initialize",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "proxiableUUID",
      "outputs": [
        {
          "internalType": "bytes32",
          "name": "",
          "type": "bytes32"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "newImplementation",
          "type": "address"
        },
        {
          "internalType": "bytes",
          "name": "data",
          "type": "bytes"
        }
      ],
      "name": "upgradeToAndCall",
      "outputs": [],
      "stateMutability": "payable",
      "type": "function"
    }
  ],
  "bytecode": "0x60a06040523073ffffffffffffffffffffffffffffffffffffffff1660809073ffffffffffffffffffffffffffffffffffffffff16815250348015610042575f5ffd5b50336100757f509783e1a58a9e90733726afb25902abc2d9ea28bcce5532c5734dc1dbfbf7005f1b6100c760201b60201c565b5f015f6101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff1602179055506100c26100d060201b60201c565b61024b565b5f819050919050565b5f6100df6101ce60201b60201c565b9050805f0160089054906101000a900460ff1615610129576040517ff92ee8a900000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b67ffffffffffffffff8016815f015f9054906101000a900467ffffffffffffffff1667ffffffffffffffff16146101cb5767ffffffffffffffff815f015f6101000a81548167ffffffffffffffff021916908367ffffffffffffffff1602179055507fc7f505b2f371ae2175ee4913f4499e1f2633a7b5936321eed1cdaeb6115181d267ffffffffffffffff6040516101c29190610232565b60405180910390a15b50565b5f5f6101de6101e760201b60201c565b90508091505090565b5f7ff0c57e16840df040f15088dc2f81fe391c3923bec73e23a9662efc9c229c6a005f1b905090565b5f67ffffffffffffffff82169050919050565b61022c81610210565b82525050565b5f6020820190506102455f830184610223565b92915050565b608051610ecb6102715f395f818161035a015281816103af01526105690152610ecb5ff3fe608060405260043610610049575f3560e01c80634f1ef2861461004d57806352d1902d146100695780636e9960c3146100935780638129fc1c146100bd578063ad3cb1cc146100d3575b5f5ffd5b61006760048036038101906100629190610bf8565b6100fd565b005b348015610074575f5ffd5b5061007d61011c565b60405161008a9190610c6a565b60405180910390f35b34801561009e575f5ffd5b506100a761014d565b6040516100b49190610c92565b60405180910390f35b3480156100c8575f5ffd5b506100d16101a0565b005b3480156100de575f5ffd5b506100e761031f565b6040516100f49190610d0b565b60405180910390f35b610105610358565b61010e8261043e565b6101188282610449565b5050565b5f610125610567565b7f360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc5f1b905090565b5f6101797f509783e1a58a9e90733726afb25902abc2d9ea28bcce5532c5734dc1dbfbf7005f1b6105ee565b5f015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff16905090565b5f6101a96105f7565b90505f815f0160089054906101000a900460ff161590505f825f015f9054906101000a900467ffffffffffffffff1690505f5f8267ffffffffffffffff161480156101f15750825b90505f60018367ffffffffffffffff1614801561022457505f3073ffffffffffffffffffffffffffffffffffffffff163b145b905081158015610232575080155b15610269576040517ff92ee8a900000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b6001855f015f6101000a81548167ffffffffffffffff021916908367ffffffffffffffff16021790555083156102b6576001855f0160086101000a81548160ff0219169083151502179055505b6102be61060a565b8315610318575f855f0160086101000a81548160ff0219169083151502179055507fc7f505b2f371ae2175ee4913f4499e1f2633a7b5936321eed1cdaeb6115181d2600160405161030f9190610d80565b60405180910390a15b5050505050565b6040518060400160405280600581526020017f352e302e3000000000000000000000000000000000000000000000000000000081525081565b7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff163073ffffffffffffffffffffffffffffffffffffffff16148061040557507f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff166103ec61072a565b73ffffffffffffffffffffffffffffffffffffffff1614155b1561043c576040517fe07c8dba00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b565b61044661060a565b50565b8173ffffffffffffffffffffffffffffffffffffffff166352d1902d6040518163ffffffff1660e01b8152600401602060405180830381865afa9250505080156104b157506040513d601f19601f820116820180604052508101906104ae9190610dc3565b60015b6104f257816040517f4c9c8ce30000000000000000000000000000000000000000000000000000000081526004016104e99190610c92565b60405180910390fd5b7f360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc5f1b811461055857806040517faa1d49a400000000000000000000000000000000000000000000000000000000815260040161054f9190610c6a565b60405180910390fd5b610562838361077d565b505050565b7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff163073ffffffffffffffffffffffffffffffffffffffff16146105ec576040517fe07c8dba00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b565b5f819050919050565b5f5f6106016107ef565b90508091505090565b3373ffffffffffffffffffffffffffffffffffffffff1661062961014d565b73ffffffffffffffffffffffffffffffffffffffff1614806106e957503373ffffffffffffffffffffffffffffffffffffffff1661066561072a565b73ffffffffffffffffffffffffffffffffffffffff16636e9960c36040518163ffffffff1660e01b8152600401602060405180830381865afa1580156106ad573d5f5f3e3d5ffd5b505050506040513d601f19601f820116820180604052508101906106d19190610e02565b73ffffffffffffffffffffffffffffffffffffffff16145b610728576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161071f90610e77565b60405180910390fd5b565b5f6107567f360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc5f1b6105ee565b5f015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff16905090565b61078682610818565b8173ffffffffffffffffffffffffffffffffffffffff167fbc7cd75a20ee27fd9adebab32041f755214dbc6bffa90cc0225b39da2e5c2d3b60405160405180910390a25f815111156107e2576107dc82826108e1565b506107eb565b6107ea6109d2565b5b5050565b5f7ff0c57e16840df040f15088dc2f81fe391c3923bec73e23a9662efc9c229c6a005f1b905090565b5f8173ffffffffffffffffffffffffffffffffffffffff163b0361087357806040517f4c9c8ce300000000000000000000000000000000000000000000000000000000815260040161086a9190610c92565b60405180910390fd5b8061089f7f360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc5f1b6105ee565b5f015f6101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff16021790555050565b60605f6108ee8484610a0e565b905080801561092457505f610901610a22565b118061092357505f8473ffffffffffffffffffffffffffffffffffffffff163b115b5b1561093957610931610a29565b9150506109cc565b801561097c57836040517f9996b3150000000000000000000000000000000000000000000000000000000081526004016109739190610c92565b60405180910390fd5b5f610985610a22565b111561099857610993610a46565b6109ca565b6040517fd6bda27500000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b505b92915050565b5f341115610a0c576040517fb398979f00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b565b5f5f5f835160208501865af4905092915050565b5f3d905090565b606060405190503d81523d5f602083013e3d602001810160405290565b6040513d5f823e3d81fd5b5f604051905090565b5f5ffd5b5f5ffd5b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f610a8b82610a62565b9050919050565b610a9b81610a81565b8114610aa5575f5ffd5b50565b5f81359050610ab681610a92565b92915050565b5f5ffd5b5f5ffd5b5f601f19601f8301169050919050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52604160045260245ffd5b610b0a82610ac4565b810181811067ffffffffffffffff82111715610b2957610b28610ad4565b5b80604052505050565b5f610b3b610a51565b9050610b478282610b01565b919050565b5f67ffffffffffffffff821115610b6657610b65610ad4565b5b610b6f82610ac4565b9050602081019050919050565b828183375f83830152505050565b5f610b9c610b9784610b4c565b610b32565b905082815260208101848484011115610bb857610bb7610ac0565b5b610bc3848285610b7c565b509392505050565b5f82601f830112610bdf57610bde610abc565b5b8135610bef848260208601610b8a565b91505092915050565b5f5f60408385031215610c0e57610c0d610a5a565b5b5f610c1b85828601610aa8565b925050602083013567ffffffffffffffff811115610c3c57610c3b610a5e565b5b610c4885828601610bcb565b9150509250929050565b5f819050919050565b610c6481610c52565b82525050565b5f602082019050610c7d5f830184610c5b565b92915050565b610c8c81610a81565b82525050565b5f602082019050610ca55f830184610c83565b92915050565b5f81519050919050565b5f82825260208201905092915050565b8281835e5f83830152505050565b5f610cdd82610cab565b610ce78185610cb5565b9350610cf7818560208601610cc5565b610d0081610ac4565b840191505092915050565b5f6020820190508181035f830152610d238184610cd3565b905092915050565b5f819050919050565b5f67ffffffffffffffff82169050919050565b5f819050919050565b5f610d6a610d65610d6084610d2b565b610d47565b610d34565b9050919050565b610d7a81610d50565b82525050565b5f602082019050610d935f830184610d71565b92915050565b610da281610c52565b8114610dac575f5ffd5b50565b5f81519050610dbd81610d99565b92915050565b5f60208284031215610dd857610dd7610a5a565b5b5f610de584828501610daf565b91505092915050565b5f81519050610dfc81610a92565b92915050565b5f60208284031215610e1757610e16610a5a565b5b5f610e2484828501610dee565b91505092915050565b7f456d7074795570677261646561626c653a206e6f742061646d696e00000000005f82015250565b5f610e61601b83610cb5565b9150610e6c82610e2d565b602082019050919050565b5f6020820190508181035f830152610e8e81610e55565b905091905056fea26469706673582212206c53dccc91f2debd7f635768de933507d71f5a44523549feeb269bc60569487664736f6c634300081e0033",
  "deployedBytecode": "0x608060405260043610610049575f3560e01c80634f1ef2861461004d57806352d1902d146100695780636e9960c3146100935780638129fc1c146100bd578063ad3cb1cc146100d3575b5f5ffd5b61006760048036038101906100629190610bf8565b6100fd565b005b348015610074575f5ffd5b5061007d61011c565b60405161008a9190610c6a565b60405180910390f35b34801561009e575f5ffd5b506100a761014d565b6040516100b49190610c92565b60405180910390f35b3480156100c8575f5ffd5b506100d16101a0565b005b3480156100de575f5ffd5b506100e761031f565b6040516100f49190610d0b565b60405180910390f35b610105610358565b61010e8261043e565b6101188282610449565b5050565b5f610125610567565b7f360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc5f1b905090565b5f6101797f509783e1a58a9e90733726afb25902abc2d9ea28bcce5532c5734dc1dbfbf7005f1b6105ee565b5f015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff16905090565b5f6101a96105f7565b90505f815f0160089054906101000a900460ff161590505f825f015f9054906101000a900467ffffffffffffffff1690505f5f8267ffffffffffffffff161480156101f15750825b90505f60018367ffffffffffffffff1614801561022457505f3073ffffffffffffffffffffffffffffffffffffffff163b145b905081158015610232575080155b15610269576040517ff92ee8a900000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b6001855f015f6101000a81548167ffffffffffffffff021916908367ffffffffffffffff16021790555083156102b6576001855f0160086101000a81548160ff0219169083151502179055505b6102be61060a565b8315610318575f855f0160086101000a81548160ff0219169083151502179055507fc7f505b2f371ae2175ee4913f4499e1f2633a7b5936321eed1cdaeb6115181d2600160405161030f9190610d80565b60405180910390a15b5050505050565b6040518060400160405280600581526020017f352e302e3000000000000000000000000000000000000000000000000000000081525081565b7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff163073ffffffffffffffffffffffffffffffffffffffff16148061040557507f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff166103ec61072a565b73ffffffffffffffffffffffffffffffffffffffff1614155b1561043c576040517fe07c8dba00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b565b61044661060a565b50565b8173ffffffffffffffffffffffffffffffffffffffff166352d1902d6040518163ffffffff1660e01b8152600401602060405180830381865afa9250505080156104b157506040513d601f19601f820116820180604052508101906104ae9190610dc3565b60015b6104f257816040517f4c9c8ce30000000000000000000000000000000000000000000000000000000081526004016104e99190610c92565b60405180910390fd5b7f360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc5f1b811461055857806040517faa1d49a400000000000000000000000000000000000000000000000000000000815260040161054f9190610c6a565b60405180910390fd5b610562838361077d565b505050565b7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff163073ffffffffffffffffffffffffffffffffffffffff16146105ec576040517fe07c8dba00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b565b5f819050919050565b5f5f6106016107ef565b90508091505090565b3373ffffffffffffffffffffffffffffffffffffffff1661062961014d565b73ffffffffffffffffffffffffffffffffffffffff1614806106e957503373ffffffffffffffffffffffffffffffffffffffff1661066561072a565b73ffffffffffffffffffffffffffffffffffffffff16636e9960c36040518163ffffffff1660e01b8152600401602060405180830381865afa1580156106ad573d5f5f3e3d5ffd5b505050506040513d601f19601f820116820180604052508101906106d19190610e02565b73ffffffffffffffffffffffffffffffffffffffff16145b610728576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161071f90610e77565b60405180910390fd5b565b5f6107567f360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc5f1b6105ee565b5f015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff16905090565b61078682610818565b8173ffffffffffffffffffffffffffffffffffffffff167fbc7cd75a20ee27fd9adebab32041f755214dbc6bffa90cc0225b39da2e5c2d3b60405160405180910390a25f815111156107e2576107dc82826108e1565b506107eb565b6107ea6109d2565b5b5050565b5f7ff0c57e16840df040f15088dc2f81fe391c3923bec73e23a9662efc9c229c6a005f1b905090565b5f8173ffffffffffffffffffffffffffffffffffffffff163b0361087357806040517f4c9c8ce300000000000000000000000000000000000000000000000000000000815260040161086a9190610c92565b60405180910390fd5b8061089f7f360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc5f1b6105ee565b5f015f6101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff16021790555050565b60605f6108ee8484610a0e565b905080801561092457505f610901610a22565b118061092357505f8473ffffffffffffffffffffffffffffffffffffffff163b115b5b1561093957610931610a29565b9150506109cc565b801561097c57836040517f9996b3150000000000000000000000000000000000000000000000000000000081526004016109739190610c92565b60405180910390fd5b5f610985610a22565b111561099857610993610a46565b6109ca565b6040517fd6bda27500000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b505b92915050565b5f341115610a0c576040517fb398979f00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b565b5f5f5f835160208501865af4905092915050565b5f3d905090565b606060405190503d81523d5f602083013e3d602001810160405290565b6040513d5f823e3d81fd5b5f604051905090565b5f5ffd5b5f5ffd5b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f610a8b82610a62565b9050919050565b610a9b81610a81565b8114610aa5575f5ffd5b50565b5f81359050610ab681610a92565b92915050565b5f5ffd5b5f5ffd5b5f601f19601f8301169050919050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52604160045260245ffd5b610b0a82610ac4565b810181811067ffffffffffffffff82111715610b2957610b28610ad4565b5b80604052505050565b5f610b3b610a51565b9050610b478282610b01565b919050565b5f67ffffffffffffffff821115610b6657610b65610ad4565b5b610b6f82610ac4565b9050602081019050919050565b828183375f83830152505050565b5f610b9c610b9784610b4c565b610b32565b905082815260208101848484011115610bb857610bb7610ac0565b5b610bc3848285610b7c565b509392505050565b5f82601f830112610bdf57610bde610abc565b5b8135610bef848260208601610b8a565b91505092915050565b5f5f60408385031215610c0e57610c0d610a5a565b5b5f610c1b85828601610aa8565b925050602083013567ffffffffffffffff811115610c3c57610c3b610a5e565b5b610c4885828601610bcb565b9150509250929050565b5f819050919050565b610c6481610c52565b82525050565b5f602082019050610c7d5f830184610c5b565b92915050565b610c8c81610a81565b82525050565b5f602082019050610ca55f830184610c83565b92915050565b5f81519050919050565b5f82825260208201905092915050565b8281835e5f83830152505050565b5f610cdd82610cab565b610ce78185610cb5565b9350610cf7818560208601610cc5565b610d0081610ac4565b840191505092915050565b5f6020820190508181035f830152610d238184610cd3565b905092915050565b5f819050919050565b5f67ffffffffffffffff82169050919050565b5f819050919050565b5f610d6a610d65610d6084610d2b565b610d47565b610d34565b9050919050565b610d7a81610d50565b82525050565b5f602082019050610d935f830184610d71565b92915050565b610da281610c52565b8114610dac575f5ffd5b50565b5f81519050610dbd81610d99565b92915050565b5f60208284031215610dd857610dd7610a5a565b5b5f610de584828501610daf565b91505092915050565b5f81519050610dfc81610a92565b92915050565b5f60208284031215610e1757610e16610a5a565b5b5f610e2484828501610dee565b91505092915050565b7f456d7074795570677261646561626c653a206e6f742061646d696e00000000005f82015250565b5f610e61601b83610cb5565b9150610e6c82610e2d565b602082019050919050565b5f6020820190508181035f830152610e8e81610e55565b905091905056fea26469706673582212206c53dccc91f2debd7f635768de933507d71f5a44523549feeb269bc60569487664736f6c634300081e0033",
  "linkReferences": {},
  "deployedLinkReferences": {},
  "immutableReferences": {
    "618": [
      {
        "length": 32,
        "start": 858
      },
      {
        "length": 32,
        "start": 943
      },
      {
        "length": 32,
        "start": 1385
      }
    ]
  },
  "inputSourceName": "project/contracts/EmptyUpgradeable.sol",
  "devdoc": {
    "errors": {
      "AddressEmptyCode(address)": [
        {
          "details": "There's no code at `target` (it is not a contract)."
        }
      ],
      "ERC1967InvalidImplementation(address)": [
        {
          "details": "The `implementation` of the proxy is invalid."
        }
      ],
      "ERC1967NonPayable()": [
        {
          "details": "An upgrade function sees `msg.value > 0` that may be lost."
        }
      ],
      "FailedCall()": [
        {
          "details": "A call to an address target failed. The target may have reverted."
        }
      ],
      "InvalidInitialization()": [
        {
          "details": "The contract is already initialized."
        }
      ],
      "NotInitializing()": [
        {
          "details": "The contract is not initializing."
        }
      ],
      "UUPSUnauthorizedCallContext()": [
        {
          "details": "The call is from an unauthorized context."
        }
      ],
      "UUPSUnsupportedProxiableUUID(bytes32)": [
        {
          "details": "The storage `slot` is unsupported as a UUID."
        }
      ]
    },
    "events": {
      "Initialized(uint64)": {
        "details": "Triggered when the contract has been initialized or reinitialized."
      },
      "Upgraded(address)": {
        "details": "Emitted when the implementation is upgraded."
      }
    },
    "kind": "dev",
    "methods": {
      "constructor": {
        "custom:oz-upgrades-unsafe-allow": "constructor"
      },
      "proxiableUUID()": {
        "details": "Implementation of the ERC-1822 {proxiableUUID} function. This returns the storage slot used by the implementation. It is used to validate the implementation's compatibility when performing an upgrade. IMPORTANT: A proxy pointing at a proxiable contract should not be considered proxiable itself, because this risks bricking a proxy that upgrades to it, by delegating to itself until out of gas. Thus it is critical that this function revert if invoked through a proxy. This is guaranteed by the `notDelegated` modifier."
      },
      "upgradeToAndCall(address,bytes)": {
        "custom:oz-upgrades-unsafe-allow-reachable": "delegatecall",
        "details": "Upgrade the implementation of the proxy to `newImplementation`, and subsequently execute the function call encoded in `data`. Calls {_authorizeUpgrade}. Emits an {Upgraded} event."
      }
    },
    "version": 1
  },
  "evm": {
    "bytecode": {
      "functionDebugData": {
        "@_1511": {
          "entryPoint": null,
          "id": 1511,
          "parameterSlots": 0,
          "returnSlots": 0
        },
        "@_disableInitializers_556": {
          "entryPoint": 208,
          "id": 556,
          "parameterSlots": 0,
          "returnSlots": 0
        },
        "@_getInitializableStorage_601": {
          "entryPoint": 462,
          "id": 601,
          "parameterSlots": 0,
          "returnSlots": 1
        },
        "@_initializableStorageSlot_587": {
          "entryPoint": 487,
          "id": 587,
          "parameterSlots": 0,
          "returnSlots": 1
        },
        "@getAddressSlot_1374": {
          "entryPoint": 199,
          "id": 1374,
          "parameterSlots": 1,
          "returnSlots": 1
        },
        "abi_encode_t_uint64_to_t_uint64_fromStack": {
          "entryPoint": 547,
          "id": null,
          "parameterSlots": 2,
          "returnSlots": 0
        },
        "abi_encode_tuple_t_uint64__to_t_uint64__fromStack_reversed": {
          "entryPoint": 562,
          "id": null,
          "parameterSlots": 2,
          "returnSlots": 1
        },
        "cleanup_t_uint64": {
          "entryPoint": 528,
          "id": null,
          "parameterSlots": 1,
          "returnSlots": 1
        }
      },
      "generatedSources": [
        {
          "ast": {
            "nativeSrc": "0:456:11",
            "nodeType": "YulBlock",
            "src": "0:456:11",
            "statements": [
              {
                "body": {
                  "nativeSrc": "51:57:11",
                  "nodeType": "YulBlock",
                  "src": "51:57:11",
                  "statements": [
                    {
                      "nativeSrc": "61:41:11",
                      "nodeType": "YulAssignment",
                      "src": "61:41:11",
                      "value": {
                        "arguments": [
                          {
                            "name": "value",
                            "nativeSrc": "76:5:11",
                            "nodeType": "YulIdentifier",
                            "src": "76:5:11"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "83:18:11",
                            "nodeType": "YulLiteral",
                            "src": "83:18:11",
                            "type": "",
                            "value": "0xffffffffffffffff"
                          }
                        ],
                        "functionName": {
                          "name": "and",
                          "nativeSrc": "72:3:11",
                          "nodeType": "YulIdentifier",
                          "src": "72:3:11"
                        },
                        "nativeSrc": "72:30:11",
                        "nodeType": "YulFunctionCall",
                        "src": "72:30:11"
                      },
                      "variableNames": [
                        {
                          "name": "cleaned",
                          "nativeSrc": "61:7:11",
                          "nodeType": "YulIdentifier",
                          "src": "61:7:11"
                        }
                      ]
                    }
                  ]
                },
                "name": "cleanup_t_uint64",
                "nativeSrc": "7:101:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "value",
                    "nativeSrc": "33:5:11",
                    "nodeType": "YulTypedName",
                    "src": "33:5:11",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "cleaned",
                    "nativeSrc": "43:7:11",
                    "nodeType": "YulTypedName",
                    "src": "43:7:11",
                    "type": ""
                  }
                ],
                "src": "7:101:11"
              },
              {
                "body": {
                  "nativeSrc": "177:52:11",
                  "nodeType": "YulBlock",
                  "src": "177:52:11",
                  "statements": [
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "pos",
                            "nativeSrc": "194:3:11",
                            "nodeType": "YulIdentifier",
                            "src": "194:3:11"
                          },
                          {
                            "arguments": [
                              {
                                "name": "value",
                                "nativeSrc": "216:5:11",
                                "nodeType": "YulIdentifier",
                                "src": "216:5:11"
                              }
                            ],
                            "functionName": {
                              "name": "cleanup_t_uint64",
                              "nativeSrc": "199:16:11",
                              "nodeType": "YulIdentifier",
                              "src": "199:16:11"
                            },
                            "nativeSrc": "199:23:11",
                            "nodeType": "YulFunctionCall",
                            "src": "199:23:11"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nativeSrc": "187:6:11",
                          "nodeType": "YulIdentifier",
                          "src": "187:6:11"
                        },
                        "nativeSrc": "187:36:11",
                        "nodeType": "YulFunctionCall",
                        "src": "187:36:11"
                      },
                      "nativeSrc": "187:36:11",
                      "nodeType": "YulExpressionStatement",
                      "src": "187:36:11"
                    }
                  ]
                },
                "name": "abi_encode_t_uint64_to_t_uint64_fromStack",
                "nativeSrc": "114:115:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "value",
                    "nativeSrc": "165:5:11",
                    "nodeType": "YulTypedName",
                    "src": "165:5:11",
                    "type": ""
                  },
                  {
                    "name": "pos",
                    "nativeSrc": "172:3:11",
                    "nodeType": "YulTypedName",
                    "src": "172:3:11",
                    "type": ""
                  }
                ],
                "src": "114:115:11"
              },
              {
                "body": {
                  "nativeSrc": "331:122:11",
                  "nodeType": "YulBlock",
                  "src": "331:122:11",
                  "statements": [
                    {
                      "nativeSrc": "341:26:11",
                      "nodeType": "YulAssignment",
                      "src": "341:26:11",
                      "value": {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nativeSrc": "353:9:11",
                            "nodeType": "YulIdentifier",
                            "src": "353:9:11"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "364:2:11",
                            "nodeType": "YulLiteral",
                            "src": "364:2:11",
                            "type": "",
                            "value": "32"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nativeSrc": "349:3:11",
                          "nodeType": "YulIdentifier",
                          "src": "349:3:11"
                        },
                        "nativeSrc": "349:18:11",
                        "nodeType": "YulFunctionCall",
                        "src": "349:18:11"
                      },
                      "variableNames": [
                        {
                          "name": "tail",
                          "nativeSrc": "341:4:11",
                          "nodeType": "YulIdentifier",
                          "src": "341:4:11"
                        }
                      ]
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "value0",
                            "nativeSrc": "419:6:11",
                            "nodeType": "YulIdentifier",
                            "src": "419:6:11"
                          },
                          {
                            "arguments": [
                              {
                                "name": "headStart",
                                "nativeSrc": "432:9:11",
                                "nodeType": "YulIdentifier",
                                "src": "432:9:11"
                              },
                              {
                                "kind": "number",
                                "nativeSrc": "443:1:11",
                                "nodeType": "YulLiteral",
                                "src": "443:1:11",
                                "type": "",
                                "value": "0"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nativeSrc": "428:3:11",
                              "nodeType": "YulIdentifier",
                              "src": "428:3:11"
                            },
                            "nativeSrc": "428:17:11",
                            "nodeType": "YulFunctionCall",
                            "src": "428:17:11"
                          }
                        ],
                        "functionName": {
                          "name": "abi_encode_t_uint64_to_t_uint64_fromStack",
                          "nativeSrc": "377:41:11",
                          "nodeType": "YulIdentifier",
                          "src": "377:41:11"
                        },
                        "nativeSrc": "377:69:11",
                        "nodeType": "YulFunctionCall",
                        "src": "377:69:11"
                      },
                      "nativeSrc": "377:69:11",
                      "nodeType": "YulExpressionStatement",
                      "src": "377:69:11"
                    }
                  ]
                },
                "name": "abi_encode_tuple_t_uint64__to_t_uint64__fromStack_reversed",
                "nativeSrc": "235:218:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "headStart",
                    "nativeSrc": "303:9:11",
                    "nodeType": "YulTypedName",
                    "src": "303:9:11",
                    "type": ""
                  },
                  {
                    "name": "value0",
                    "nativeSrc": "315:6:11",
                    "nodeType": "YulTypedName",
                    "src": "315:6:11",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "tail",
                    "nativeSrc": "326:4:11",
                    "nodeType": "YulTypedName",
                    "src": "326:4:11",
                    "type": ""
                  }
                ],
                "src": "235:218:11"
              }
            ]
          },
          "contents": "{\n\n    function cleanup_t_uint64(value) -> cleaned {\n        cleaned := and(value, 0xffffffffffffffff)\n    }\n\n    function abi_encode_t_uint64_to_t_uint64_fromStack(value, pos) {\n        mstore(pos, cleanup_t_uint64(value))\n    }\n\n    function abi_encode_tuple_t_uint64__to_t_uint64__fromStack_reversed(headStart , value0) -> tail {\n        tail := add(headStart, 32)\n\n        abi_encode_t_uint64_to_t_uint64_fromStack(value0,  add(headStart, 0))\n\n    }\n\n}\n",
          "id": 11,
          "language": "Yul",
          "name": "#utility.yul"
        }
      ],
      "linkReferences": {},
      "object": "60a06040523073ffffffffffffffffffffffffffffffffffffffff1660809073ffffffffffffffffffffffffffffffffffffffff16815250348015610042575f5ffd5b50336100757f509783e1a58a9e90733726afb25902abc2d9ea28bcce5532c5734dc1dbfbf7005f1b6100c760201b60201c565b5f015f6101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff1602179055506100c26100d060201b60201c565b61024b565b5f819050919050565b5f6100df6101ce60201b60201c565b9050805f0160089054906101000a900460ff1615610129576040517ff92ee8a900000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b67ffffffffffffffff8016815f015f9054906101000a900467ffffffffffffffff1667ffffffffffffffff16146101cb5767ffffffffffffffff815f015f6101000a81548167ffffffffffffffff021916908367ffffffffffffffff1602179055507fc7f505b2f371ae2175ee4913f4499e1f2633a7b5936321eed1cdaeb6115181d267ffffffffffffffff6040516101c29190610232565b60405180910390a15b50565b5f5f6101de6101e760201b60201c565b90508091505090565b5f7ff0c57e16840df040f15088dc2f81fe391c3923bec73e23a9662efc9c229c6a005f1b905090565b5f67ffffffffffffffff82169050919050565b61022c81610210565b82525050565b5f6020820190506102455f830184610223565b92915050565b608051610ecb6102715f395f818161035a015281816103af01526105690152610ecb5ff3fe608060405260043610610049575f3560e01c80634f1ef2861461004d57806352d1902d146100695780636e9960c3146100935780638129fc1c146100bd578063ad3cb1cc146100d3575b5f5ffd5b61006760048036038101906100629190610bf8565b6100fd565b005b348015610074575f5ffd5b5061007d61011c565b60405161008a9190610c6a565b60405180910390f35b34801561009e575f5ffd5b506100a761014d565b6040516100b49190610c92565b60405180910390f35b3480156100c8575f5ffd5b506100d16101a0565b005b3480156100de575f5ffd5b506100e761031f565b6040516100f49190610d0b565b60405180910390f35b610105610358565b61010e8261043e565b6101188282610449565b5050565b5f610125610567565b7f360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc5f1b905090565b5f6101797f509783e1a58a9e90733726afb25902abc2d9ea28bcce5532c5734dc1dbfbf7005f1b6105ee565b5f015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff16905090565b5f6101a96105f7565b90505f815f0160089054906101000a900460ff161590505f825f015f9054906101000a900467ffffffffffffffff1690505f5f8267ffffffffffffffff161480156101f15750825b90505f60018367ffffffffffffffff1614801561022457505f3073ffffffffffffffffffffffffffffffffffffffff163b145b905081158015610232575080155b15610269576040517ff92ee8a900000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b6001855f015f6101000a81548167ffffffffffffffff021916908367ffffffffffffffff16021790555083156102b6576001855f0160086101000a81548160ff0219169083151502179055505b6102be61060a565b8315610318575f855f0160086101000a81548160ff0219169083151502179055507fc7f505b2f371ae2175ee4913f4499e1f2633a7b5936321eed1cdaeb6115181d2600160405161030f9190610d80565b60405180910390a15b5050505050565b6040518060400160405280600581526020017f352e302e3000000000000000000000000000000000000000000000000000000081525081565b7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff163073ffffffffffffffffffffffffffffffffffffffff16148061040557507f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff166103ec61072a565b73ffffffffffffffffffffffffffffffffffffffff1614155b1561043c576040517fe07c8dba00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b565b61044661060a565b50565b8173ffffffffffffffffffffffffffffffffffffffff166352d1902d6040518163ffffffff1660e01b8152600401602060405180830381865afa9250505080156104b157506040513d601f19601f820116820180604052508101906104ae9190610dc3565b60015b6104f257816040517f4c9c8ce30000000000000000000000000000000000000000000000000000000081526004016104e99190610c92565b60405180910390fd5b7f360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc5f1b811461055857806040517faa1d49a400000000000000000000000000000000000000000000000000000000815260040161054f9190610c6a565b60405180910390fd5b610562838361077d565b505050565b7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff163073ffffffffffffffffffffffffffffffffffffffff16146105ec576040517fe07c8dba00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b565b5f819050919050565b5f5f6106016107ef565b90508091505090565b3373ffffffffffffffffffffffffffffffffffffffff1661062961014d565b73ffffffffffffffffffffffffffffffffffffffff1614806106e957503373ffffffffffffffffffffffffffffffffffffffff1661066561072a565b73ffffffffffffffffffffffffffffffffffffffff16636e9960c36040518163ffffffff1660e01b8152600401602060405180830381865afa1580156106ad573d5f5f3e3d5ffd5b505050506040513d601f19601f820116820180604052508101906106d19190610e02565b73ffffffffffffffffffffffffffffffffffffffff16145b610728576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161071f90610e77565b60405180910390fd5b565b5f6107567f360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc5f1b6105ee565b5f015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff16905090565b61078682610818565b8173ffffffffffffffffffffffffffffffffffffffff167fbc7cd75a20ee27fd9adebab32041f755214dbc6bffa90cc0225b39da2e5c2d3b60405160405180910390a25f815111156107e2576107dc82826108e1565b506107eb565b6107ea6109d2565b5b5050565b5f7ff0c57e16840df040f15088dc2f81fe391c3923bec73e23a9662efc9c229c6a005f1b905090565b5f8173ffffffffffffffffffffffffffffffffffffffff163b0361087357806040517f4c9c8ce300000000000000000000000000000000000000000000000000000000815260040161086a9190610c92565b60405180910390fd5b8061089f7f360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc5f1b6105ee565b5f015f6101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff16021790555050565b60605f6108ee8484610a0e565b905080801561092457505f610901610a22565b118061092357505f8473ffffffffffffffffffffffffffffffffffffffff163b115b5b1561093957610931610a29565b9150506109cc565b801561097c57836040517f9996b3150000000000000000000000000000000000000000000000000000000081526004016109739190610c92565b60405180910390fd5b5f610985610a22565b111561099857610993610a46565b6109ca565b6040517fd6bda27500000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b505b92915050565b5f341115610a0c576040517fb398979f00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b565b5f5f5f835160208501865af4905092915050565b5f3d905090565b606060405190503d81523d5f602083013e3d602001810160405290565b6040513d5f823e3d81fd5b5f604051905090565b5f5ffd5b5f5ffd5b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f610a8b82610a62565b9050919050565b610a9b81610a81565b8114610aa5575f5ffd5b50565b5f81359050610ab681610a92565b92915050565b5f5ffd5b5f5ffd5b5f601f19601f8301169050919050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52604160045260245ffd5b610b0a82610ac4565b810181811067ffffffffffffffff82111715610b2957610b28610ad4565b5b80604052505050565b5f610b3b610a51565b9050610b478282610b01565b919050565b5f67ffffffffffffffff821115610b6657610b65610ad4565b5b610b6f82610ac4565b9050602081019050919050565b828183375f83830152505050565b5f610b9c610b9784610b4c565b610b32565b905082815260208101848484011115610bb857610bb7610ac0565b5b610bc3848285610b7c565b509392505050565b5f82601f830112610bdf57610bde610abc565b5b8135610bef848260208601610b8a565b91505092915050565b5f5f60408385031215610c0e57610c0d610a5a565b5b5f610c1b85828601610aa8565b925050602083013567ffffffffffffffff811115610c3c57610c3b610a5e565b5b610c4885828601610bcb565b9150509250929050565b5f819050919050565b610c6481610c52565b82525050565b5f602082019050610c7d5f830184610c5b565b92915050565b610c8c81610a81565b82525050565b5f602082019050610ca55f830184610c83565b92915050565b5f81519050919050565b5f82825260208201905092915050565b8281835e5f83830152505050565b5f610cdd82610cab565b610ce78185610cb5565b9350610cf7818560208601610cc5565b610d0081610ac4565b840191505092915050565b5f6020820190508181035f830152610d238184610cd3565b905092915050565b5f819050919050565b5f67ffffffffffffffff82169050919050565b5f819050919050565b5f610d6a610d65610d6084610d2b565b610d47565b610d34565b9050919050565b610d7a81610d50565b82525050565b5f602082019050610d935f830184610d71565b92915050565b610da281610c52565b8114610dac575f5ffd5b50565b5f81519050610dbd81610d99565b92915050565b5f60208284031215610dd857610dd7610a5a565b5b5f610de584828501610daf565b91505092915050565b5f81519050610dfc81610a92565b92915050565b5f60208284031215610e1757610e16610a5a565b5b5f610e2484828501610dee565b91505092915050565b7f456d7074795570677261646561626c653a206e6f742061646d696e00000000005f82015250565b5f610e61601b83610cb5565b9150610e6c82610e2d565b602082019050919050565b5f6020820190508181035f830152610e8e81610e55565b905091905056fea26469706673582212206c53dccc91f2debd7f635768de933507d71f5a44523549feeb269bc60569487664736f6c634300081e0033",
      "opcodes": "PUSH1 0xA0 PUSH1 0x40 MSTORE ADDRESS PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND PUSH1 0x80 SWAP1 PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND DUP2 MSTORE POP CALLVALUE DUP1 ISZERO PUSH2 0x42 JUMPI PUSH0 PUSH0 REVERT JUMPDEST POP CALLER PUSH2 0x75 PUSH32 0x509783E1A58A9E90733726AFB25902ABC2D9EA28BCCE5532C5734DC1DBFBF700 PUSH0 SHL PUSH2 0xC7 PUSH1 0x20 SHL PUSH1 0x20 SHR JUMP JUMPDEST PUSH0 ADD PUSH0 PUSH2 0x100 EXP DUP2 SLOAD DUP2 PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF MUL NOT AND SWAP1 DUP4 PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND MUL OR SWAP1 SSTORE POP PUSH2 0xC2 PUSH2 0xD0 PUSH1 0x20 SHL PUSH1 0x20 SHR JUMP JUMPDEST PUSH2 0x24B JUMP JUMPDEST PUSH0 DUP2 SWAP1 POP SWAP2 SWAP1 POP JUMP JUMPDEST PUSH0 PUSH2 0xDF PUSH2 0x1CE PUSH1 0x20 SHL PUSH1 0x20 SHR JUMP JUMPDEST SWAP1 POP DUP1 PUSH0 ADD PUSH1 0x8 SWAP1 SLOAD SWAP1 PUSH2 0x100 EXP SWAP1 DIV PUSH1 0xFF AND ISZERO PUSH2 0x129 JUMPI PUSH1 0x40 MLOAD PUSH32 0xF92EE8A900000000000000000000000000000000000000000000000000000000 DUP2 MSTORE PUSH1 0x4 ADD PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 REVERT JUMPDEST PUSH8 0xFFFFFFFFFFFFFFFF DUP1 AND DUP2 PUSH0 ADD PUSH0 SWAP1 SLOAD SWAP1 PUSH2 0x100 EXP SWAP1 DIV PUSH8 0xFFFFFFFFFFFFFFFF AND PUSH8 0xFFFFFFFFFFFFFFFF AND EQ PUSH2 0x1CB JUMPI PUSH8 0xFFFFFFFFFFFFFFFF DUP2 PUSH0 ADD PUSH0 PUSH2 0x100 EXP DUP2 SLOAD DUP2 PUSH8 0xFFFFFFFFFFFFFFFF MUL NOT AND SWAP1 DUP4 PUSH8 0xFFFFFFFFFFFFFFFF AND MUL OR SWAP1 SSTORE POP PUSH32 0xC7F505B2F371AE2175EE4913F4499E1F2633A7B5936321EED1CDAEB6115181D2 PUSH8 0xFFFFFFFFFFFFFFFF PUSH1 0x40 MLOAD PUSH2 0x1C2 SWAP2 SWAP1 PUSH2 0x232 JUMP JUMPDEST PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 LOG1 JUMPDEST POP JUMP JUMPDEST PUSH0 PUSH0 PUSH2 0x1DE PUSH2 0x1E7 PUSH1 0x20 SHL PUSH1 0x20 SHR JUMP JUMPDEST SWAP1 POP DUP1 SWAP2 POP POP SWAP1 JUMP JUMPDEST PUSH0 PUSH32 0xF0C57E16840DF040F15088DC2F81FE391C3923BEC73E23A9662EFC9C229C6A00 PUSH0 SHL SWAP1 POP SWAP1 JUMP JUMPDEST PUSH0 PUSH8 0xFFFFFFFFFFFFFFFF DUP3 AND SWAP1 POP SWAP2 SWAP1 POP JUMP JUMPDEST PUSH2 0x22C DUP2 PUSH2 0x210 JUMP JUMPDEST DUP3 MSTORE POP POP JUMP JUMPDEST PUSH0 PUSH1 0x20 DUP3 ADD SWAP1 POP PUSH2 0x245 PUSH0 DUP4 ADD DUP5 PUSH2 0x223 JUMP JUMPDEST SWAP3 SWAP2 POP POP JUMP JUMPDEST PUSH1 0x80 MLOAD PUSH2 0xECB PUSH2 0x271 PUSH0 CODECOPY PUSH0 DUP2 DUP2 PUSH2 0x35A ADD MSTORE DUP2 DUP2 PUSH2 0x3AF ADD MSTORE PUSH2 0x569 ADD MSTORE PUSH2 0xECB PUSH0 RETURN INVALID PUSH1 0x80 PUSH1 0x40 MSTORE PUSH1 0x4 CALLDATASIZE LT PUSH2 0x49 JUMPI PUSH0 CALLDATALOAD PUSH1 0xE0 SHR DUP1 PUSH4 0x4F1EF286 EQ PUSH2 0x4D JUMPI DUP1 PUSH4 0x52D1902D EQ PUSH2 0x69 JUMPI DUP1 PUSH4 0x6E9960C3 EQ PUSH2 0x93 JUMPI DUP1 PUSH4 0x8129FC1C EQ PUSH2 0xBD JUMPI DUP1 PUSH4 0xAD3CB1CC EQ PUSH2 0xD3 JUMPI JUMPDEST PUSH0 PUSH0 REVERT JUMPDEST PUSH2 0x67 PUSH1 0x4 DUP1 CALLDATASIZE SUB DUP2 ADD SWAP1 PUSH2 0x62 SWAP2 SWAP1 PUSH2 0xBF8 JUMP JUMPDEST PUSH2 0xFD JUMP JUMPDEST STOP JUMPDEST CALLVALUE DUP1 ISZERO PUSH2 0x74 JUMPI PUSH0 PUSH0 REVERT JUMPDEST POP PUSH2 0x7D PUSH2 0x11C JUMP JUMPDEST PUSH1 0x40 MLOAD PUSH2 0x8A SWAP2 SWAP1 PUSH2 0xC6A JUMP JUMPDEST PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 RETURN JUMPDEST CALLVALUE DUP1 ISZERO PUSH2 0x9E JUMPI PUSH0 PUSH0 REVERT JUMPDEST POP PUSH2 0xA7 PUSH2 0x14D JUMP JUMPDEST PUSH1 0x40 MLOAD PUSH2 0xB4 SWAP2 SWAP1 PUSH2 0xC92 JUMP JUMPDEST PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 RETURN JUMPDEST CALLVALUE DUP1 ISZERO PUSH2 0xC8 JUMPI PUSH0 PUSH0 REVERT JUMPDEST POP PUSH2 0xD1 PUSH2 0x1A0 JUMP JUMPDEST STOP JUMPDEST CALLVALUE DUP1 ISZERO PUSH2 0xDE JUMPI PUSH0 PUSH0 REVERT JUMPDEST POP PUSH2 0xE7 PUSH2 0x31F JUMP JUMPDEST PUSH1 0x40 MLOAD PUSH2 0xF4 SWAP2 SWAP1 PUSH2 0xD0B JUMP JUMPDEST PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 RETURN JUMPDEST PUSH2 0x105 PUSH2 0x358 JUMP JUMPDEST PUSH2 0x10E DUP3 PUSH2 0x43E JUMP JUMPDEST PUSH2 0x118 DUP3 DUP3 PUSH2 0x449 JUMP JUMPDEST POP POP JUMP JUMPDEST PUSH0 PUSH2 0x125 PUSH2 0x567 JUMP JUMPDEST PUSH32 0x360894A13BA1A3210667C828492DB98DCA3E2076CC3735A920A3CA505D382BBC PUSH0 SHL SWAP1 POP SWAP1 JUMP JUMPDEST PUSH0 PUSH2 0x179 PUSH32 0x509783E1A58A9E90733726AFB25902ABC2D9EA28BCCE5532C5734DC1DBFBF700 PUSH0 SHL PUSH2 0x5EE JUMP JUMPDEST PUSH0 ADD PUSH0 SWAP1 SLOAD SWAP1 PUSH2 0x100 EXP SWAP1 DIV PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND SWAP1 POP SWAP1 JUMP JUMPDEST PUSH0 PUSH2 0x1A9 PUSH2 0x5F7 JUMP JUMPDEST SWAP1 POP PUSH0 DUP2 PUSH0 ADD PUSH1 0x8 SWAP1 SLOAD SWAP1 PUSH2 0x100 EXP SWAP1 DIV PUSH1 0xFF AND ISZERO SWAP1 POP PUSH0 DUP3 PUSH0 ADD PUSH0 SWAP1 SLOAD SWAP1 PUSH2 0x100 EXP SWAP1 DIV PUSH8 0xFFFFFFFFFFFFFFFF AND SWAP1 POP PUSH0 PUSH0 DUP3 PUSH8 0xFFFFFFFFFFFFFFFF AND EQ DUP1 ISZERO PUSH2 0x1F1 JUMPI POP DUP3 JUMPDEST SWAP1 POP PUSH0 PUSH1 0x1 DUP4 PUSH8 0xFFFFFFFFFFFFFFFF AND EQ DUP1 ISZERO PUSH2 0x224 JUMPI POP PUSH0 ADDRESS PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND EXTCODESIZE EQ JUMPDEST SWAP1 POP DUP2 ISZERO DUP1 ISZERO PUSH2 0x232 JUMPI POP DUP1 ISZERO JUMPDEST ISZERO PUSH2 0x269 JUMPI PUSH1 0x40 MLOAD PUSH32 0xF92EE8A900000000000000000000000000000000000000000000000000000000 DUP2 MSTORE PUSH1 0x4 ADD PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 REVERT JUMPDEST PUSH1 0x1 DUP6 PUSH0 ADD PUSH0 PUSH2 0x100 EXP DUP2 SLOAD DUP2 PUSH8 0xFFFFFFFFFFFFFFFF MUL NOT AND SWAP1 DUP4 PUSH8 0xFFFFFFFFFFFFFFFF AND MUL OR SWAP1 SSTORE POP DUP4 ISZERO PUSH2 0x2B6 JUMPI PUSH1 0x1 DUP6 PUSH0 ADD PUSH1 0x8 PUSH2 0x100 EXP DUP2 SLOAD DUP2 PUSH1 0xFF MUL NOT AND SWAP1 DUP4 ISZERO ISZERO MUL OR SWAP1 SSTORE POP JUMPDEST PUSH2 0x2BE PUSH2 0x60A JUMP JUMPDEST DUP4 ISZERO PUSH2 0x318 JUMPI PUSH0 DUP6 PUSH0 ADD PUSH1 0x8 PUSH2 0x100 EXP DUP2 SLOAD DUP2 PUSH1 0xFF MUL NOT AND SWAP1 DUP4 ISZERO ISZERO MUL OR SWAP1 SSTORE POP PUSH32 0xC7F505B2F371AE2175EE4913F4499E1F2633A7B5936321EED1CDAEB6115181D2 PUSH1 0x1 PUSH1 0x40 MLOAD PUSH2 0x30F SWAP2 SWAP1 PUSH2 0xD80 JUMP JUMPDEST PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 LOG1 JUMPDEST POP POP POP POP POP JUMP JUMPDEST PUSH1 0x40 MLOAD DUP1 PUSH1 0x40 ADD PUSH1 0x40 MSTORE DUP1 PUSH1 0x5 DUP2 MSTORE PUSH1 0x20 ADD PUSH32 0x352E302E30000000000000000000000000000000000000000000000000000000 DUP2 MSTORE POP DUP2 JUMP JUMPDEST PUSH32 0x0 PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND ADDRESS PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND EQ DUP1 PUSH2 0x405 JUMPI POP PUSH32 0x0 PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND PUSH2 0x3EC PUSH2 0x72A JUMP JUMPDEST PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND EQ ISZERO JUMPDEST ISZERO PUSH2 0x43C JUMPI PUSH1 0x40 MLOAD PUSH32 0xE07C8DBA00000000000000000000000000000000000000000000000000000000 DUP2 MSTORE PUSH1 0x4 ADD PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 REVERT JUMPDEST JUMP JUMPDEST PUSH2 0x446 PUSH2 0x60A JUMP JUMPDEST POP JUMP JUMPDEST DUP2 PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND PUSH4 0x52D1902D PUSH1 0x40 MLOAD DUP2 PUSH4 0xFFFFFFFF AND PUSH1 0xE0 SHL DUP2 MSTORE PUSH1 0x4 ADD PUSH1 0x20 PUSH1 0x40 MLOAD DUP1 DUP4 SUB DUP2 DUP7 GAS STATICCALL SWAP3 POP POP POP DUP1 ISZERO PUSH2 0x4B1 JUMPI POP PUSH1 0x40 MLOAD RETURNDATASIZE PUSH1 0x1F NOT PUSH1 0x1F DUP3 ADD AND DUP3 ADD DUP1 PUSH1 0x40 MSTORE POP DUP2 ADD SWAP1 PUSH2 0x4AE SWAP2 SWAP1 PUSH2 0xDC3 JUMP JUMPDEST PUSH1 0x1 JUMPDEST PUSH2 0x4F2 JUMPI DUP2 PUSH1 0x40 MLOAD PUSH32 0x4C9C8CE300000000000000000000000000000000000000000000000000000000 DUP2 MSTORE PUSH1 0x4 ADD PUSH2 0x4E9 SWAP2 SWAP1 PUSH2 0xC92 JUMP JUMPDEST PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 REVERT JUMPDEST PUSH32 0x360894A13BA1A3210667C828492DB98DCA3E2076CC3735A920A3CA505D382BBC PUSH0 SHL DUP2 EQ PUSH2 0x558 JUMPI DUP1 PUSH1 0x40 MLOAD PUSH32 0xAA1D49A400000000000000000000000000000000000000000000000000000000 DUP2 MSTORE PUSH1 0x4 ADD PUSH2 0x54F SWAP2 SWAP1 PUSH2 0xC6A JUMP JUMPDEST PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 REVERT JUMPDEST PUSH2 0x562 DUP4 DUP4 PUSH2 0x77D JUMP JUMPDEST POP POP POP JUMP JUMPDEST PUSH32 0x0 PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND ADDRESS PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND EQ PUSH2 0x5EC JUMPI PUSH1 0x40 MLOAD PUSH32 0xE07C8DBA00000000000000000000000000000000000000000000000000000000 DUP2 MSTORE PUSH1 0x4 ADD PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 REVERT JUMPDEST JUMP JUMPDEST PUSH0 DUP2 SWAP1 POP SWAP2 SWAP1 POP JUMP JUMPDEST PUSH0 PUSH0 PUSH2 0x601 PUSH2 0x7EF JUMP JUMPDEST SWAP1 POP DUP1 SWAP2 POP POP SWAP1 JUMP JUMPDEST CALLER PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND PUSH2 0x629 PUSH2 0x14D JUMP JUMPDEST PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND EQ DUP1 PUSH2 0x6E9 JUMPI POP CALLER PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND PUSH2 0x665 PUSH2 0x72A JUMP JUMPDEST PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND PUSH4 0x6E9960C3 PUSH1 0x40 MLOAD DUP2 PUSH4 0xFFFFFFFF AND PUSH1 0xE0 SHL DUP2 MSTORE PUSH1 0x4 ADD PUSH1 0x20 PUSH1 0x40 MLOAD DUP1 DUP4 SUB DUP2 DUP7 GAS STATICCALL ISZERO DUP1 ISZERO PUSH2 0x6AD JUMPI RETURNDATASIZE PUSH0 PUSH0 RETURNDATACOPY RETURNDATASIZE PUSH0 REVERT JUMPDEST POP POP POP POP PUSH1 0x40 MLOAD RETURNDATASIZE PUSH1 0x1F NOT PUSH1 0x1F DUP3 ADD AND DUP3 ADD DUP1 PUSH1 0x40 MSTORE POP DUP2 ADD SWAP1 PUSH2 0x6D1 SWAP2 SWAP1 PUSH2 0xE02 JUMP JUMPDEST PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND EQ JUMPDEST PUSH2 0x728 JUMPI PUSH1 0x40 MLOAD PUSH32 0x8C379A000000000000000000000000000000000000000000000000000000000 DUP2 MSTORE PUSH1 0x4 ADD PUSH2 0x71F SWAP1 PUSH2 0xE77 JUMP JUMPDEST PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 REVERT JUMPDEST JUMP JUMPDEST PUSH0 PUSH2 0x756 PUSH32 0x360894A13BA1A3210667C828492DB98DCA3E2076CC3735A920A3CA505D382BBC PUSH0 SHL PUSH2 0x5EE JUMP JUMPDEST PUSH0 ADD PUSH0 SWAP1 SLOAD SWAP1 PUSH2 0x100 EXP SWAP1 DIV PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND SWAP1 POP SWAP1 JUMP JUMPDEST PUSH2 0x786 DUP3 PUSH2 0x818 JUMP JUMPDEST DUP2 PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND PUSH32 0xBC7CD75A20EE27FD9ADEBAB32041F755214DBC6BFFA90CC0225B39DA2E5C2D3B PUSH1 0x40 MLOAD PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 LOG2 PUSH0 DUP2 MLOAD GT ISZERO PUSH2 0x7E2 JUMPI PUSH2 0x7DC DUP3 DUP3 PUSH2 0x8E1 JUMP JUMPDEST POP PUSH2 0x7EB JUMP JUMPDEST PUSH2 0x7EA PUSH2 0x9D2 JUMP JUMPDEST JUMPDEST POP POP JUMP JUMPDEST PUSH0 PUSH32 0xF0C57E16840DF040F15088DC2F81FE391C3923BEC73E23A9662EFC9C229C6A00 PUSH0 SHL SWAP1 POP SWAP1 JUMP JUMPDEST PUSH0 DUP2 PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND EXTCODESIZE SUB PUSH2 0x873 JUMPI DUP1 PUSH1 0x40 MLOAD PUSH32 0x4C9C8CE300000000000000000000000000000000000000000000000000000000 DUP2 MSTORE PUSH1 0x4 ADD PUSH2 0x86A SWAP2 SWAP1 PUSH2 0xC92 JUMP JUMPDEST PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 REVERT JUMPDEST DUP1 PUSH2 0x89F PUSH32 0x360894A13BA1A3210667C828492DB98DCA3E2076CC3735A920A3CA505D382BBC PUSH0 SHL PUSH2 0x5EE JUMP JUMPDEST PUSH0 ADD PUSH0 PUSH2 0x100 EXP DUP2 SLOAD DUP2 PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF MUL NOT AND SWAP1 DUP4 PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND MUL OR SWAP1 SSTORE POP POP JUMP JUMPDEST PUSH1 0x60 PUSH0 PUSH2 0x8EE DUP5 DUP5 PUSH2 0xA0E JUMP JUMPDEST SWAP1 POP DUP1 DUP1 ISZERO PUSH2 0x924 JUMPI POP PUSH0 PUSH2 0x901 PUSH2 0xA22 JUMP JUMPDEST GT DUP1 PUSH2 0x923 JUMPI POP PUSH0 DUP5 PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND EXTCODESIZE GT JUMPDEST JUMPDEST ISZERO PUSH2 0x939 JUMPI PUSH2 0x931 PUSH2 0xA29 JUMP JUMPDEST SWAP2 POP POP PUSH2 0x9CC JUMP JUMPDEST DUP1 ISZERO PUSH2 0x97C JUMPI DUP4 PUSH1 0x40 MLOAD PUSH32 0x9996B31500000000000000000000000000000000000000000000000000000000 DUP2 MSTORE PUSH1 0x4 ADD PUSH2 0x973 SWAP2 SWAP1 PUSH2 0xC92 JUMP JUMPDEST PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 REVERT JUMPDEST PUSH0 PUSH2 0x985 PUSH2 0xA22 JUMP JUMPDEST GT ISZERO PUSH2 0x998 JUMPI PUSH2 0x993 PUSH2 0xA46 JUMP JUMPDEST PUSH2 0x9CA JUMP JUMPDEST PUSH1 0x40 MLOAD PUSH32 0xD6BDA27500000000000000000000000000000000000000000000000000000000 DUP2 MSTORE PUSH1 0x4 ADD PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 REVERT JUMPDEST POP JUMPDEST SWAP3 SWAP2 POP POP JUMP JUMPDEST PUSH0 CALLVALUE GT ISZERO PUSH2 0xA0C JUMPI PUSH1 0x40 MLOAD PUSH32 0xB398979F00000000000000000000000000000000000000000000000000000000 DUP2 MSTORE PUSH1 0x4 ADD PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 REVERT JUMPDEST JUMP JUMPDEST PUSH0 PUSH0 PUSH0 DUP4 MLOAD PUSH1 0x20 DUP6 ADD DUP7 GAS DELEGATECALL SWAP1 POP SWAP3 SWAP2 POP POP JUMP JUMPDEST PUSH0 RETURNDATASIZE SWAP1 POP SWAP1 JUMP JUMPDEST PUSH1 0x60 PUSH1 0x40 MLOAD SWAP1 POP RETURNDATASIZE DUP2 MSTORE RETURNDATASIZE PUSH0 PUSH1 0x20 DUP4 ADD RETURNDATACOPY RETURNDATASIZE PUSH1 0x20 ADD DUP2 ADD PUSH1 0x40 MSTORE SWAP1 JUMP JUMPDEST PUSH1 0x40 MLOAD RETURNDATASIZE PUSH0 DUP3 RETURNDATACOPY RETURNDATASIZE DUP2 REVERT JUMPDEST PUSH0 PUSH1 0x40 MLOAD SWAP1 POP SWAP1 JUMP JUMPDEST PUSH0 PUSH0 REVERT JUMPDEST PUSH0 PUSH0 REVERT JUMPDEST PUSH0 PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF DUP3 AND SWAP1 POP SWAP2 SWAP1 POP JUMP JUMPDEST PUSH0 PUSH2 0xA8B DUP3 PUSH2 0xA62 JUMP JUMPDEST SWAP1 POP SWAP2 SWAP1 POP JUMP JUMPDEST PUSH2 0xA9B DUP2 PUSH2 0xA81 JUMP JUMPDEST DUP2 EQ PUSH2 0xAA5 JUMPI PUSH0 PUSH0 REVERT JUMPDEST POP JUMP JUMPDEST PUSH0 DUP2 CALLDATALOAD SWAP1 POP PUSH2 0xAB6 DUP2 PUSH2 0xA92 JUMP JUMPDEST SWAP3 SWAP2 POP POP JUMP JUMPDEST PUSH0 PUSH0 REVERT JUMPDEST PUSH0 PUSH0 REVERT JUMPDEST PUSH0 PUSH1 0x1F NOT PUSH1 0x1F DUP4 ADD AND SWAP1 POP SWAP2 SWAP1 POP JUMP JUMPDEST PUSH32 0x4E487B7100000000000000000000000000000000000000000000000000000000 PUSH0 MSTORE PUSH1 0x41 PUSH1 0x4 MSTORE PUSH1 0x24 PUSH0 REVERT JUMPDEST PUSH2 0xB0A DUP3 PUSH2 0xAC4 JUMP JUMPDEST DUP2 ADD DUP2 DUP2 LT PUSH8 0xFFFFFFFFFFFFFFFF DUP3 GT OR ISZERO PUSH2 0xB29 JUMPI PUSH2 0xB28 PUSH2 0xAD4 JUMP JUMPDEST JUMPDEST DUP1 PUSH1 0x40 MSTORE POP POP POP JUMP JUMPDEST PUSH0 PUSH2 0xB3B PUSH2 0xA51 JUMP JUMPDEST SWAP1 POP PUSH2 0xB47 DUP3 DUP3 PUSH2 0xB01 JUMP JUMPDEST SWAP2 SWAP1 POP JUMP JUMPDEST PUSH0 PUSH8 0xFFFFFFFFFFFFFFFF DUP3 GT ISZERO PUSH2 0xB66 JUMPI PUSH2 0xB65 PUSH2 0xAD4 JUMP JUMPDEST JUMPDEST PUSH2 0xB6F DUP3 PUSH2 0xAC4 JUMP JUMPDEST SWAP1 POP PUSH1 0x20 DUP2 ADD SWAP1 POP SWAP2 SWAP1 POP JUMP JUMPDEST DUP3 DUP2 DUP4 CALLDATACOPY PUSH0 DUP4 DUP4 ADD MSTORE POP POP POP JUMP JUMPDEST PUSH0 PUSH2 0xB9C PUSH2 0xB97 DUP5 PUSH2 0xB4C JUMP JUMPDEST PUSH2 0xB32 JUMP JUMPDEST SWAP1 POP DUP3 DUP2 MSTORE PUSH1 0x20 DUP2 ADD DUP5 DUP5 DUP5 ADD GT ISZERO PUSH2 0xBB8 JUMPI PUSH2 0xBB7 PUSH2 0xAC0 JUMP JUMPDEST JUMPDEST PUSH2 0xBC3 DUP5 DUP3 DUP6 PUSH2 0xB7C JUMP JUMPDEST POP SWAP4 SWAP3 POP POP POP JUMP JUMPDEST PUSH0 DUP3 PUSH1 0x1F DUP4 ADD SLT PUSH2 0xBDF JUMPI PUSH2 0xBDE PUSH2 0xABC JUMP JUMPDEST JUMPDEST DUP2 CALLDATALOAD PUSH2 0xBEF DUP5 DUP3 PUSH1 0x20 DUP7 ADD PUSH2 0xB8A JUMP JUMPDEST SWAP2 POP POP SWAP3 SWAP2 POP POP JUMP JUMPDEST PUSH0 PUSH0 PUSH1 0x40 DUP4 DUP6 SUB SLT ISZERO PUSH2 0xC0E JUMPI PUSH2 0xC0D PUSH2 0xA5A JUMP JUMPDEST JUMPDEST PUSH0 PUSH2 0xC1B DUP6 DUP3 DUP7 ADD PUSH2 0xAA8 JUMP JUMPDEST SWAP3 POP POP PUSH1 0x20 DUP4 ADD CALLDATALOAD PUSH8 0xFFFFFFFFFFFFFFFF DUP2 GT ISZERO PUSH2 0xC3C JUMPI PUSH2 0xC3B PUSH2 0xA5E JUMP JUMPDEST JUMPDEST PUSH2 0xC48 DUP6 DUP3 DUP7 ADD PUSH2 0xBCB JUMP JUMPDEST SWAP2 POP POP SWAP3 POP SWAP3 SWAP1 POP JUMP JUMPDEST PUSH0 DUP2 SWAP1 POP SWAP2 SWAP1 POP JUMP JUMPDEST PUSH2 0xC64 DUP2 PUSH2 0xC52 JUMP JUMPDEST DUP3 MSTORE POP POP JUMP JUMPDEST PUSH0 PUSH1 0x20 DUP3 ADD SWAP1 POP PUSH2 0xC7D PUSH0 DUP4 ADD DUP5 PUSH2 0xC5B JUMP JUMPDEST SWAP3 SWAP2 POP POP JUMP JUMPDEST PUSH2 0xC8C DUP2 PUSH2 0xA81 JUMP JUMPDEST DUP3 MSTORE POP POP JUMP JUMPDEST PUSH0 PUSH1 0x20 DUP3 ADD SWAP1 POP PUSH2 0xCA5 PUSH0 DUP4 ADD DUP5 PUSH2 0xC83 JUMP JUMPDEST SWAP3 SWAP2 POP POP JUMP JUMPDEST PUSH0 DUP2 MLOAD SWAP1 POP SWAP2 SWAP1 POP JUMP JUMPDEST PUSH0 DUP3 DUP3 MSTORE PUSH1 0x20 DUP3 ADD SWAP1 POP SWAP3 SWAP2 POP POP JUMP JUMPDEST DUP3 DUP2 DUP4 MCOPY PUSH0 DUP4 DUP4 ADD MSTORE POP POP POP JUMP JUMPDEST PUSH0 PUSH2 0xCDD DUP3 PUSH2 0xCAB JUMP JUMPDEST PUSH2 0xCE7 DUP2 DUP6 PUSH2 0xCB5 JUMP JUMPDEST SWAP4 POP PUSH2 0xCF7 DUP2 DUP6 PUSH1 0x20 DUP7 ADD PUSH2 0xCC5 JUMP JUMPDEST PUSH2 0xD00 DUP2 PUSH2 0xAC4 JUMP JUMPDEST DUP5 ADD SWAP2 POP POP SWAP3 SWAP2 POP POP JUMP JUMPDEST PUSH0 PUSH1 0x20 DUP3 ADD SWAP1 POP DUP2 DUP2 SUB PUSH0 DUP4 ADD MSTORE PUSH2 0xD23 DUP2 DUP5 PUSH2 0xCD3 JUMP JUMPDEST SWAP1 POP SWAP3 SWAP2 POP POP JUMP JUMPDEST PUSH0 DUP2 SWAP1 POP SWAP2 SWAP1 POP JUMP JUMPDEST PUSH0 PUSH8 0xFFFFFFFFFFFFFFFF DUP3 AND SWAP1 POP SWAP2 SWAP1 POP JUMP JUMPDEST PUSH0 DUP2 SWAP1 POP SWAP2 SWAP1 POP JUMP JUMPDEST PUSH0 PUSH2 0xD6A PUSH2 0xD65 PUSH2 0xD60 DUP5 PUSH2 0xD2B JUMP JUMPDEST PUSH2 0xD47 JUMP JUMPDEST PUSH2 0xD34 JUMP JUMPDEST SWAP1 POP SWAP2 SWAP1 POP JUMP JUMPDEST PUSH2 0xD7A DUP2 PUSH2 0xD50 JUMP JUMPDEST DUP3 MSTORE POP POP JUMP JUMPDEST PUSH0 PUSH1 0x20 DUP3 ADD SWAP1 POP PUSH2 0xD93 PUSH0 DUP4 ADD DUP5 PUSH2 0xD71 JUMP JUMPDEST SWAP3 SWAP2 POP POP JUMP JUMPDEST PUSH2 0xDA2 DUP2 PUSH2 0xC52 JUMP JUMPDEST DUP2 EQ PUSH2 0xDAC JUMPI PUSH0 PUSH0 REVERT JUMPDEST POP JUMP JUMPDEST PUSH0 DUP2 MLOAD SWAP1 POP PUSH2 0xDBD DUP2 PUSH2 0xD99 JUMP JUMPDEST SWAP3 SWAP2 POP POP JUMP JUMPDEST PUSH0 PUSH1 0x20 DUP3 DUP5 SUB SLT ISZERO PUSH2 0xDD8 JUMPI PUSH2 0xDD7 PUSH2 0xA5A JUMP JUMPDEST JUMPDEST PUSH0 PUSH2 0xDE5 DUP5 DUP3 DUP6 ADD PUSH2 0xDAF JUMP JUMPDEST SWAP2 POP POP SWAP3 SWAP2 POP POP JUMP JUMPDEST PUSH0 DUP2 MLOAD SWAP1 POP PUSH2 0xDFC DUP2 PUSH2 0xA92 JUMP JUMPDEST SWAP3 SWAP2 POP POP JUMP JUMPDEST PUSH0 PUSH1 0x20 DUP3 DUP5 SUB SLT ISZERO PUSH2 0xE17 JUMPI PUSH2 0xE16 PUSH2 0xA5A JUMP JUMPDEST JUMPDEST PUSH0 PUSH2 0xE24 DUP5 DUP3 DUP6 ADD PUSH2 0xDEE JUMP JUMPDEST SWAP2 POP POP SWAP3 SWAP2 POP POP JUMP JUMPDEST PUSH32 0x456D7074795570677261646561626C653A206E6F742061646D696E0000000000 PUSH0 DUP3 ADD MSTORE POP JUMP JUMPDEST PUSH0 PUSH2 0xE61 PUSH1 0x1B DUP4 PUSH2 0xCB5 JUMP JUMPDEST SWAP2 POP PUSH2 0xE6C DUP3 PUSH2 0xE2D JUMP JUMPDEST PUSH1 0x20 DUP3 ADD SWAP1 POP SWAP2 SWAP1 POP JUMP JUMPDEST PUSH0 PUSH1 0x20 DUP3 ADD SWAP1 POP DUP2 DUP2 SUB PUSH0 DUP4 ADD MSTORE PUSH2 0xE8E DUP2 PUSH2 0xE55 JUMP JUMPDEST SWAP1 POP SWAP2 SWAP1 POP JUMP INVALID LOG2 PUSH5 0x6970667358 0x22 SLT KECCAK256 PUSH13 0x53DCCC91F2DEBD7F635768DE93 CALLDATALOAD SMOD 0xD7 0x1F GAS PREVRANDAO MSTORE CALLDATALOAD BLOBHASH INVALID 0xEB 0x26 SWAP12 0xC6 SDIV PUSH10 0x487664736F6C63430008 0x1E STOP CALLER ",
      "sourceMap": "490:977:10:-:0;;;1084:4:5;1041:48;;;;;;;;;804:133:10;;;;;;;;;;888:10;828:51;611:66;855:23;;828:26;;;:51;;:::i;:::-;:57;;;:70;;;;;;;;;;;;;;;;;;908:22;:20;;;:22;;:::i;:::-;490:977;;1899:163:9;1960:21;2042:4;2032:14;;1899:163;;;:::o;7709:422:4:-;7824:30;7857:26;:24;;;:26;;:::i;:::-;7824:59;;7898:1;:15;;;;;;;;;;;;7894:76;;;7936:23;;;;;;;;;;;;;;7894:76;8001:16;7983:34;;:1;:14;;;;;;;;;;;;:34;;;7979:146;;8050:16;8033:1;:14;;;:33;;;;;;;;;;;;;;;;;;8085:29;8097:16;8085:29;;;;;;:::i;:::-;;;;;;;;7979:146;7758:373;7709:422::o;9071:205::-;9129:30;9171:12;9186:27;:25;;;:27;;:::i;:::-;9171:42;;9256:4;9246:14;;9232:38;9071:205;:::o;8819:122::-;8887:7;3147:66;8913:21;;8906:28;;8819:122;:::o;7:101:11:-;43:7;83:18;76:5;72:30;61:41;;7:101;;;:::o;114:115::-;199:23;216:5;199:23;:::i;:::-;194:3;187:36;114:115;;:::o;235:218::-;326:4;364:2;353:9;349:18;341:26;;377:69;443:1;432:9;428:17;419:6;377:69;:::i;:::-;235:218;;;;:::o;490:977:10:-;;;;;;;;;;;;;;;;;;;;;;;"
    },
    "deployedBytecode": {
      "functionDebugData": {
        "@UPGRADE_INTERFACE_VERSION_622": {
          "entryPoint": 799,
          "id": 622,
          "parameterSlots": 0,
          "returnSlots": 0
        },
        "@_authorizeUpgrade_1528": {
          "entryPoint": 1086,
          "id": 1528,
          "parameterSlots": 1,
          "returnSlots": 0
        },
        "@_checkNonPayable_323": {
          "entryPoint": 2514,
          "id": 323,
          "parameterSlots": 0,
          "returnSlots": 0
        },
        "@_checkNotDelegated_716": {
          "entryPoint": 1383,
          "id": 716,
          "parameterSlots": 0,
          "returnSlots": 0
        },
        "@_checkProxy_700": {
          "entryPoint": 856,
          "id": 700,
          "parameterSlots": 0,
          "returnSlots": 0
        },
        "@_getInitializableStorage_601": {
          "entryPoint": 1527,
          "id": 601,
          "parameterSlots": 0,
          "returnSlots": 1
        },
        "@_initializableStorageSlot_587": {
          "entryPoint": 2031,
          "id": 587,
          "parameterSlots": 0,
          "returnSlots": 1
        },
        "@_onlyAdmin_1564": {
          "entryPoint": 1546,
          "id": 1564,
          "parameterSlots": 0,
          "returnSlots": 0
        },
        "@_setImplementation_103": {
          "entryPoint": 2072,
          "id": 103,
          "parameterSlots": 1,
          "returnSlots": 0
        },
        "@_upgradeToAndCallUUPS_767": {
          "entryPoint": 1097,
          "id": 767,
          "parameterSlots": 2,
          "returnSlots": 0
        },
        "@bubbleRevert_1331": {
          "entryPoint": 2630,
          "id": 1331,
          "parameterSlots": 0,
          "returnSlots": 0
        },
        "@delegatecallNoReturn_1293": {
          "entryPoint": 2574,
          "id": 1293,
          "parameterSlots": 2,
          "returnSlots": 1
        },
        "@functionDelegateCall_1068": {
          "entryPoint": 2273,
          "id": 1068,
          "parameterSlots": 2,
          "returnSlots": 1
        },
        "@getAddressSlot_1374": {
          "entryPoint": 1518,
          "id": 1374,
          "parameterSlots": 1,
          "returnSlots": 1
        },
        "@getAdmin_1540": {
          "entryPoint": 333,
          "id": 1540,
          "parameterSlots": 0,
          "returnSlots": 1
        },
        "@getImplementation_76": {
          "entryPoint": 1834,
          "id": 76,
          "parameterSlots": 0,
          "returnSlots": 1
        },
        "@initialize_1519": {
          "entryPoint": 416,
          "id": 1519,
          "parameterSlots": 0,
          "returnSlots": 0
        },
        "@proxiableUUID_658": {
          "entryPoint": 284,
          "id": 658,
          "parameterSlots": 0,
          "returnSlots": 1
        },
        "@returnDataSize_1317": {
          "entryPoint": 2594,
          "id": 1317,
          "parameterSlots": 0,
          "returnSlots": 1
        },
        "@returnData_1325": {
          "entryPoint": 2601,
          "id": 1325,
          "parameterSlots": 0,
          "returnSlots": 1
        },
        "@upgradeToAndCall_139": {
          "entryPoint": 1917,
          "id": 139,
          "parameterSlots": 2,
          "returnSlots": 0
        },
        "@upgradeToAndCall_678": {
          "entryPoint": 253,
          "id": 678,
          "parameterSlots": 2,
          "returnSlots": 0
        },
        "abi_decode_available_length_t_bytes_memory_ptr": {
          "entryPoint": 2954,
          "id": null,
          "parameterSlots": 3,
          "returnSlots": 1
        },
        "abi_decode_t_address": {
          "entryPoint": 2728,
          "id": null,
          "parameterSlots": 2,
          "returnSlots": 1
        },
        "abi_decode_t_address_fromMemory": {
          "entryPoint": 3566,
          "id": null,
          "parameterSlots": 2,
          "returnSlots": 1
        },
        "abi_decode_t_bytes32_fromMemory": {
          "entryPoint": 3503,
          "id": null,
          "parameterSlots": 2,
          "returnSlots": 1
        },
        "abi_decode_t_bytes_memory_ptr": {
          "entryPoint": 3019,
          "id": null,
          "parameterSlots": 2,
          "returnSlots": 1
        },
        "abi_decode_tuple_t_address_fromMemory": {
          "entryPoint": 3586,
          "id": null,
          "parameterSlots": 2,
          "returnSlots": 1
        },
        "abi_decode_tuple_t_addresst_bytes_memory_ptr": {
          "entryPoint": 3064,
          "id": null,
          "parameterSlots": 2,
          "returnSlots": 2
        },
        "abi_decode_tuple_t_bytes32_fromMemory": {
          "entryPoint": 3523,
          "id": null,
          "parameterSlots": 2,
          "returnSlots": 1
        },
        "abi_encode_t_address_to_t_address_fromStack": {
          "entryPoint": 3203,
          "id": null,
          "parameterSlots": 2,
          "returnSlots": 0
        },
        "abi_encode_t_bytes32_to_t_bytes32_fromStack": {
          "entryPoint": 3163,
          "id": null,
          "parameterSlots": 2,
          "returnSlots": 0
        },
        "abi_encode_t_rational_1_by_1_to_t_uint64_fromStack": {
          "entryPoint": 3441,
          "id": null,
          "parameterSlots": 2,
          "returnSlots": 0
        },
        "abi_encode_t_string_memory_ptr_to_t_string_memory_ptr_fromStack": {
          "entryPoint": 3283,
          "id": null,
          "parameterSlots": 2,
          "returnSlots": 1
        },
        "abi_encode_t_stringliteral_03f40cee5660bd143d9b924d72d6dd3b24c95d7cbe3d44039ee05c2eddcab91f_to_t_string_memory_ptr_fromStack": {
          "entryPoint": 3669,
          "id": null,
          "parameterSlots": 1,
          "returnSlots": 1
        },
        "abi_encode_tuple_t_address__to_t_address__fromStack_reversed": {
          "entryPoint": 3218,
          "id": null,
          "parameterSlots": 2,
          "returnSlots": 1
        },
        "abi_encode_tuple_t_bytes32__to_t_bytes32__fromStack_reversed": {
          "entryPoint": 3178,
          "id": null,
          "parameterSlots": 2,
          "returnSlots": 1
        },
        "abi_encode_tuple_t_rational_1_by_1__to_t_uint64__fromStack_reversed": {
          "entryPoint": 3456,
          "id": null,
          "parameterSlots": 2,
          "returnSlots": 1
        },
        "abi_encode_tuple_t_string_memory_ptr__to_t_string_memory_ptr__fromStack_reversed": {
          "entryPoint": 3339,
          "id": null,
          "parameterSlots": 2,
          "returnSlots": 1
        },
        "abi_encode_tuple_t_stringliteral_03f40cee5660bd143d9b924d72d6dd3b24c95d7cbe3d44039ee05c2eddcab91f__to_t_string_memory_ptr__fromStack_reversed": {
          "entryPoint": 3703,
          "id": null,
          "parameterSlots": 1,
          "returnSlots": 1
        },
        "allocate_memory": {
          "entryPoint": 2866,
          "id": null,
          "parameterSlots": 1,
          "returnSlots": 1
        },
        "allocate_unbounded": {
          "entryPoint": 2641,
          "id": null,
          "parameterSlots": 0,
          "returnSlots": 1
        },
        "array_allocation_size_t_bytes_memory_ptr": {
          "entryPoint": 2892,
          "id": null,
          "parameterSlots": 1,
          "returnSlots": 1
        },
        "array_length_t_string_memory_ptr": {
          "entryPoint": 3243,
          "id": null,
          "parameterSlots": 1,
          "returnSlots": 1
        },
        "array_storeLengthForEncoding_t_string_memory_ptr_fromStack": {
          "entryPoint": 3253,
          "id": null,
          "parameterSlots": 2,
          "returnSlots": 1
        },
        "cleanup_t_address": {
          "entryPoint": 2689,
          "id": null,
          "parameterSlots": 1,
          "returnSlots": 1
        },
        "cleanup_t_bytes32": {
          "entryPoint": 3154,
          "id": null,
          "parameterSlots": 1,
          "returnSlots": 1
        },
        "cleanup_t_rational_1_by_1": {
          "entryPoint": 3371,
          "id": null,
          "parameterSlots": 1,
          "returnSlots": 1
        },
        "cleanup_t_uint160": {
          "entryPoint": 2658,
          "id": null,
          "parameterSlots": 1,
          "returnSlots": 1
        },
        "cleanup_t_uint64": {
          "entryPoint": 3380,
          "id": null,
          "parameterSlots": 1,
          "returnSlots": 1
        },
        "convert_t_rational_1_by_1_to_t_uint64": {
          "entryPoint": 3408,
          "id": null,
          "parameterSlots": 1,
          "returnSlots": 1
        },
        "copy_calldata_to_memory_with_cleanup": {
          "entryPoint": 2940,
          "id": null,
          "parameterSlots": 3,
          "returnSlots": 0
        },
        "copy_memory_to_memory_with_cleanup": {
          "entryPoint": 3269,
          "id": null,
          "parameterSlots": 3,
          "returnSlots": 0
        },
        "finalize_allocation": {
          "entryPoint": 2817,
          "id": null,
          "parameterSlots": 2,
          "returnSlots": 0
        },
        "identity": {
          "entryPoint": 3399,
          "id": null,
          "parameterSlots": 1,
          "returnSlots": 1
        },
        "panic_error_0x41": {
          "entryPoint": 2772,
          "id": null,
          "parameterSlots": 0,
          "returnSlots": 0
        },
        "revert_error_1b9f4a0a5773e33b91aa01db23bf8c55fce1411167c872835e7fa00a4f17d46d": {
          "entryPoint": 2748,
          "id": null,
          "parameterSlots": 0,
          "returnSlots": 0
        },
        "revert_error_987264b3b1d58a9c7f8255e93e81c77d86d6299019c33110a076957a3e06e2ae": {
          "entryPoint": 2752,
          "id": null,
          "parameterSlots": 0,
          "returnSlots": 0
        },
        "revert_error_c1322bf8034eace5e0b5c7295db60986aa89aae5e0ea0873e4689e076861a5db": {
          "entryPoint": 2654,
          "id": null,
          "parameterSlots": 0,
          "returnSlots": 0
        },
        "revert_error_dbdddcbe895c83990c08b3492a0e83918d802a52331272ac6fdb6a7c4aea3b1b": {
          "entryPoint": 2650,
          "id": null,
          "parameterSlots": 0,
          "returnSlots": 0
        },
        "round_up_to_mul_of_32": {
          "entryPoint": 2756,
          "id": null,
          "parameterSlots": 1,
          "returnSlots": 1
        },
        "store_literal_in_memory_03f40cee5660bd143d9b924d72d6dd3b24c95d7cbe3d44039ee05c2eddcab91f": {
          "entryPoint": 3629,
          "id": null,
          "parameterSlots": 1,
          "returnSlots": 0
        },
        "validator_revert_t_address": {
          "entryPoint": 2706,
          "id": null,
          "parameterSlots": 1,
          "returnSlots": 0
        },
        "validator_revert_t_bytes32": {
          "entryPoint": 3481,
          "id": null,
          "parameterSlots": 1,
          "returnSlots": 0
        }
      },
      "generatedSources": [
        {
          "ast": {
            "nativeSrc": "0:8564:11",
            "nodeType": "YulBlock",
            "src": "0:8564:11",
            "statements": [
              {
                "body": {
                  "nativeSrc": "47:35:11",
                  "nodeType": "YulBlock",
                  "src": "47:35:11",
                  "statements": [
                    {
                      "nativeSrc": "57:19:11",
                      "nodeType": "YulAssignment",
                      "src": "57:19:11",
                      "value": {
                        "arguments": [
                          {
                            "kind": "number",
                            "nativeSrc": "73:2:11",
                            "nodeType": "YulLiteral",
                            "src": "73:2:11",
                            "type": "",
                            "value": "64"
                          }
                        ],
                        "functionName": {
                          "name": "mload",
                          "nativeSrc": "67:5:11",
                          "nodeType": "YulIdentifier",
                          "src": "67:5:11"
                        },
                        "nativeSrc": "67:9:11",
                        "nodeType": "YulFunctionCall",
                        "src": "67:9:11"
                      },
                      "variableNames": [
                        {
                          "name": "memPtr",
                          "nativeSrc": "57:6:11",
                          "nodeType": "YulIdentifier",
                          "src": "57:6:11"
                        }
                      ]
                    }
                  ]
                },
                "name": "allocate_unbounded",
                "nativeSrc": "7:75:11",
                "nodeType": "YulFunctionDefinition",
                "returnVariables": [
                  {
                    "name": "memPtr",
                    "nativeSrc": "40:6:11",
                    "nodeType": "YulTypedName",
                    "src": "40:6:11",
                    "type": ""
                  }
                ],
                "src": "7:75:11"
              },
              {
                "body": {
                  "nativeSrc": "177:28:11",
                  "nodeType": "YulBlock",
                  "src": "177:28:11",
                  "statements": [
                    {
                      "expression": {
                        "arguments": [
                          {
                            "kind": "number",
                            "nativeSrc": "194:1:11",
                            "nodeType": "YulLiteral",
                            "src": "194:1:11",
                            "type": "",
                            "value": "0"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "197:1:11",
                            "nodeType": "YulLiteral",
                            "src": "197:1:11",
                            "type": "",
                            "value": "0"
                          }
                        ],
                        "functionName": {
                          "name": "revert",
                          "nativeSrc": "187:6:11",
                          "nodeType": "YulIdentifier",
                          "src": "187:6:11"
                        },
                        "nativeSrc": "187:12:11",
                        "nodeType": "YulFunctionCall",
                        "src": "187:12:11"
                      },
                      "nativeSrc": "187:12:11",
                      "nodeType": "YulExpressionStatement",
                      "src": "187:12:11"
                    }
                  ]
                },
                "name": "revert_error_dbdddcbe895c83990c08b3492a0e83918d802a52331272ac6fdb6a7c4aea3b1b",
                "nativeSrc": "88:117:11",
                "nodeType": "YulFunctionDefinition",
                "src": "88:117:11"
              },
              {
                "body": {
                  "nativeSrc": "300:28:11",
                  "nodeType": "YulBlock",
                  "src": "300:28:11",
                  "statements": [
                    {
                      "expression": {
                        "arguments": [
                          {
                            "kind": "number",
                            "nativeSrc": "317:1:11",
                            "nodeType": "YulLiteral",
                            "src": "317:1:11",
                            "type": "",
                            "value": "0"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "320:1:11",
                            "nodeType": "YulLiteral",
                            "src": "320:1:11",
                            "type": "",
                            "value": "0"
                          }
                        ],
                        "functionName": {
                          "name": "revert",
                          "nativeSrc": "310:6:11",
                          "nodeType": "YulIdentifier",
                          "src": "310:6:11"
                        },
                        "nativeSrc": "310:12:11",
                        "nodeType": "YulFunctionCall",
                        "src": "310:12:11"
                      },
                      "nativeSrc": "310:12:11",
                      "nodeType": "YulExpressionStatement",
                      "src": "310:12:11"
                    }
                  ]
                },
                "name": "revert_error_c1322bf8034eace5e0b5c7295db60986aa89aae5e0ea0873e4689e076861a5db",
                "nativeSrc": "211:117:11",
                "nodeType": "YulFunctionDefinition",
                "src": "211:117:11"
              },
              {
                "body": {
                  "nativeSrc": "379:81:11",
                  "nodeType": "YulBlock",
                  "src": "379:81:11",
                  "statements": [
                    {
                      "nativeSrc": "389:65:11",
                      "nodeType": "YulAssignment",
                      "src": "389:65:11",
                      "value": {
                        "arguments": [
                          {
                            "name": "value",
                            "nativeSrc": "404:5:11",
                            "nodeType": "YulIdentifier",
                            "src": "404:5:11"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "411:42:11",
                            "nodeType": "YulLiteral",
                            "src": "411:42:11",
                            "type": "",
                            "value": "0xffffffffffffffffffffffffffffffffffffffff"
                          }
                        ],
                        "functionName": {
                          "name": "and",
                          "nativeSrc": "400:3:11",
                          "nodeType": "YulIdentifier",
                          "src": "400:3:11"
                        },
                        "nativeSrc": "400:54:11",
                        "nodeType": "YulFunctionCall",
                        "src": "400:54:11"
                      },
                      "variableNames": [
                        {
                          "name": "cleaned",
                          "nativeSrc": "389:7:11",
                          "nodeType": "YulIdentifier",
                          "src": "389:7:11"
                        }
                      ]
                    }
                  ]
                },
                "name": "cleanup_t_uint160",
                "nativeSrc": "334:126:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "value",
                    "nativeSrc": "361:5:11",
                    "nodeType": "YulTypedName",
                    "src": "361:5:11",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "cleaned",
                    "nativeSrc": "371:7:11",
                    "nodeType": "YulTypedName",
                    "src": "371:7:11",
                    "type": ""
                  }
                ],
                "src": "334:126:11"
              },
              {
                "body": {
                  "nativeSrc": "511:51:11",
                  "nodeType": "YulBlock",
                  "src": "511:51:11",
                  "statements": [
                    {
                      "nativeSrc": "521:35:11",
                      "nodeType": "YulAssignment",
                      "src": "521:35:11",
                      "value": {
                        "arguments": [
                          {
                            "name": "value",
                            "nativeSrc": "550:5:11",
                            "nodeType": "YulIdentifier",
                            "src": "550:5:11"
                          }
                        ],
                        "functionName": {
                          "name": "cleanup_t_uint160",
                          "nativeSrc": "532:17:11",
                          "nodeType": "YulIdentifier",
                          "src": "532:17:11"
                        },
                        "nativeSrc": "532:24:11",
                        "nodeType": "YulFunctionCall",
                        "src": "532:24:11"
                      },
                      "variableNames": [
                        {
                          "name": "cleaned",
                          "nativeSrc": "521:7:11",
                          "nodeType": "YulIdentifier",
                          "src": "521:7:11"
                        }
                      ]
                    }
                  ]
                },
                "name": "cleanup_t_address",
                "nativeSrc": "466:96:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "value",
                    "nativeSrc": "493:5:11",
                    "nodeType": "YulTypedName",
                    "src": "493:5:11",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "cleaned",
                    "nativeSrc": "503:7:11",
                    "nodeType": "YulTypedName",
                    "src": "503:7:11",
                    "type": ""
                  }
                ],
                "src": "466:96:11"
              },
              {
                "body": {
                  "nativeSrc": "611:79:11",
                  "nodeType": "YulBlock",
                  "src": "611:79:11",
                  "statements": [
                    {
                      "body": {
                        "nativeSrc": "668:16:11",
                        "nodeType": "YulBlock",
                        "src": "668:16:11",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [
                                {
                                  "kind": "number",
                                  "nativeSrc": "677:1:11",
                                  "nodeType": "YulLiteral",
                                  "src": "677:1:11",
                                  "type": "",
                                  "value": "0"
                                },
                                {
                                  "kind": "number",
                                  "nativeSrc": "680:1:11",
                                  "nodeType": "YulLiteral",
                                  "src": "680:1:11",
                                  "type": "",
                                  "value": "0"
                                }
                              ],
                              "functionName": {
                                "name": "revert",
                                "nativeSrc": "670:6:11",
                                "nodeType": "YulIdentifier",
                                "src": "670:6:11"
                              },
                              "nativeSrc": "670:12:11",
                              "nodeType": "YulFunctionCall",
                              "src": "670:12:11"
                            },
                            "nativeSrc": "670:12:11",
                            "nodeType": "YulExpressionStatement",
                            "src": "670:12:11"
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "value",
                                "nativeSrc": "634:5:11",
                                "nodeType": "YulIdentifier",
                                "src": "634:5:11"
                              },
                              {
                                "arguments": [
                                  {
                                    "name": "value",
                                    "nativeSrc": "659:5:11",
                                    "nodeType": "YulIdentifier",
                                    "src": "659:5:11"
                                  }
                                ],
                                "functionName": {
                                  "name": "cleanup_t_address",
                                  "nativeSrc": "641:17:11",
                                  "nodeType": "YulIdentifier",
                                  "src": "641:17:11"
                                },
                                "nativeSrc": "641:24:11",
                                "nodeType": "YulFunctionCall",
                                "src": "641:24:11"
                              }
                            ],
                            "functionName": {
                              "name": "eq",
                              "nativeSrc": "631:2:11",
                              "nodeType": "YulIdentifier",
                              "src": "631:2:11"
                            },
                            "nativeSrc": "631:35:11",
                            "nodeType": "YulFunctionCall",
                            "src": "631:35:11"
                          }
                        ],
                        "functionName": {
                          "name": "iszero",
                          "nativeSrc": "624:6:11",
                          "nodeType": "YulIdentifier",
                          "src": "624:6:11"
                        },
                        "nativeSrc": "624:43:11",
                        "nodeType": "YulFunctionCall",
                        "src": "624:43:11"
                      },
                      "nativeSrc": "621:63:11",
                      "nodeType": "YulIf",
                      "src": "621:63:11"
                    }
                  ]
                },
                "name": "validator_revert_t_address",
                "nativeSrc": "568:122:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "value",
                    "nativeSrc": "604:5:11",
                    "nodeType": "YulTypedName",
                    "src": "604:5:11",
                    "type": ""
                  }
                ],
                "src": "568:122:11"
              },
              {
                "body": {
                  "nativeSrc": "748:87:11",
                  "nodeType": "YulBlock",
                  "src": "748:87:11",
                  "statements": [
                    {
                      "nativeSrc": "758:29:11",
                      "nodeType": "YulAssignment",
                      "src": "758:29:11",
                      "value": {
                        "arguments": [
                          {
                            "name": "offset",
                            "nativeSrc": "780:6:11",
                            "nodeType": "YulIdentifier",
                            "src": "780:6:11"
                          }
                        ],
                        "functionName": {
                          "name": "calldataload",
                          "nativeSrc": "767:12:11",
                          "nodeType": "YulIdentifier",
                          "src": "767:12:11"
                        },
                        "nativeSrc": "767:20:11",
                        "nodeType": "YulFunctionCall",
                        "src": "767:20:11"
                      },
                      "variableNames": [
                        {
                          "name": "value",
                          "nativeSrc": "758:5:11",
                          "nodeType": "YulIdentifier",
                          "src": "758:5:11"
                        }
                      ]
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "value",
                            "nativeSrc": "823:5:11",
                            "nodeType": "YulIdentifier",
                            "src": "823:5:11"
                          }
                        ],
                        "functionName": {
                          "name": "validator_revert_t_address",
                          "nativeSrc": "796:26:11",
                          "nodeType": "YulIdentifier",
                          "src": "796:26:11"
                        },
                        "nativeSrc": "796:33:11",
                        "nodeType": "YulFunctionCall",
                        "src": "796:33:11"
                      },
                      "nativeSrc": "796:33:11",
                      "nodeType": "YulExpressionStatement",
                      "src": "796:33:11"
                    }
                  ]
                },
                "name": "abi_decode_t_address",
                "nativeSrc": "696:139:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "offset",
                    "nativeSrc": "726:6:11",
                    "nodeType": "YulTypedName",
                    "src": "726:6:11",
                    "type": ""
                  },
                  {
                    "name": "end",
                    "nativeSrc": "734:3:11",
                    "nodeType": "YulTypedName",
                    "src": "734:3:11",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "value",
                    "nativeSrc": "742:5:11",
                    "nodeType": "YulTypedName",
                    "src": "742:5:11",
                    "type": ""
                  }
                ],
                "src": "696:139:11"
              },
              {
                "body": {
                  "nativeSrc": "930:28:11",
                  "nodeType": "YulBlock",
                  "src": "930:28:11",
                  "statements": [
                    {
                      "expression": {
                        "arguments": [
                          {
                            "kind": "number",
                            "nativeSrc": "947:1:11",
                            "nodeType": "YulLiteral",
                            "src": "947:1:11",
                            "type": "",
                            "value": "0"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "950:1:11",
                            "nodeType": "YulLiteral",
                            "src": "950:1:11",
                            "type": "",
                            "value": "0"
                          }
                        ],
                        "functionName": {
                          "name": "revert",
                          "nativeSrc": "940:6:11",
                          "nodeType": "YulIdentifier",
                          "src": "940:6:11"
                        },
                        "nativeSrc": "940:12:11",
                        "nodeType": "YulFunctionCall",
                        "src": "940:12:11"
                      },
                      "nativeSrc": "940:12:11",
                      "nodeType": "YulExpressionStatement",
                      "src": "940:12:11"
                    }
                  ]
                },
                "name": "revert_error_1b9f4a0a5773e33b91aa01db23bf8c55fce1411167c872835e7fa00a4f17d46d",
                "nativeSrc": "841:117:11",
                "nodeType": "YulFunctionDefinition",
                "src": "841:117:11"
              },
              {
                "body": {
                  "nativeSrc": "1053:28:11",
                  "nodeType": "YulBlock",
                  "src": "1053:28:11",
                  "statements": [
                    {
                      "expression": {
                        "arguments": [
                          {
                            "kind": "number",
                            "nativeSrc": "1070:1:11",
                            "nodeType": "YulLiteral",
                            "src": "1070:1:11",
                            "type": "",
                            "value": "0"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "1073:1:11",
                            "nodeType": "YulLiteral",
                            "src": "1073:1:11",
                            "type": "",
                            "value": "0"
                          }
                        ],
                        "functionName": {
                          "name": "revert",
                          "nativeSrc": "1063:6:11",
                          "nodeType": "YulIdentifier",
                          "src": "1063:6:11"
                        },
                        "nativeSrc": "1063:12:11",
                        "nodeType": "YulFunctionCall",
                        "src": "1063:12:11"
                      },
                      "nativeSrc": "1063:12:11",
                      "nodeType": "YulExpressionStatement",
                      "src": "1063:12:11"
                    }
                  ]
                },
                "name": "revert_error_987264b3b1d58a9c7f8255e93e81c77d86d6299019c33110a076957a3e06e2ae",
                "nativeSrc": "964:117:11",
                "nodeType": "YulFunctionDefinition",
                "src": "964:117:11"
              },
              {
                "body": {
                  "nativeSrc": "1135:54:11",
                  "nodeType": "YulBlock",
                  "src": "1135:54:11",
                  "statements": [
                    {
                      "nativeSrc": "1145:38:11",
                      "nodeType": "YulAssignment",
                      "src": "1145:38:11",
                      "value": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "value",
                                "nativeSrc": "1163:5:11",
                                "nodeType": "YulIdentifier",
                                "src": "1163:5:11"
                              },
                              {
                                "kind": "number",
                                "nativeSrc": "1170:2:11",
                                "nodeType": "YulLiteral",
                                "src": "1170:2:11",
                                "type": "",
                                "value": "31"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nativeSrc": "1159:3:11",
                              "nodeType": "YulIdentifier",
                              "src": "1159:3:11"
                            },
                            "nativeSrc": "1159:14:11",
                            "nodeType": "YulFunctionCall",
                            "src": "1159:14:11"
                          },
                          {
                            "arguments": [
                              {
                                "kind": "number",
                                "nativeSrc": "1179:2:11",
                                "nodeType": "YulLiteral",
                                "src": "1179:2:11",
                                "type": "",
                                "value": "31"
                              }
                            ],
                            "functionName": {
                              "name": "not",
                              "nativeSrc": "1175:3:11",
                              "nodeType": "YulIdentifier",
                              "src": "1175:3:11"
                            },
                            "nativeSrc": "1175:7:11",
                            "nodeType": "YulFunctionCall",
                            "src": "1175:7:11"
                          }
                        ],
                        "functionName": {
                          "name": "and",
                          "nativeSrc": "1155:3:11",
                          "nodeType": "YulIdentifier",
                          "src": "1155:3:11"
                        },
                        "nativeSrc": "1155:28:11",
                        "nodeType": "YulFunctionCall",
                        "src": "1155:28:11"
                      },
                      "variableNames": [
                        {
                          "name": "result",
                          "nativeSrc": "1145:6:11",
                          "nodeType": "YulIdentifier",
                          "src": "1145:6:11"
                        }
                      ]
                    }
                  ]
                },
                "name": "round_up_to_mul_of_32",
                "nativeSrc": "1087:102:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "value",
                    "nativeSrc": "1118:5:11",
                    "nodeType": "YulTypedName",
                    "src": "1118:5:11",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "result",
                    "nativeSrc": "1128:6:11",
                    "nodeType": "YulTypedName",
                    "src": "1128:6:11",
                    "type": ""
                  }
                ],
                "src": "1087:102:11"
              },
              {
                "body": {
                  "nativeSrc": "1223:152:11",
                  "nodeType": "YulBlock",
                  "src": "1223:152:11",
                  "statements": [
                    {
                      "expression": {
                        "arguments": [
                          {
                            "kind": "number",
                            "nativeSrc": "1240:1:11",
                            "nodeType": "YulLiteral",
                            "src": "1240:1:11",
                            "type": "",
                            "value": "0"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "1243:77:11",
                            "nodeType": "YulLiteral",
                            "src": "1243:77:11",
                            "type": "",
                            "value": "35408467139433450592217433187231851964531694900788300625387963629091585785856"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nativeSrc": "1233:6:11",
                          "nodeType": "YulIdentifier",
                          "src": "1233:6:11"
                        },
                        "nativeSrc": "1233:88:11",
                        "nodeType": "YulFunctionCall",
                        "src": "1233:88:11"
                      },
                      "nativeSrc": "1233:88:11",
                      "nodeType": "YulExpressionStatement",
                      "src": "1233:88:11"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "kind": "number",
                            "nativeSrc": "1337:1:11",
                            "nodeType": "YulLiteral",
                            "src": "1337:1:11",
                            "type": "",
                            "value": "4"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "1340:4:11",
                            "nodeType": "YulLiteral",
                            "src": "1340:4:11",
                            "type": "",
                            "value": "0x41"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nativeSrc": "1330:6:11",
                          "nodeType": "YulIdentifier",
                          "src": "1330:6:11"
                        },
                        "nativeSrc": "1330:15:11",
                        "nodeType": "YulFunctionCall",
                        "src": "1330:15:11"
                      },
                      "nativeSrc": "1330:15:11",
                      "nodeType": "YulExpressionStatement",
                      "src": "1330:15:11"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "kind": "number",
                            "nativeSrc": "1361:1:11",
                            "nodeType": "YulLiteral",
                            "src": "1361:1:11",
                            "type": "",
                            "value": "0"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "1364:4:11",
                            "nodeType": "YulLiteral",
                            "src": "1364:4:11",
                            "type": "",
                            "value": "0x24"
                          }
                        ],
                        "functionName": {
                          "name": "revert",
                          "nativeSrc": "1354:6:11",
                          "nodeType": "YulIdentifier",
                          "src": "1354:6:11"
                        },
                        "nativeSrc": "1354:15:11",
                        "nodeType": "YulFunctionCall",
                        "src": "1354:15:11"
                      },
                      "nativeSrc": "1354:15:11",
                      "nodeType": "YulExpressionStatement",
                      "src": "1354:15:11"
                    }
                  ]
                },
                "name": "panic_error_0x41",
                "nativeSrc": "1195:180:11",
                "nodeType": "YulFunctionDefinition",
                "src": "1195:180:11"
              },
              {
                "body": {
                  "nativeSrc": "1424:238:11",
                  "nodeType": "YulBlock",
                  "src": "1424:238:11",
                  "statements": [
                    {
                      "nativeSrc": "1434:58:11",
                      "nodeType": "YulVariableDeclaration",
                      "src": "1434:58:11",
                      "value": {
                        "arguments": [
                          {
                            "name": "memPtr",
                            "nativeSrc": "1456:6:11",
                            "nodeType": "YulIdentifier",
                            "src": "1456:6:11"
                          },
                          {
                            "arguments": [
                              {
                                "name": "size",
                                "nativeSrc": "1486:4:11",
                                "nodeType": "YulIdentifier",
                                "src": "1486:4:11"
                              }
                            ],
                            "functionName": {
                              "name": "round_up_to_mul_of_32",
                              "nativeSrc": "1464:21:11",
                              "nodeType": "YulIdentifier",
                              "src": "1464:21:11"
                            },
                            "nativeSrc": "1464:27:11",
                            "nodeType": "YulFunctionCall",
                            "src": "1464:27:11"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nativeSrc": "1452:3:11",
                          "nodeType": "YulIdentifier",
                          "src": "1452:3:11"
                        },
                        "nativeSrc": "1452:40:11",
                        "nodeType": "YulFunctionCall",
                        "src": "1452:40:11"
                      },
                      "variables": [
                        {
                          "name": "newFreePtr",
                          "nativeSrc": "1438:10:11",
                          "nodeType": "YulTypedName",
                          "src": "1438:10:11",
                          "type": ""
                        }
                      ]
                    },
                    {
                      "body": {
                        "nativeSrc": "1603:22:11",
                        "nodeType": "YulBlock",
                        "src": "1603:22:11",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [],
                              "functionName": {
                                "name": "panic_error_0x41",
                                "nativeSrc": "1605:16:11",
                                "nodeType": "YulIdentifier",
                                "src": "1605:16:11"
                              },
                              "nativeSrc": "1605:18:11",
                              "nodeType": "YulFunctionCall",
                              "src": "1605:18:11"
                            },
                            "nativeSrc": "1605:18:11",
                            "nodeType": "YulExpressionStatement",
                            "src": "1605:18:11"
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "newFreePtr",
                                "nativeSrc": "1546:10:11",
                                "nodeType": "YulIdentifier",
                                "src": "1546:10:11"
                              },
                              {
                                "kind": "number",
                                "nativeSrc": "1558:18:11",
                                "nodeType": "YulLiteral",
                                "src": "1558:18:11",
                                "type": "",
                                "value": "0xffffffffffffffff"
                              }
                            ],
                            "functionName": {
                              "name": "gt",
                              "nativeSrc": "1543:2:11",
                              "nodeType": "YulIdentifier",
                              "src": "1543:2:11"
                            },
                            "nativeSrc": "1543:34:11",
                            "nodeType": "YulFunctionCall",
                            "src": "1543:34:11"
                          },
                          {
                            "arguments": [
                              {
                                "name": "newFreePtr",
                                "nativeSrc": "1582:10:11",
                                "nodeType": "YulIdentifier",
                                "src": "1582:10:11"
                              },
                              {
                                "name": "memPtr",
                                "nativeSrc": "1594:6:11",
                                "nodeType": "YulIdentifier",
                                "src": "1594:6:11"
                              }
                            ],
                            "functionName": {
                              "name": "lt",
                              "nativeSrc": "1579:2:11",
                              "nodeType": "YulIdentifier",
                              "src": "1579:2:11"
                            },
                            "nativeSrc": "1579:22:11",
                            "nodeType": "YulFunctionCall",
                            "src": "1579:22:11"
                          }
                        ],
                        "functionName": {
                          "name": "or",
                          "nativeSrc": "1540:2:11",
                          "nodeType": "YulIdentifier",
                          "src": "1540:2:11"
                        },
                        "nativeSrc": "1540:62:11",
                        "nodeType": "YulFunctionCall",
                        "src": "1540:62:11"
                      },
                      "nativeSrc": "1537:88:11",
                      "nodeType": "YulIf",
                      "src": "1537:88:11"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "kind": "number",
                            "nativeSrc": "1641:2:11",
                            "nodeType": "YulLiteral",
                            "src": "1641:2:11",
                            "type": "",
                            "value": "64"
                          },
                          {
                            "name": "newFreePtr",
                            "nativeSrc": "1645:10:11",
                            "nodeType": "YulIdentifier",
                            "src": "1645:10:11"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nativeSrc": "1634:6:11",
                          "nodeType": "YulIdentifier",
                          "src": "1634:6:11"
                        },
                        "nativeSrc": "1634:22:11",
                        "nodeType": "YulFunctionCall",
                        "src": "1634:22:11"
                      },
                      "nativeSrc": "1634:22:11",
                      "nodeType": "YulExpressionStatement",
                      "src": "1634:22:11"
                    }
                  ]
                },
                "name": "finalize_allocation",
                "nativeSrc": "1381:281:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "memPtr",
                    "nativeSrc": "1410:6:11",
                    "nodeType": "YulTypedName",
                    "src": "1410:6:11",
                    "type": ""
                  },
                  {
                    "name": "size",
                    "nativeSrc": "1418:4:11",
                    "nodeType": "YulTypedName",
                    "src": "1418:4:11",
                    "type": ""
                  }
                ],
                "src": "1381:281:11"
              },
              {
                "body": {
                  "nativeSrc": "1709:88:11",
                  "nodeType": "YulBlock",
                  "src": "1709:88:11",
                  "statements": [
                    {
                      "nativeSrc": "1719:30:11",
                      "nodeType": "YulAssignment",
                      "src": "1719:30:11",
                      "value": {
                        "arguments": [],
                        "functionName": {
                          "name": "allocate_unbounded",
                          "nativeSrc": "1729:18:11",
                          "nodeType": "YulIdentifier",
                          "src": "1729:18:11"
                        },
                        "nativeSrc": "1729:20:11",
                        "nodeType": "YulFunctionCall",
                        "src": "1729:20:11"
                      },
                      "variableNames": [
                        {
                          "name": "memPtr",
                          "nativeSrc": "1719:6:11",
                          "nodeType": "YulIdentifier",
                          "src": "1719:6:11"
                        }
                      ]
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "memPtr",
                            "nativeSrc": "1778:6:11",
                            "nodeType": "YulIdentifier",
                            "src": "1778:6:11"
                          },
                          {
                            "name": "size",
                            "nativeSrc": "1786:4:11",
                            "nodeType": "YulIdentifier",
                            "src": "1786:4:11"
                          }
                        ],
                        "functionName": {
                          "name": "finalize_allocation",
                          "nativeSrc": "1758:19:11",
                          "nodeType": "YulIdentifier",
                          "src": "1758:19:11"
                        },
                        "nativeSrc": "1758:33:11",
                        "nodeType": "YulFunctionCall",
                        "src": "1758:33:11"
                      },
                      "nativeSrc": "1758:33:11",
                      "nodeType": "YulExpressionStatement",
                      "src": "1758:33:11"
                    }
                  ]
                },
                "name": "allocate_memory",
                "nativeSrc": "1668:129:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "size",
                    "nativeSrc": "1693:4:11",
                    "nodeType": "YulTypedName",
                    "src": "1693:4:11",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "memPtr",
                    "nativeSrc": "1702:6:11",
                    "nodeType": "YulTypedName",
                    "src": "1702:6:11",
                    "type": ""
                  }
                ],
                "src": "1668:129:11"
              },
              {
                "body": {
                  "nativeSrc": "1869:241:11",
                  "nodeType": "YulBlock",
                  "src": "1869:241:11",
                  "statements": [
                    {
                      "body": {
                        "nativeSrc": "1974:22:11",
                        "nodeType": "YulBlock",
                        "src": "1974:22:11",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [],
                              "functionName": {
                                "name": "panic_error_0x41",
                                "nativeSrc": "1976:16:11",
                                "nodeType": "YulIdentifier",
                                "src": "1976:16:11"
                              },
                              "nativeSrc": "1976:18:11",
                              "nodeType": "YulFunctionCall",
                              "src": "1976:18:11"
                            },
                            "nativeSrc": "1976:18:11",
                            "nodeType": "YulExpressionStatement",
                            "src": "1976:18:11"
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "name": "length",
                            "nativeSrc": "1946:6:11",
                            "nodeType": "YulIdentifier",
                            "src": "1946:6:11"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "1954:18:11",
                            "nodeType": "YulLiteral",
                            "src": "1954:18:11",
                            "type": "",
                            "value": "0xffffffffffffffff"
                          }
                        ],
                        "functionName": {
                          "name": "gt",
                          "nativeSrc": "1943:2:11",
                          "nodeType": "YulIdentifier",
                          "src": "1943:2:11"
                        },
                        "nativeSrc": "1943:30:11",
                        "nodeType": "YulFunctionCall",
                        "src": "1943:30:11"
                      },
                      "nativeSrc": "1940:56:11",
                      "nodeType": "YulIf",
                      "src": "1940:56:11"
                    },
                    {
                      "nativeSrc": "2006:37:11",
                      "nodeType": "YulAssignment",
                      "src": "2006:37:11",
                      "value": {
                        "arguments": [
                          {
                            "name": "length",
                            "nativeSrc": "2036:6:11",
                            "nodeType": "YulIdentifier",
                            "src": "2036:6:11"
                          }
                        ],
                        "functionName": {
                          "name": "round_up_to_mul_of_32",
                          "nativeSrc": "2014:21:11",
                          "nodeType": "YulIdentifier",
                          "src": "2014:21:11"
                        },
                        "nativeSrc": "2014:29:11",
                        "nodeType": "YulFunctionCall",
                        "src": "2014:29:11"
                      },
                      "variableNames": [
                        {
                          "name": "size",
                          "nativeSrc": "2006:4:11",
                          "nodeType": "YulIdentifier",
                          "src": "2006:4:11"
                        }
                      ]
                    },
                    {
                      "nativeSrc": "2080:23:11",
                      "nodeType": "YulAssignment",
                      "src": "2080:23:11",
                      "value": {
                        "arguments": [
                          {
                            "name": "size",
                            "nativeSrc": "2092:4:11",
                            "nodeType": "YulIdentifier",
                            "src": "2092:4:11"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "2098:4:11",
                            "nodeType": "YulLiteral",
                            "src": "2098:4:11",
                            "type": "",
                            "value": "0x20"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nativeSrc": "2088:3:11",
                          "nodeType": "YulIdentifier",
                          "src": "2088:3:11"
                        },
                        "nativeSrc": "2088:15:11",
                        "nodeType": "YulFunctionCall",
                        "src": "2088:15:11"
                      },
                      "variableNames": [
                        {
                          "name": "size",
                          "nativeSrc": "2080:4:11",
                          "nodeType": "YulIdentifier",
                          "src": "2080:4:11"
                        }
                      ]
                    }
                  ]
                },
                "name": "array_allocation_size_t_bytes_memory_ptr",
                "nativeSrc": "1803:307:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "length",
                    "nativeSrc": "1853:6:11",
                    "nodeType": "YulTypedName",
                    "src": "1853:6:11",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "size",
                    "nativeSrc": "1864:4:11",
                    "nodeType": "YulTypedName",
                    "src": "1864:4:11",
                    "type": ""
                  }
                ],
                "src": "1803:307:11"
              },
              {
                "body": {
                  "nativeSrc": "2180:84:11",
                  "nodeType": "YulBlock",
                  "src": "2180:84:11",
                  "statements": [
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "dst",
                            "nativeSrc": "2204:3:11",
                            "nodeType": "YulIdentifier",
                            "src": "2204:3:11"
                          },
                          {
                            "name": "src",
                            "nativeSrc": "2209:3:11",
                            "nodeType": "YulIdentifier",
                            "src": "2209:3:11"
                          },
                          {
                            "name": "length",
                            "nativeSrc": "2214:6:11",
                            "nodeType": "YulIdentifier",
                            "src": "2214:6:11"
                          }
                        ],
                        "functionName": {
                          "name": "calldatacopy",
                          "nativeSrc": "2191:12:11",
                          "nodeType": "YulIdentifier",
                          "src": "2191:12:11"
                        },
                        "nativeSrc": "2191:30:11",
                        "nodeType": "YulFunctionCall",
                        "src": "2191:30:11"
                      },
                      "nativeSrc": "2191:30:11",
                      "nodeType": "YulExpressionStatement",
                      "src": "2191:30:11"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "dst",
                                "nativeSrc": "2241:3:11",
                                "nodeType": "YulIdentifier",
                                "src": "2241:3:11"
                              },
                              {
                                "name": "length",
                                "nativeSrc": "2246:6:11",
                                "nodeType": "YulIdentifier",
                                "src": "2246:6:11"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nativeSrc": "2237:3:11",
                              "nodeType": "YulIdentifier",
                              "src": "2237:3:11"
                            },
                            "nativeSrc": "2237:16:11",
                            "nodeType": "YulFunctionCall",
                            "src": "2237:16:11"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "2255:1:11",
                            "nodeType": "YulLiteral",
                            "src": "2255:1:11",
                            "type": "",
                            "value": "0"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nativeSrc": "2230:6:11",
                          "nodeType": "YulIdentifier",
                          "src": "2230:6:11"
                        },
                        "nativeSrc": "2230:27:11",
                        "nodeType": "YulFunctionCall",
                        "src": "2230:27:11"
                      },
                      "nativeSrc": "2230:27:11",
                      "nodeType": "YulExpressionStatement",
                      "src": "2230:27:11"
                    }
                  ]
                },
                "name": "copy_calldata_to_memory_with_cleanup",
                "nativeSrc": "2116:148:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "src",
                    "nativeSrc": "2162:3:11",
                    "nodeType": "YulTypedName",
                    "src": "2162:3:11",
                    "type": ""
                  },
                  {
                    "name": "dst",
                    "nativeSrc": "2167:3:11",
                    "nodeType": "YulTypedName",
                    "src": "2167:3:11",
                    "type": ""
                  },
                  {
                    "name": "length",
                    "nativeSrc": "2172:6:11",
                    "nodeType": "YulTypedName",
                    "src": "2172:6:11",
                    "type": ""
                  }
                ],
                "src": "2116:148:11"
              },
              {
                "body": {
                  "nativeSrc": "2353:340:11",
                  "nodeType": "YulBlock",
                  "src": "2353:340:11",
                  "statements": [
                    {
                      "nativeSrc": "2363:74:11",
                      "nodeType": "YulAssignment",
                      "src": "2363:74:11",
                      "value": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "length",
                                "nativeSrc": "2429:6:11",
                                "nodeType": "YulIdentifier",
                                "src": "2429:6:11"
                              }
                            ],
                            "functionName": {
                              "name": "array_allocation_size_t_bytes_memory_ptr",
                              "nativeSrc": "2388:40:11",
                              "nodeType": "YulIdentifier",
                              "src": "2388:40:11"
                            },
                            "nativeSrc": "2388:48:11",
                            "nodeType": "YulFunctionCall",
                            "src": "2388:48:11"
                          }
                        ],
                        "functionName": {
                          "name": "allocate_memory",
                          "nativeSrc": "2372:15:11",
                          "nodeType": "YulIdentifier",
                          "src": "2372:15:11"
                        },
                        "nativeSrc": "2372:65:11",
                        "nodeType": "YulFunctionCall",
                        "src": "2372:65:11"
                      },
                      "variableNames": [
                        {
                          "name": "array",
                          "nativeSrc": "2363:5:11",
                          "nodeType": "YulIdentifier",
                          "src": "2363:5:11"
                        }
                      ]
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "array",
                            "nativeSrc": "2453:5:11",
                            "nodeType": "YulIdentifier",
                            "src": "2453:5:11"
                          },
                          {
                            "name": "length",
                            "nativeSrc": "2460:6:11",
                            "nodeType": "YulIdentifier",
                            "src": "2460:6:11"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nativeSrc": "2446:6:11",
                          "nodeType": "YulIdentifier",
                          "src": "2446:6:11"
                        },
                        "nativeSrc": "2446:21:11",
                        "nodeType": "YulFunctionCall",
                        "src": "2446:21:11"
                      },
                      "nativeSrc": "2446:21:11",
                      "nodeType": "YulExpressionStatement",
                      "src": "2446:21:11"
                    },
                    {
                      "nativeSrc": "2476:27:11",
                      "nodeType": "YulVariableDeclaration",
                      "src": "2476:27:11",
                      "value": {
                        "arguments": [
                          {
                            "name": "array",
                            "nativeSrc": "2491:5:11",
                            "nodeType": "YulIdentifier",
                            "src": "2491:5:11"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "2498:4:11",
                            "nodeType": "YulLiteral",
                            "src": "2498:4:11",
                            "type": "",
                            "value": "0x20"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nativeSrc": "2487:3:11",
                          "nodeType": "YulIdentifier",
                          "src": "2487:3:11"
                        },
                        "nativeSrc": "2487:16:11",
                        "nodeType": "YulFunctionCall",
                        "src": "2487:16:11"
                      },
                      "variables": [
                        {
                          "name": "dst",
                          "nativeSrc": "2480:3:11",
                          "nodeType": "YulTypedName",
                          "src": "2480:3:11",
                          "type": ""
                        }
                      ]
                    },
                    {
                      "body": {
                        "nativeSrc": "2541:83:11",
                        "nodeType": "YulBlock",
                        "src": "2541:83:11",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [],
                              "functionName": {
                                "name": "revert_error_987264b3b1d58a9c7f8255e93e81c77d86d6299019c33110a076957a3e06e2ae",
                                "nativeSrc": "2543:77:11",
                                "nodeType": "YulIdentifier",
                                "src": "2543:77:11"
                              },
                              "nativeSrc": "2543:79:11",
                              "nodeType": "YulFunctionCall",
                              "src": "2543:79:11"
                            },
                            "nativeSrc": "2543:79:11",
                            "nodeType": "YulExpressionStatement",
                            "src": "2543:79:11"
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "src",
                                "nativeSrc": "2522:3:11",
                                "nodeType": "YulIdentifier",
                                "src": "2522:3:11"
                              },
                              {
                                "name": "length",
                                "nativeSrc": "2527:6:11",
                                "nodeType": "YulIdentifier",
                                "src": "2527:6:11"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nativeSrc": "2518:3:11",
                              "nodeType": "YulIdentifier",
                              "src": "2518:3:11"
                            },
                            "nativeSrc": "2518:16:11",
                            "nodeType": "YulFunctionCall",
                            "src": "2518:16:11"
                          },
                          {
                            "name": "end",
                            "nativeSrc": "2536:3:11",
                            "nodeType": "YulIdentifier",
                            "src": "2536:3:11"
                          }
                        ],
                        "functionName": {
                          "name": "gt",
                          "nativeSrc": "2515:2:11",
                          "nodeType": "YulIdentifier",
                          "src": "2515:2:11"
                        },
                        "nativeSrc": "2515:25:11",
                        "nodeType": "YulFunctionCall",
                        "src": "2515:25:11"
                      },
                      "nativeSrc": "2512:112:11",
                      "nodeType": "YulIf",
                      "src": "2512:112:11"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "src",
                            "nativeSrc": "2670:3:11",
                            "nodeType": "YulIdentifier",
                            "src": "2670:3:11"
                          },
                          {
                            "name": "dst",
                            "nativeSrc": "2675:3:11",
                            "nodeType": "YulIdentifier",
                            "src": "2675:3:11"
                          },
                          {
                            "name": "length",
                            "nativeSrc": "2680:6:11",
                            "nodeType": "YulIdentifier",
                            "src": "2680:6:11"
                          }
                        ],
                        "functionName": {
                          "name": "copy_calldata_to_memory_with_cleanup",
                          "nativeSrc": "2633:36:11",
                          "nodeType": "YulIdentifier",
                          "src": "2633:36:11"
                        },
                        "nativeSrc": "2633:54:11",
                        "nodeType": "YulFunctionCall",
                        "src": "2633:54:11"
                      },
                      "nativeSrc": "2633:54:11",
                      "nodeType": "YulExpressionStatement",
                      "src": "2633:54:11"
                    }
                  ]
                },
                "name": "abi_decode_available_length_t_bytes_memory_ptr",
                "nativeSrc": "2270:423:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "src",
                    "nativeSrc": "2326:3:11",
                    "nodeType": "YulTypedName",
                    "src": "2326:3:11",
                    "type": ""
                  },
                  {
                    "name": "length",
                    "nativeSrc": "2331:6:11",
                    "nodeType": "YulTypedName",
                    "src": "2331:6:11",
                    "type": ""
                  },
                  {
                    "name": "end",
                    "nativeSrc": "2339:3:11",
                    "nodeType": "YulTypedName",
                    "src": "2339:3:11",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "array",
                    "nativeSrc": "2347:5:11",
                    "nodeType": "YulTypedName",
                    "src": "2347:5:11",
                    "type": ""
                  }
                ],
                "src": "2270:423:11"
              },
              {
                "body": {
                  "nativeSrc": "2773:277:11",
                  "nodeType": "YulBlock",
                  "src": "2773:277:11",
                  "statements": [
                    {
                      "body": {
                        "nativeSrc": "2822:83:11",
                        "nodeType": "YulBlock",
                        "src": "2822:83:11",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [],
                              "functionName": {
                                "name": "revert_error_1b9f4a0a5773e33b91aa01db23bf8c55fce1411167c872835e7fa00a4f17d46d",
                                "nativeSrc": "2824:77:11",
                                "nodeType": "YulIdentifier",
                                "src": "2824:77:11"
                              },
                              "nativeSrc": "2824:79:11",
                              "nodeType": "YulFunctionCall",
                              "src": "2824:79:11"
                            },
                            "nativeSrc": "2824:79:11",
                            "nodeType": "YulExpressionStatement",
                            "src": "2824:79:11"
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "arguments": [
                                  {
                                    "name": "offset",
                                    "nativeSrc": "2801:6:11",
                                    "nodeType": "YulIdentifier",
                                    "src": "2801:6:11"
                                  },
                                  {
                                    "kind": "number",
                                    "nativeSrc": "2809:4:11",
                                    "nodeType": "YulLiteral",
                                    "src": "2809:4:11",
                                    "type": "",
                                    "value": "0x1f"
                                  }
                                ],
                                "functionName": {
                                  "name": "add",
                                  "nativeSrc": "2797:3:11",
                                  "nodeType": "YulIdentifier",
                                  "src": "2797:3:11"
                                },
                                "nativeSrc": "2797:17:11",
                                "nodeType": "YulFunctionCall",
                                "src": "2797:17:11"
                              },
                              {
                                "name": "end",
                                "nativeSrc": "2816:3:11",
                                "nodeType": "YulIdentifier",
                                "src": "2816:3:11"
                              }
                            ],
                            "functionName": {
                              "name": "slt",
                              "nativeSrc": "2793:3:11",
                              "nodeType": "YulIdentifier",
                              "src": "2793:3:11"
                            },
                            "nativeSrc": "2793:27:11",
                            "nodeType": "YulFunctionCall",
                            "src": "2793:27:11"
                          }
                        ],
                        "functionName": {
                          "name": "iszero",
                          "nativeSrc": "2786:6:11",
                          "nodeType": "YulIdentifier",
                          "src": "2786:6:11"
                        },
                        "nativeSrc": "2786:35:11",
                        "nodeType": "YulFunctionCall",
                        "src": "2786:35:11"
                      },
                      "nativeSrc": "2783:122:11",
                      "nodeType": "YulIf",
                      "src": "2783:122:11"
                    },
                    {
                      "nativeSrc": "2914:34:11",
                      "nodeType": "YulVariableDeclaration",
                      "src": "2914:34:11",
                      "value": {
                        "arguments": [
                          {
                            "name": "offset",
                            "nativeSrc": "2941:6:11",
                            "nodeType": "YulIdentifier",
                            "src": "2941:6:11"
                          }
                        ],
                        "functionName": {
                          "name": "calldataload",
                          "nativeSrc": "2928:12:11",
                          "nodeType": "YulIdentifier",
                          "src": "2928:12:11"
                        },
                        "nativeSrc": "2928:20:11",
                        "nodeType": "YulFunctionCall",
                        "src": "2928:20:11"
                      },
                      "variables": [
                        {
                          "name": "length",
                          "nativeSrc": "2918:6:11",
                          "nodeType": "YulTypedName",
                          "src": "2918:6:11",
                          "type": ""
                        }
                      ]
                    },
                    {
                      "nativeSrc": "2957:87:11",
                      "nodeType": "YulAssignment",
                      "src": "2957:87:11",
                      "value": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "offset",
                                "nativeSrc": "3017:6:11",
                                "nodeType": "YulIdentifier",
                                "src": "3017:6:11"
                              },
                              {
                                "kind": "number",
                                "nativeSrc": "3025:4:11",
                                "nodeType": "YulLiteral",
                                "src": "3025:4:11",
                                "type": "",
                                "value": "0x20"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nativeSrc": "3013:3:11",
                              "nodeType": "YulIdentifier",
                              "src": "3013:3:11"
                            },
                            "nativeSrc": "3013:17:11",
                            "nodeType": "YulFunctionCall",
                            "src": "3013:17:11"
                          },
                          {
                            "name": "length",
                            "nativeSrc": "3032:6:11",
                            "nodeType": "YulIdentifier",
                            "src": "3032:6:11"
                          },
                          {
                            "name": "end",
                            "nativeSrc": "3040:3:11",
                            "nodeType": "YulIdentifier",
                            "src": "3040:3:11"
                          }
                        ],
                        "functionName": {
                          "name": "abi_decode_available_length_t_bytes_memory_ptr",
                          "nativeSrc": "2966:46:11",
                          "nodeType": "YulIdentifier",
                          "src": "2966:46:11"
                        },
                        "nativeSrc": "2966:78:11",
                        "nodeType": "YulFunctionCall",
                        "src": "2966:78:11"
                      },
                      "variableNames": [
                        {
                          "name": "array",
                          "nativeSrc": "2957:5:11",
                          "nodeType": "YulIdentifier",
                          "src": "2957:5:11"
                        }
                      ]
                    }
                  ]
                },
                "name": "abi_decode_t_bytes_memory_ptr",
                "nativeSrc": "2712:338:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "offset",
                    "nativeSrc": "2751:6:11",
                    "nodeType": "YulTypedName",
                    "src": "2751:6:11",
                    "type": ""
                  },
                  {
                    "name": "end",
                    "nativeSrc": "2759:3:11",
                    "nodeType": "YulTypedName",
                    "src": "2759:3:11",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "array",
                    "nativeSrc": "2767:5:11",
                    "nodeType": "YulTypedName",
                    "src": "2767:5:11",
                    "type": ""
                  }
                ],
                "src": "2712:338:11"
              },
              {
                "body": {
                  "nativeSrc": "3148:560:11",
                  "nodeType": "YulBlock",
                  "src": "3148:560:11",
                  "statements": [
                    {
                      "body": {
                        "nativeSrc": "3194:83:11",
                        "nodeType": "YulBlock",
                        "src": "3194:83:11",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [],
                              "functionName": {
                                "name": "revert_error_dbdddcbe895c83990c08b3492a0e83918d802a52331272ac6fdb6a7c4aea3b1b",
                                "nativeSrc": "3196:77:11",
                                "nodeType": "YulIdentifier",
                                "src": "3196:77:11"
                              },
                              "nativeSrc": "3196:79:11",
                              "nodeType": "YulFunctionCall",
                              "src": "3196:79:11"
                            },
                            "nativeSrc": "3196:79:11",
                            "nodeType": "YulExpressionStatement",
                            "src": "3196:79:11"
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "dataEnd",
                                "nativeSrc": "3169:7:11",
                                "nodeType": "YulIdentifier",
                                "src": "3169:7:11"
                              },
                              {
                                "name": "headStart",
                                "nativeSrc": "3178:9:11",
                                "nodeType": "YulIdentifier",
                                "src": "3178:9:11"
                              }
                            ],
                            "functionName": {
                              "name": "sub",
                              "nativeSrc": "3165:3:11",
                              "nodeType": "YulIdentifier",
                              "src": "3165:3:11"
                            },
                            "nativeSrc": "3165:23:11",
                            "nodeType": "YulFunctionCall",
                            "src": "3165:23:11"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "3190:2:11",
                            "nodeType": "YulLiteral",
                            "src": "3190:2:11",
                            "type": "",
                            "value": "64"
                          }
                        ],
                        "functionName": {
                          "name": "slt",
                          "nativeSrc": "3161:3:11",
                          "nodeType": "YulIdentifier",
                          "src": "3161:3:11"
                        },
                        "nativeSrc": "3161:32:11",
                        "nodeType": "YulFunctionCall",
                        "src": "3161:32:11"
                      },
                      "nativeSrc": "3158:119:11",
                      "nodeType": "YulIf",
                      "src": "3158:119:11"
                    },
                    {
                      "nativeSrc": "3287:117:11",
                      "nodeType": "YulBlock",
                      "src": "3287:117:11",
                      "statements": [
                        {
                          "nativeSrc": "3302:15:11",
                          "nodeType": "YulVariableDeclaration",
                          "src": "3302:15:11",
                          "value": {
                            "kind": "number",
                            "nativeSrc": "3316:1:11",
                            "nodeType": "YulLiteral",
                            "src": "3316:1:11",
                            "type": "",
                            "value": "0"
                          },
                          "variables": [
                            {
                              "name": "offset",
                              "nativeSrc": "3306:6:11",
                              "nodeType": "YulTypedName",
                              "src": "3306:6:11",
                              "type": ""
                            }
                          ]
                        },
                        {
                          "nativeSrc": "3331:63:11",
                          "nodeType": "YulAssignment",
                          "src": "3331:63:11",
                          "value": {
                            "arguments": [
                              {
                                "arguments": [
                                  {
                                    "name": "headStart",
                                    "nativeSrc": "3366:9:11",
                                    "nodeType": "YulIdentifier",
                                    "src": "3366:9:11"
                                  },
                                  {
                                    "name": "offset",
                                    "nativeSrc": "3377:6:11",
                                    "nodeType": "YulIdentifier",
                                    "src": "3377:6:11"
                                  }
                                ],
                                "functionName": {
                                  "name": "add",
                                  "nativeSrc": "3362:3:11",
                                  "nodeType": "YulIdentifier",
                                  "src": "3362:3:11"
                                },
                                "nativeSrc": "3362:22:11",
                                "nodeType": "YulFunctionCall",
                                "src": "3362:22:11"
                              },
                              {
                                "name": "dataEnd",
                                "nativeSrc": "3386:7:11",
                                "nodeType": "YulIdentifier",
                                "src": "3386:7:11"
                              }
                            ],
                            "functionName": {
                              "name": "abi_decode_t_address",
                              "nativeSrc": "3341:20:11",
                              "nodeType": "YulIdentifier",
                              "src": "3341:20:11"
                            },
                            "nativeSrc": "3341:53:11",
                            "nodeType": "YulFunctionCall",
                            "src": "3341:53:11"
                          },
                          "variableNames": [
                            {
                              "name": "value0",
                              "nativeSrc": "3331:6:11",
                              "nodeType": "YulIdentifier",
                              "src": "3331:6:11"
                            }
                          ]
                        }
                      ]
                    },
                    {
                      "nativeSrc": "3414:287:11",
                      "nodeType": "YulBlock",
                      "src": "3414:287:11",
                      "statements": [
                        {
                          "nativeSrc": "3429:46:11",
                          "nodeType": "YulVariableDeclaration",
                          "src": "3429:46:11",
                          "value": {
                            "arguments": [
                              {
                                "arguments": [
                                  {
                                    "name": "headStart",
                                    "nativeSrc": "3460:9:11",
                                    "nodeType": "YulIdentifier",
                                    "src": "3460:9:11"
                                  },
                                  {
                                    "kind": "number",
                                    "nativeSrc": "3471:2:11",
                                    "nodeType": "YulLiteral",
                                    "src": "3471:2:11",
                                    "type": "",
                                    "value": "32"
                                  }
                                ],
                                "functionName": {
                                  "name": "add",
                                  "nativeSrc": "3456:3:11",
                                  "nodeType": "YulIdentifier",
                                  "src": "3456:3:11"
                                },
                                "nativeSrc": "3456:18:11",
                                "nodeType": "YulFunctionCall",
                                "src": "3456:18:11"
                              }
                            ],
                            "functionName": {
                              "name": "calldataload",
                              "nativeSrc": "3443:12:11",
                              "nodeType": "YulIdentifier",
                              "src": "3443:12:11"
                            },
                            "nativeSrc": "3443:32:11",
                            "nodeType": "YulFunctionCall",
                            "src": "3443:32:11"
                          },
                          "variables": [
                            {
                              "name": "offset",
                              "nativeSrc": "3433:6:11",
                              "nodeType": "YulTypedName",
                              "src": "3433:6:11",
                              "type": ""
                            }
                          ]
                        },
                        {
                          "body": {
                            "nativeSrc": "3522:83:11",
                            "nodeType": "YulBlock",
                            "src": "3522:83:11",
                            "statements": [
                              {
                                "expression": {
                                  "arguments": [],
                                  "functionName": {
                                    "name": "revert_error_c1322bf8034eace5e0b5c7295db60986aa89aae5e0ea0873e4689e076861a5db",
                                    "nativeSrc": "3524:77:11",
                                    "nodeType": "YulIdentifier",
                                    "src": "3524:77:11"
                                  },
                                  "nativeSrc": "3524:79:11",
                                  "nodeType": "YulFunctionCall",
                                  "src": "3524:79:11"
                                },
                                "nativeSrc": "3524:79:11",
                                "nodeType": "YulExpressionStatement",
                                "src": "3524:79:11"
                              }
                            ]
                          },
                          "condition": {
                            "arguments": [
                              {
                                "name": "offset",
                                "nativeSrc": "3494:6:11",
                                "nodeType": "YulIdentifier",
                                "src": "3494:6:11"
                              },
                              {
                                "kind": "number",
                                "nativeSrc": "3502:18:11",
                                "nodeType": "YulLiteral",
                                "src": "3502:18:11",
                                "type": "",
                                "value": "0xffffffffffffffff"
                              }
                            ],
                            "functionName": {
                              "name": "gt",
                              "nativeSrc": "3491:2:11",
                              "nodeType": "YulIdentifier",
                              "src": "3491:2:11"
                            },
                            "nativeSrc": "3491:30:11",
                            "nodeType": "YulFunctionCall",
                            "src": "3491:30:11"
                          },
                          "nativeSrc": "3488:117:11",
                          "nodeType": "YulIf",
                          "src": "3488:117:11"
                        },
                        {
                          "nativeSrc": "3619:72:11",
                          "nodeType": "YulAssignment",
                          "src": "3619:72:11",
                          "value": {
                            "arguments": [
                              {
                                "arguments": [
                                  {
                                    "name": "headStart",
                                    "nativeSrc": "3663:9:11",
                                    "nodeType": "YulIdentifier",
                                    "src": "3663:9:11"
                                  },
                                  {
                                    "name": "offset",
                                    "nativeSrc": "3674:6:11",
                                    "nodeType": "YulIdentifier",
                                    "src": "3674:6:11"
                                  }
                                ],
                                "functionName": {
                                  "name": "add",
                                  "nativeSrc": "3659:3:11",
                                  "nodeType": "YulIdentifier",
                                  "src": "3659:3:11"
                                },
                                "nativeSrc": "3659:22:11",
                                "nodeType": "YulFunctionCall",
                                "src": "3659:22:11"
                              },
                              {
                                "name": "dataEnd",
                                "nativeSrc": "3683:7:11",
                                "nodeType": "YulIdentifier",
                                "src": "3683:7:11"
                              }
                            ],
                            "functionName": {
                              "name": "abi_decode_t_bytes_memory_ptr",
                              "nativeSrc": "3629:29:11",
                              "nodeType": "YulIdentifier",
                              "src": "3629:29:11"
                            },
                            "nativeSrc": "3629:62:11",
                            "nodeType": "YulFunctionCall",
                            "src": "3629:62:11"
                          },
                          "variableNames": [
                            {
                              "name": "value1",
                              "nativeSrc": "3619:6:11",
                              "nodeType": "YulIdentifier",
                              "src": "3619:6:11"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                },
                "name": "abi_decode_tuple_t_addresst_bytes_memory_ptr",
                "nativeSrc": "3056:652:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "headStart",
                    "nativeSrc": "3110:9:11",
                    "nodeType": "YulTypedName",
                    "src": "3110:9:11",
                    "type": ""
                  },
                  {
                    "name": "dataEnd",
                    "nativeSrc": "3121:7:11",
                    "nodeType": "YulTypedName",
                    "src": "3121:7:11",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "value0",
                    "nativeSrc": "3133:6:11",
                    "nodeType": "YulTypedName",
                    "src": "3133:6:11",
                    "type": ""
                  },
                  {
                    "name": "value1",
                    "nativeSrc": "3141:6:11",
                    "nodeType": "YulTypedName",
                    "src": "3141:6:11",
                    "type": ""
                  }
                ],
                "src": "3056:652:11"
              },
              {
                "body": {
                  "nativeSrc": "3759:32:11",
                  "nodeType": "YulBlock",
                  "src": "3759:32:11",
                  "statements": [
                    {
                      "nativeSrc": "3769:16:11",
                      "nodeType": "YulAssignment",
                      "src": "3769:16:11",
                      "value": {
                        "name": "value",
                        "nativeSrc": "3780:5:11",
                        "nodeType": "YulIdentifier",
                        "src": "3780:5:11"
                      },
                      "variableNames": [
                        {
                          "name": "cleaned",
                          "nativeSrc": "3769:7:11",
                          "nodeType": "YulIdentifier",
                          "src": "3769:7:11"
                        }
                      ]
                    }
                  ]
                },
                "name": "cleanup_t_bytes32",
                "nativeSrc": "3714:77:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "value",
                    "nativeSrc": "3741:5:11",
                    "nodeType": "YulTypedName",
                    "src": "3741:5:11",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "cleaned",
                    "nativeSrc": "3751:7:11",
                    "nodeType": "YulTypedName",
                    "src": "3751:7:11",
                    "type": ""
                  }
                ],
                "src": "3714:77:11"
              },
              {
                "body": {
                  "nativeSrc": "3862:53:11",
                  "nodeType": "YulBlock",
                  "src": "3862:53:11",
                  "statements": [
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "pos",
                            "nativeSrc": "3879:3:11",
                            "nodeType": "YulIdentifier",
                            "src": "3879:3:11"
                          },
                          {
                            "arguments": [
                              {
                                "name": "value",
                                "nativeSrc": "3902:5:11",
                                "nodeType": "YulIdentifier",
                                "src": "3902:5:11"
                              }
                            ],
                            "functionName": {
                              "name": "cleanup_t_bytes32",
                              "nativeSrc": "3884:17:11",
                              "nodeType": "YulIdentifier",
                              "src": "3884:17:11"
                            },
                            "nativeSrc": "3884:24:11",
                            "nodeType": "YulFunctionCall",
                            "src": "3884:24:11"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nativeSrc": "3872:6:11",
                          "nodeType": "YulIdentifier",
                          "src": "3872:6:11"
                        },
                        "nativeSrc": "3872:37:11",
                        "nodeType": "YulFunctionCall",
                        "src": "3872:37:11"
                      },
                      "nativeSrc": "3872:37:11",
                      "nodeType": "YulExpressionStatement",
                      "src": "3872:37:11"
                    }
                  ]
                },
                "name": "abi_encode_t_bytes32_to_t_bytes32_fromStack",
                "nativeSrc": "3797:118:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "value",
                    "nativeSrc": "3850:5:11",
                    "nodeType": "YulTypedName",
                    "src": "3850:5:11",
                    "type": ""
                  },
                  {
                    "name": "pos",
                    "nativeSrc": "3857:3:11",
                    "nodeType": "YulTypedName",
                    "src": "3857:3:11",
                    "type": ""
                  }
                ],
                "src": "3797:118:11"
              },
              {
                "body": {
                  "nativeSrc": "4019:124:11",
                  "nodeType": "YulBlock",
                  "src": "4019:124:11",
                  "statements": [
                    {
                      "nativeSrc": "4029:26:11",
                      "nodeType": "YulAssignment",
                      "src": "4029:26:11",
                      "value": {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nativeSrc": "4041:9:11",
                            "nodeType": "YulIdentifier",
                            "src": "4041:9:11"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "4052:2:11",
                            "nodeType": "YulLiteral",
                            "src": "4052:2:11",
                            "type": "",
                            "value": "32"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nativeSrc": "4037:3:11",
                          "nodeType": "YulIdentifier",
                          "src": "4037:3:11"
                        },
                        "nativeSrc": "4037:18:11",
                        "nodeType": "YulFunctionCall",
                        "src": "4037:18:11"
                      },
                      "variableNames": [
                        {
                          "name": "tail",
                          "nativeSrc": "4029:4:11",
                          "nodeType": "YulIdentifier",
                          "src": "4029:4:11"
                        }
                      ]
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "value0",
                            "nativeSrc": "4109:6:11",
                            "nodeType": "YulIdentifier",
                            "src": "4109:6:11"
                          },
                          {
                            "arguments": [
                              {
                                "name": "headStart",
                                "nativeSrc": "4122:9:11",
                                "nodeType": "YulIdentifier",
                                "src": "4122:9:11"
                              },
                              {
                                "kind": "number",
                                "nativeSrc": "4133:1:11",
                                "nodeType": "YulLiteral",
                                "src": "4133:1:11",
                                "type": "",
                                "value": "0"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nativeSrc": "4118:3:11",
                              "nodeType": "YulIdentifier",
                              "src": "4118:3:11"
                            },
                            "nativeSrc": "4118:17:11",
                            "nodeType": "YulFunctionCall",
                            "src": "4118:17:11"
                          }
                        ],
                        "functionName": {
                          "name": "abi_encode_t_bytes32_to_t_bytes32_fromStack",
                          "nativeSrc": "4065:43:11",
                          "nodeType": "YulIdentifier",
                          "src": "4065:43:11"
                        },
                        "nativeSrc": "4065:71:11",
                        "nodeType": "YulFunctionCall",
                        "src": "4065:71:11"
                      },
                      "nativeSrc": "4065:71:11",
                      "nodeType": "YulExpressionStatement",
                      "src": "4065:71:11"
                    }
                  ]
                },
                "name": "abi_encode_tuple_t_bytes32__to_t_bytes32__fromStack_reversed",
                "nativeSrc": "3921:222:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "headStart",
                    "nativeSrc": "3991:9:11",
                    "nodeType": "YulTypedName",
                    "src": "3991:9:11",
                    "type": ""
                  },
                  {
                    "name": "value0",
                    "nativeSrc": "4003:6:11",
                    "nodeType": "YulTypedName",
                    "src": "4003:6:11",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "tail",
                    "nativeSrc": "4014:4:11",
                    "nodeType": "YulTypedName",
                    "src": "4014:4:11",
                    "type": ""
                  }
                ],
                "src": "3921:222:11"
              },
              {
                "body": {
                  "nativeSrc": "4214:53:11",
                  "nodeType": "YulBlock",
                  "src": "4214:53:11",
                  "statements": [
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "pos",
                            "nativeSrc": "4231:3:11",
                            "nodeType": "YulIdentifier",
                            "src": "4231:3:11"
                          },
                          {
                            "arguments": [
                              {
                                "name": "value",
                                "nativeSrc": "4254:5:11",
                                "nodeType": "YulIdentifier",
                                "src": "4254:5:11"
                              }
                            ],
                            "functionName": {
                              "name": "cleanup_t_address",
                              "nativeSrc": "4236:17:11",
                              "nodeType": "YulIdentifier",
                              "src": "4236:17:11"
                            },
                            "nativeSrc": "4236:24:11",
                            "nodeType": "YulFunctionCall",
                            "src": "4236:24:11"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nativeSrc": "4224:6:11",
                          "nodeType": "YulIdentifier",
                          "src": "4224:6:11"
                        },
                        "nativeSrc": "4224:37:11",
                        "nodeType": "YulFunctionCall",
                        "src": "4224:37:11"
                      },
                      "nativeSrc": "4224:37:11",
                      "nodeType": "YulExpressionStatement",
                      "src": "4224:37:11"
                    }
                  ]
                },
                "name": "abi_encode_t_address_to_t_address_fromStack",
                "nativeSrc": "4149:118:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "value",
                    "nativeSrc": "4202:5:11",
                    "nodeType": "YulTypedName",
                    "src": "4202:5:11",
                    "type": ""
                  },
                  {
                    "name": "pos",
                    "nativeSrc": "4209:3:11",
                    "nodeType": "YulTypedName",
                    "src": "4209:3:11",
                    "type": ""
                  }
                ],
                "src": "4149:118:11"
              },
              {
                "body": {
                  "nativeSrc": "4371:124:11",
                  "nodeType": "YulBlock",
                  "src": "4371:124:11",
                  "statements": [
                    {
                      "nativeSrc": "4381:26:11",
                      "nodeType": "YulAssignment",
                      "src": "4381:26:11",
                      "value": {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nativeSrc": "4393:9:11",
                            "nodeType": "YulIdentifier",
                            "src": "4393:9:11"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "4404:2:11",
                            "nodeType": "YulLiteral",
                            "src": "4404:2:11",
                            "type": "",
                            "value": "32"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nativeSrc": "4389:3:11",
                          "nodeType": "YulIdentifier",
                          "src": "4389:3:11"
                        },
                        "nativeSrc": "4389:18:11",
                        "nodeType": "YulFunctionCall",
                        "src": "4389:18:11"
                      },
                      "variableNames": [
                        {
                          "name": "tail",
                          "nativeSrc": "4381:4:11",
                          "nodeType": "YulIdentifier",
                          "src": "4381:4:11"
                        }
                      ]
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "value0",
                            "nativeSrc": "4461:6:11",
                            "nodeType": "YulIdentifier",
                            "src": "4461:6:11"
                          },
                          {
                            "arguments": [
                              {
                                "name": "headStart",
                                "nativeSrc": "4474:9:11",
                                "nodeType": "YulIdentifier",
                                "src": "4474:9:11"
                              },
                              {
                                "kind": "number",
                                "nativeSrc": "4485:1:11",
                                "nodeType": "YulLiteral",
                                "src": "4485:1:11",
                                "type": "",
                                "value": "0"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nativeSrc": "4470:3:11",
                              "nodeType": "YulIdentifier",
                              "src": "4470:3:11"
                            },
                            "nativeSrc": "4470:17:11",
                            "nodeType": "YulFunctionCall",
                            "src": "4470:17:11"
                          }
                        ],
                        "functionName": {
                          "name": "abi_encode_t_address_to_t_address_fromStack",
                          "nativeSrc": "4417:43:11",
                          "nodeType": "YulIdentifier",
                          "src": "4417:43:11"
                        },
                        "nativeSrc": "4417:71:11",
                        "nodeType": "YulFunctionCall",
                        "src": "4417:71:11"
                      },
                      "nativeSrc": "4417:71:11",
                      "nodeType": "YulExpressionStatement",
                      "src": "4417:71:11"
                    }
                  ]
                },
                "name": "abi_encode_tuple_t_address__to_t_address__fromStack_reversed",
                "nativeSrc": "4273:222:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "headStart",
                    "nativeSrc": "4343:9:11",
                    "nodeType": "YulTypedName",
                    "src": "4343:9:11",
                    "type": ""
                  },
                  {
                    "name": "value0",
                    "nativeSrc": "4355:6:11",
                    "nodeType": "YulTypedName",
                    "src": "4355:6:11",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "tail",
                    "nativeSrc": "4366:4:11",
                    "nodeType": "YulTypedName",
                    "src": "4366:4:11",
                    "type": ""
                  }
                ],
                "src": "4273:222:11"
              },
              {
                "body": {
                  "nativeSrc": "4560:40:11",
                  "nodeType": "YulBlock",
                  "src": "4560:40:11",
                  "statements": [
                    {
                      "nativeSrc": "4571:22:11",
                      "nodeType": "YulAssignment",
                      "src": "4571:22:11",
                      "value": {
                        "arguments": [
                          {
                            "name": "value",
                            "nativeSrc": "4587:5:11",
                            "nodeType": "YulIdentifier",
                            "src": "4587:5:11"
                          }
                        ],
                        "functionName": {
                          "name": "mload",
                          "nativeSrc": "4581:5:11",
                          "nodeType": "YulIdentifier",
                          "src": "4581:5:11"
                        },
                        "nativeSrc": "4581:12:11",
                        "nodeType": "YulFunctionCall",
                        "src": "4581:12:11"
                      },
                      "variableNames": [
                        {
                          "name": "length",
                          "nativeSrc": "4571:6:11",
                          "nodeType": "YulIdentifier",
                          "src": "4571:6:11"
                        }
                      ]
                    }
                  ]
                },
                "name": "array_length_t_string_memory_ptr",
                "nativeSrc": "4501:99:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "value",
                    "nativeSrc": "4543:5:11",
                    "nodeType": "YulTypedName",
                    "src": "4543:5:11",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "length",
                    "nativeSrc": "4553:6:11",
                    "nodeType": "YulTypedName",
                    "src": "4553:6:11",
                    "type": ""
                  }
                ],
                "src": "4501:99:11"
              },
              {
                "body": {
                  "nativeSrc": "4702:73:11",
                  "nodeType": "YulBlock",
                  "src": "4702:73:11",
                  "statements": [
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "pos",
                            "nativeSrc": "4719:3:11",
                            "nodeType": "YulIdentifier",
                            "src": "4719:3:11"
                          },
                          {
                            "name": "length",
                            "nativeSrc": "4724:6:11",
                            "nodeType": "YulIdentifier",
                            "src": "4724:6:11"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nativeSrc": "4712:6:11",
                          "nodeType": "YulIdentifier",
                          "src": "4712:6:11"
                        },
                        "nativeSrc": "4712:19:11",
                        "nodeType": "YulFunctionCall",
                        "src": "4712:19:11"
                      },
                      "nativeSrc": "4712:19:11",
                      "nodeType": "YulExpressionStatement",
                      "src": "4712:19:11"
                    },
                    {
                      "nativeSrc": "4740:29:11",
                      "nodeType": "YulAssignment",
                      "src": "4740:29:11",
                      "value": {
                        "arguments": [
                          {
                            "name": "pos",
                            "nativeSrc": "4759:3:11",
                            "nodeType": "YulIdentifier",
                            "src": "4759:3:11"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "4764:4:11",
                            "nodeType": "YulLiteral",
                            "src": "4764:4:11",
                            "type": "",
                            "value": "0x20"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nativeSrc": "4755:3:11",
                          "nodeType": "YulIdentifier",
                          "src": "4755:3:11"
                        },
                        "nativeSrc": "4755:14:11",
                        "nodeType": "YulFunctionCall",
                        "src": "4755:14:11"
                      },
                      "variableNames": [
                        {
                          "name": "updated_pos",
                          "nativeSrc": "4740:11:11",
                          "nodeType": "YulIdentifier",
                          "src": "4740:11:11"
                        }
                      ]
                    }
                  ]
                },
                "name": "array_storeLengthForEncoding_t_string_memory_ptr_fromStack",
                "nativeSrc": "4606:169:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "pos",
                    "nativeSrc": "4674:3:11",
                    "nodeType": "YulTypedName",
                    "src": "4674:3:11",
                    "type": ""
                  },
                  {
                    "name": "length",
                    "nativeSrc": "4679:6:11",
                    "nodeType": "YulTypedName",
                    "src": "4679:6:11",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "updated_pos",
                    "nativeSrc": "4690:11:11",
                    "nodeType": "YulTypedName",
                    "src": "4690:11:11",
                    "type": ""
                  }
                ],
                "src": "4606:169:11"
              },
              {
                "body": {
                  "nativeSrc": "4843:77:11",
                  "nodeType": "YulBlock",
                  "src": "4843:77:11",
                  "statements": [
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "dst",
                            "nativeSrc": "4860:3:11",
                            "nodeType": "YulIdentifier",
                            "src": "4860:3:11"
                          },
                          {
                            "name": "src",
                            "nativeSrc": "4865:3:11",
                            "nodeType": "YulIdentifier",
                            "src": "4865:3:11"
                          },
                          {
                            "name": "length",
                            "nativeSrc": "4870:6:11",
                            "nodeType": "YulIdentifier",
                            "src": "4870:6:11"
                          }
                        ],
                        "functionName": {
                          "name": "mcopy",
                          "nativeSrc": "4854:5:11",
                          "nodeType": "YulIdentifier",
                          "src": "4854:5:11"
                        },
                        "nativeSrc": "4854:23:11",
                        "nodeType": "YulFunctionCall",
                        "src": "4854:23:11"
                      },
                      "nativeSrc": "4854:23:11",
                      "nodeType": "YulExpressionStatement",
                      "src": "4854:23:11"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "dst",
                                "nativeSrc": "4897:3:11",
                                "nodeType": "YulIdentifier",
                                "src": "4897:3:11"
                              },
                              {
                                "name": "length",
                                "nativeSrc": "4902:6:11",
                                "nodeType": "YulIdentifier",
                                "src": "4902:6:11"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nativeSrc": "4893:3:11",
                              "nodeType": "YulIdentifier",
                              "src": "4893:3:11"
                            },
                            "nativeSrc": "4893:16:11",
                            "nodeType": "YulFunctionCall",
                            "src": "4893:16:11"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "4911:1:11",
                            "nodeType": "YulLiteral",
                            "src": "4911:1:11",
                            "type": "",
                            "value": "0"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nativeSrc": "4886:6:11",
                          "nodeType": "YulIdentifier",
                          "src": "4886:6:11"
                        },
                        "nativeSrc": "4886:27:11",
                        "nodeType": "YulFunctionCall",
                        "src": "4886:27:11"
                      },
                      "nativeSrc": "4886:27:11",
                      "nodeType": "YulExpressionStatement",
                      "src": "4886:27:11"
                    }
                  ]
                },
                "name": "copy_memory_to_memory_with_cleanup",
                "nativeSrc": "4781:139:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "src",
                    "nativeSrc": "4825:3:11",
                    "nodeType": "YulTypedName",
                    "src": "4825:3:11",
                    "type": ""
                  },
                  {
                    "name": "dst",
                    "nativeSrc": "4830:3:11",
                    "nodeType": "YulTypedName",
                    "src": "4830:3:11",
                    "type": ""
                  },
                  {
                    "name": "length",
                    "nativeSrc": "4835:6:11",
                    "nodeType": "YulTypedName",
                    "src": "4835:6:11",
                    "type": ""
                  }
                ],
                "src": "4781:139:11"
              },
              {
                "body": {
                  "nativeSrc": "5018:285:11",
                  "nodeType": "YulBlock",
                  "src": "5018:285:11",
                  "statements": [
                    {
                      "nativeSrc": "5028:53:11",
                      "nodeType": "YulVariableDeclaration",
                      "src": "5028:53:11",
                      "value": {
                        "arguments": [
                          {
                            "name": "value",
                            "nativeSrc": "5075:5:11",
                            "nodeType": "YulIdentifier",
                            "src": "5075:5:11"
                          }
                        ],
                        "functionName": {
                          "name": "array_length_t_string_memory_ptr",
                          "nativeSrc": "5042:32:11",
                          "nodeType": "YulIdentifier",
                          "src": "5042:32:11"
                        },
                        "nativeSrc": "5042:39:11",
                        "nodeType": "YulFunctionCall",
                        "src": "5042:39:11"
                      },
                      "variables": [
                        {
                          "name": "length",
                          "nativeSrc": "5032:6:11",
                          "nodeType": "YulTypedName",
                          "src": "5032:6:11",
                          "type": ""
                        }
                      ]
                    },
                    {
                      "nativeSrc": "5090:78:11",
                      "nodeType": "YulAssignment",
                      "src": "5090:78:11",
                      "value": {
                        "arguments": [
                          {
                            "name": "pos",
                            "nativeSrc": "5156:3:11",
                            "nodeType": "YulIdentifier",
                            "src": "5156:3:11"
                          },
                          {
                            "name": "length",
                            "nativeSrc": "5161:6:11",
                            "nodeType": "YulIdentifier",
                            "src": "5161:6:11"
                          }
                        ],
                        "functionName": {
                          "name": "array_storeLengthForEncoding_t_string_memory_ptr_fromStack",
                          "nativeSrc": "5097:58:11",
                          "nodeType": "YulIdentifier",
                          "src": "5097:58:11"
                        },
                        "nativeSrc": "5097:71:11",
                        "nodeType": "YulFunctionCall",
                        "src": "5097:71:11"
                      },
                      "variableNames": [
                        {
                          "name": "pos",
                          "nativeSrc": "5090:3:11",
                          "nodeType": "YulIdentifier",
                          "src": "5090:3:11"
                        }
                      ]
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "value",
                                "nativeSrc": "5216:5:11",
                                "nodeType": "YulIdentifier",
                                "src": "5216:5:11"
                              },
                              {
                                "kind": "number",
                                "nativeSrc": "5223:4:11",
                                "nodeType": "YulLiteral",
                                "src": "5223:4:11",
                                "type": "",
                                "value": "0x20"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nativeSrc": "5212:3:11",
                              "nodeType": "YulIdentifier",
                              "src": "5212:3:11"
                            },
                            "nativeSrc": "5212:16:11",
                            "nodeType": "YulFunctionCall",
                            "src": "5212:16:11"
                          },
                          {
                            "name": "pos",
                            "nativeSrc": "5230:3:11",
                            "nodeType": "YulIdentifier",
                            "src": "5230:3:11"
                          },
                          {
                            "name": "length",
                            "nativeSrc": "5235:6:11",
                            "nodeType": "YulIdentifier",
                            "src": "5235:6:11"
                          }
                        ],
                        "functionName": {
                          "name": "copy_memory_to_memory_with_cleanup",
                          "nativeSrc": "5177:34:11",
                          "nodeType": "YulIdentifier",
                          "src": "5177:34:11"
                        },
                        "nativeSrc": "5177:65:11",
                        "nodeType": "YulFunctionCall",
                        "src": "5177:65:11"
                      },
                      "nativeSrc": "5177:65:11",
                      "nodeType": "YulExpressionStatement",
                      "src": "5177:65:11"
                    },
                    {
                      "nativeSrc": "5251:46:11",
                      "nodeType": "YulAssignment",
                      "src": "5251:46:11",
                      "value": {
                        "arguments": [
                          {
                            "name": "pos",
                            "nativeSrc": "5262:3:11",
                            "nodeType": "YulIdentifier",
                            "src": "5262:3:11"
                          },
                          {
                            "arguments": [
                              {
                                "name": "length",
                                "nativeSrc": "5289:6:11",
                                "nodeType": "YulIdentifier",
                                "src": "5289:6:11"
                              }
                            ],
                            "functionName": {
                              "name": "round_up_to_mul_of_32",
                              "nativeSrc": "5267:21:11",
                              "nodeType": "YulIdentifier",
                              "src": "5267:21:11"
                            },
                            "nativeSrc": "5267:29:11",
                            "nodeType": "YulFunctionCall",
                            "src": "5267:29:11"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nativeSrc": "5258:3:11",
                          "nodeType": "YulIdentifier",
                          "src": "5258:3:11"
                        },
                        "nativeSrc": "5258:39:11",
                        "nodeType": "YulFunctionCall",
                        "src": "5258:39:11"
                      },
                      "variableNames": [
                        {
                          "name": "end",
                          "nativeSrc": "5251:3:11",
                          "nodeType": "YulIdentifier",
                          "src": "5251:3:11"
                        }
                      ]
                    }
                  ]
                },
                "name": "abi_encode_t_string_memory_ptr_to_t_string_memory_ptr_fromStack",
                "nativeSrc": "4926:377:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "value",
                    "nativeSrc": "4999:5:11",
                    "nodeType": "YulTypedName",
                    "src": "4999:5:11",
                    "type": ""
                  },
                  {
                    "name": "pos",
                    "nativeSrc": "5006:3:11",
                    "nodeType": "YulTypedName",
                    "src": "5006:3:11",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "end",
                    "nativeSrc": "5014:3:11",
                    "nodeType": "YulTypedName",
                    "src": "5014:3:11",
                    "type": ""
                  }
                ],
                "src": "4926:377:11"
              },
              {
                "body": {
                  "nativeSrc": "5427:195:11",
                  "nodeType": "YulBlock",
                  "src": "5427:195:11",
                  "statements": [
                    {
                      "nativeSrc": "5437:26:11",
                      "nodeType": "YulAssignment",
                      "src": "5437:26:11",
                      "value": {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nativeSrc": "5449:9:11",
                            "nodeType": "YulIdentifier",
                            "src": "5449:9:11"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "5460:2:11",
                            "nodeType": "YulLiteral",
                            "src": "5460:2:11",
                            "type": "",
                            "value": "32"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nativeSrc": "5445:3:11",
                          "nodeType": "YulIdentifier",
                          "src": "5445:3:11"
                        },
                        "nativeSrc": "5445:18:11",
                        "nodeType": "YulFunctionCall",
                        "src": "5445:18:11"
                      },
                      "variableNames": [
                        {
                          "name": "tail",
                          "nativeSrc": "5437:4:11",
                          "nodeType": "YulIdentifier",
                          "src": "5437:4:11"
                        }
                      ]
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "headStart",
                                "nativeSrc": "5484:9:11",
                                "nodeType": "YulIdentifier",
                                "src": "5484:9:11"
                              },
                              {
                                "kind": "number",
                                "nativeSrc": "5495:1:11",
                                "nodeType": "YulLiteral",
                                "src": "5495:1:11",
                                "type": "",
                                "value": "0"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nativeSrc": "5480:3:11",
                              "nodeType": "YulIdentifier",
                              "src": "5480:3:11"
                            },
                            "nativeSrc": "5480:17:11",
                            "nodeType": "YulFunctionCall",
                            "src": "5480:17:11"
                          },
                          {
                            "arguments": [
                              {
                                "name": "tail",
                                "nativeSrc": "5503:4:11",
                                "nodeType": "YulIdentifier",
                                "src": "5503:4:11"
                              },
                              {
                                "name": "headStart",
                                "nativeSrc": "5509:9:11",
                                "nodeType": "YulIdentifier",
                                "src": "5509:9:11"
                              }
                            ],
                            "functionName": {
                              "name": "sub",
                              "nativeSrc": "5499:3:11",
                              "nodeType": "YulIdentifier",
                              "src": "5499:3:11"
                            },
                            "nativeSrc": "5499:20:11",
                            "nodeType": "YulFunctionCall",
                            "src": "5499:20:11"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nativeSrc": "5473:6:11",
                          "nodeType": "YulIdentifier",
                          "src": "5473:6:11"
                        },
                        "nativeSrc": "5473:47:11",
                        "nodeType": "YulFunctionCall",
                        "src": "5473:47:11"
                      },
                      "nativeSrc": "5473:47:11",
                      "nodeType": "YulExpressionStatement",
                      "src": "5473:47:11"
                    },
                    {
                      "nativeSrc": "5529:86:11",
                      "nodeType": "YulAssignment",
                      "src": "5529:86:11",
                      "value": {
                        "arguments": [
                          {
                            "name": "value0",
                            "nativeSrc": "5601:6:11",
                            "nodeType": "YulIdentifier",
                            "src": "5601:6:11"
                          },
                          {
                            "name": "tail",
                            "nativeSrc": "5610:4:11",
                            "nodeType": "YulIdentifier",
                            "src": "5610:4:11"
                          }
                        ],
                        "functionName": {
                          "name": "abi_encode_t_string_memory_ptr_to_t_string_memory_ptr_fromStack",
                          "nativeSrc": "5537:63:11",
                          "nodeType": "YulIdentifier",
                          "src": "5537:63:11"
                        },
                        "nativeSrc": "5537:78:11",
                        "nodeType": "YulFunctionCall",
                        "src": "5537:78:11"
                      },
                      "variableNames": [
                        {
                          "name": "tail",
                          "nativeSrc": "5529:4:11",
                          "nodeType": "YulIdentifier",
                          "src": "5529:4:11"
                        }
                      ]
                    }
                  ]
                },
                "name": "abi_encode_tuple_t_string_memory_ptr__to_t_string_memory_ptr__fromStack_reversed",
                "nativeSrc": "5309:313:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "headStart",
                    "nativeSrc": "5399:9:11",
                    "nodeType": "YulTypedName",
                    "src": "5399:9:11",
                    "type": ""
                  },
                  {
                    "name": "value0",
                    "nativeSrc": "5411:6:11",
                    "nodeType": "YulTypedName",
                    "src": "5411:6:11",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "tail",
                    "nativeSrc": "5422:4:11",
                    "nodeType": "YulTypedName",
                    "src": "5422:4:11",
                    "type": ""
                  }
                ],
                "src": "5309:313:11"
              },
              {
                "body": {
                  "nativeSrc": "5681:32:11",
                  "nodeType": "YulBlock",
                  "src": "5681:32:11",
                  "statements": [
                    {
                      "nativeSrc": "5691:16:11",
                      "nodeType": "YulAssignment",
                      "src": "5691:16:11",
                      "value": {
                        "name": "value",
                        "nativeSrc": "5702:5:11",
                        "nodeType": "YulIdentifier",
                        "src": "5702:5:11"
                      },
                      "variableNames": [
                        {
                          "name": "cleaned",
                          "nativeSrc": "5691:7:11",
                          "nodeType": "YulIdentifier",
                          "src": "5691:7:11"
                        }
                      ]
                    }
                  ]
                },
                "name": "cleanup_t_rational_1_by_1",
                "nativeSrc": "5628:85:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "value",
                    "nativeSrc": "5663:5:11",
                    "nodeType": "YulTypedName",
                    "src": "5663:5:11",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "cleaned",
                    "nativeSrc": "5673:7:11",
                    "nodeType": "YulTypedName",
                    "src": "5673:7:11",
                    "type": ""
                  }
                ],
                "src": "5628:85:11"
              },
              {
                "body": {
                  "nativeSrc": "5763:57:11",
                  "nodeType": "YulBlock",
                  "src": "5763:57:11",
                  "statements": [
                    {
                      "nativeSrc": "5773:41:11",
                      "nodeType": "YulAssignment",
                      "src": "5773:41:11",
                      "value": {
                        "arguments": [
                          {
                            "name": "value",
                            "nativeSrc": "5788:5:11",
                            "nodeType": "YulIdentifier",
                            "src": "5788:5:11"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "5795:18:11",
                            "nodeType": "YulLiteral",
                            "src": "5795:18:11",
                            "type": "",
                            "value": "0xffffffffffffffff"
                          }
                        ],
                        "functionName": {
                          "name": "and",
                          "nativeSrc": "5784:3:11",
                          "nodeType": "YulIdentifier",
                          "src": "5784:3:11"
                        },
                        "nativeSrc": "5784:30:11",
                        "nodeType": "YulFunctionCall",
                        "src": "5784:30:11"
                      },
                      "variableNames": [
                        {
                          "name": "cleaned",
                          "nativeSrc": "5773:7:11",
                          "nodeType": "YulIdentifier",
                          "src": "5773:7:11"
                        }
                      ]
                    }
                  ]
                },
                "name": "cleanup_t_uint64",
                "nativeSrc": "5719:101:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "value",
                    "nativeSrc": "5745:5:11",
                    "nodeType": "YulTypedName",
                    "src": "5745:5:11",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "cleaned",
                    "nativeSrc": "5755:7:11",
                    "nodeType": "YulTypedName",
                    "src": "5755:7:11",
                    "type": ""
                  }
                ],
                "src": "5719:101:11"
              },
              {
                "body": {
                  "nativeSrc": "5858:28:11",
                  "nodeType": "YulBlock",
                  "src": "5858:28:11",
                  "statements": [
                    {
                      "nativeSrc": "5868:12:11",
                      "nodeType": "YulAssignment",
                      "src": "5868:12:11",
                      "value": {
                        "name": "value",
                        "nativeSrc": "5875:5:11",
                        "nodeType": "YulIdentifier",
                        "src": "5875:5:11"
                      },
                      "variableNames": [
                        {
                          "name": "ret",
                          "nativeSrc": "5868:3:11",
                          "nodeType": "YulIdentifier",
                          "src": "5868:3:11"
                        }
                      ]
                    }
                  ]
                },
                "name": "identity",
                "nativeSrc": "5826:60:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "value",
                    "nativeSrc": "5844:5:11",
                    "nodeType": "YulTypedName",
                    "src": "5844:5:11",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "ret",
                    "nativeSrc": "5854:3:11",
                    "nodeType": "YulTypedName",
                    "src": "5854:3:11",
                    "type": ""
                  }
                ],
                "src": "5826:60:11"
              },
              {
                "body": {
                  "nativeSrc": "5959:89:11",
                  "nodeType": "YulBlock",
                  "src": "5959:89:11",
                  "statements": [
                    {
                      "nativeSrc": "5969:73:11",
                      "nodeType": "YulAssignment",
                      "src": "5969:73:11",
                      "value": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "arguments": [
                                  {
                                    "name": "value",
                                    "nativeSrc": "6034:5:11",
                                    "nodeType": "YulIdentifier",
                                    "src": "6034:5:11"
                                  }
                                ],
                                "functionName": {
                                  "name": "cleanup_t_rational_1_by_1",
                                  "nativeSrc": "6008:25:11",
                                  "nodeType": "YulIdentifier",
                                  "src": "6008:25:11"
                                },
                                "nativeSrc": "6008:32:11",
                                "nodeType": "YulFunctionCall",
                                "src": "6008:32:11"
                              }
                            ],
                            "functionName": {
                              "name": "identity",
                              "nativeSrc": "5999:8:11",
                              "nodeType": "YulIdentifier",
                              "src": "5999:8:11"
                            },
                            "nativeSrc": "5999:42:11",
                            "nodeType": "YulFunctionCall",
                            "src": "5999:42:11"
                          }
                        ],
                        "functionName": {
                          "name": "cleanup_t_uint64",
                          "nativeSrc": "5982:16:11",
                          "nodeType": "YulIdentifier",
                          "src": "5982:16:11"
                        },
                        "nativeSrc": "5982:60:11",
                        "nodeType": "YulFunctionCall",
                        "src": "5982:60:11"
                      },
                      "variableNames": [
                        {
                          "name": "converted",
                          "nativeSrc": "5969:9:11",
                          "nodeType": "YulIdentifier",
                          "src": "5969:9:11"
                        }
                      ]
                    }
                  ]
                },
                "name": "convert_t_rational_1_by_1_to_t_uint64",
                "nativeSrc": "5892:156:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "value",
                    "nativeSrc": "5939:5:11",
                    "nodeType": "YulTypedName",
                    "src": "5939:5:11",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "converted",
                    "nativeSrc": "5949:9:11",
                    "nodeType": "YulTypedName",
                    "src": "5949:9:11",
                    "type": ""
                  }
                ],
                "src": "5892:156:11"
              },
              {
                "body": {
                  "nativeSrc": "6126:73:11",
                  "nodeType": "YulBlock",
                  "src": "6126:73:11",
                  "statements": [
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "pos",
                            "nativeSrc": "6143:3:11",
                            "nodeType": "YulIdentifier",
                            "src": "6143:3:11"
                          },
                          {
                            "arguments": [
                              {
                                "name": "value",
                                "nativeSrc": "6186:5:11",
                                "nodeType": "YulIdentifier",
                                "src": "6186:5:11"
                              }
                            ],
                            "functionName": {
                              "name": "convert_t_rational_1_by_1_to_t_uint64",
                              "nativeSrc": "6148:37:11",
                              "nodeType": "YulIdentifier",
                              "src": "6148:37:11"
                            },
                            "nativeSrc": "6148:44:11",
                            "nodeType": "YulFunctionCall",
                            "src": "6148:44:11"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nativeSrc": "6136:6:11",
                          "nodeType": "YulIdentifier",
                          "src": "6136:6:11"
                        },
                        "nativeSrc": "6136:57:11",
                        "nodeType": "YulFunctionCall",
                        "src": "6136:57:11"
                      },
                      "nativeSrc": "6136:57:11",
                      "nodeType": "YulExpressionStatement",
                      "src": "6136:57:11"
                    }
                  ]
                },
                "name": "abi_encode_t_rational_1_by_1_to_t_uint64_fromStack",
                "nativeSrc": "6054:145:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "value",
                    "nativeSrc": "6114:5:11",
                    "nodeType": "YulTypedName",
                    "src": "6114:5:11",
                    "type": ""
                  },
                  {
                    "name": "pos",
                    "nativeSrc": "6121:3:11",
                    "nodeType": "YulTypedName",
                    "src": "6121:3:11",
                    "type": ""
                  }
                ],
                "src": "6054:145:11"
              },
              {
                "body": {
                  "nativeSrc": "6310:131:11",
                  "nodeType": "YulBlock",
                  "src": "6310:131:11",
                  "statements": [
                    {
                      "nativeSrc": "6320:26:11",
                      "nodeType": "YulAssignment",
                      "src": "6320:26:11",
                      "value": {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nativeSrc": "6332:9:11",
                            "nodeType": "YulIdentifier",
                            "src": "6332:9:11"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "6343:2:11",
                            "nodeType": "YulLiteral",
                            "src": "6343:2:11",
                            "type": "",
                            "value": "32"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nativeSrc": "6328:3:11",
                          "nodeType": "YulIdentifier",
                          "src": "6328:3:11"
                        },
                        "nativeSrc": "6328:18:11",
                        "nodeType": "YulFunctionCall",
                        "src": "6328:18:11"
                      },
                      "variableNames": [
                        {
                          "name": "tail",
                          "nativeSrc": "6320:4:11",
                          "nodeType": "YulIdentifier",
                          "src": "6320:4:11"
                        }
                      ]
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "value0",
                            "nativeSrc": "6407:6:11",
                            "nodeType": "YulIdentifier",
                            "src": "6407:6:11"
                          },
                          {
                            "arguments": [
                              {
                                "name": "headStart",
                                "nativeSrc": "6420:9:11",
                                "nodeType": "YulIdentifier",
                                "src": "6420:9:11"
                              },
                              {
                                "kind": "number",
                                "nativeSrc": "6431:1:11",
                                "nodeType": "YulLiteral",
                                "src": "6431:1:11",
                                "type": "",
                                "value": "0"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nativeSrc": "6416:3:11",
                              "nodeType": "YulIdentifier",
                              "src": "6416:3:11"
                            },
                            "nativeSrc": "6416:17:11",
                            "nodeType": "YulFunctionCall",
                            "src": "6416:17:11"
                          }
                        ],
                        "functionName": {
                          "name": "abi_encode_t_rational_1_by_1_to_t_uint64_fromStack",
                          "nativeSrc": "6356:50:11",
                          "nodeType": "YulIdentifier",
                          "src": "6356:50:11"
                        },
                        "nativeSrc": "6356:78:11",
                        "nodeType": "YulFunctionCall",
                        "src": "6356:78:11"
                      },
                      "nativeSrc": "6356:78:11",
                      "nodeType": "YulExpressionStatement",
                      "src": "6356:78:11"
                    }
                  ]
                },
                "name": "abi_encode_tuple_t_rational_1_by_1__to_t_uint64__fromStack_reversed",
                "nativeSrc": "6205:236:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "headStart",
                    "nativeSrc": "6282:9:11",
                    "nodeType": "YulTypedName",
                    "src": "6282:9:11",
                    "type": ""
                  },
                  {
                    "name": "value0",
                    "nativeSrc": "6294:6:11",
                    "nodeType": "YulTypedName",
                    "src": "6294:6:11",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "tail",
                    "nativeSrc": "6305:4:11",
                    "nodeType": "YulTypedName",
                    "src": "6305:4:11",
                    "type": ""
                  }
                ],
                "src": "6205:236:11"
              },
              {
                "body": {
                  "nativeSrc": "6490:79:11",
                  "nodeType": "YulBlock",
                  "src": "6490:79:11",
                  "statements": [
                    {
                      "body": {
                        "nativeSrc": "6547:16:11",
                        "nodeType": "YulBlock",
                        "src": "6547:16:11",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [
                                {
                                  "kind": "number",
                                  "nativeSrc": "6556:1:11",
                                  "nodeType": "YulLiteral",
                                  "src": "6556:1:11",
                                  "type": "",
                                  "value": "0"
                                },
                                {
                                  "kind": "number",
                                  "nativeSrc": "6559:1:11",
                                  "nodeType": "YulLiteral",
                                  "src": "6559:1:11",
                                  "type": "",
                                  "value": "0"
                                }
                              ],
                              "functionName": {
                                "name": "revert",
                                "nativeSrc": "6549:6:11",
                                "nodeType": "YulIdentifier",
                                "src": "6549:6:11"
                              },
                              "nativeSrc": "6549:12:11",
                              "nodeType": "YulFunctionCall",
                              "src": "6549:12:11"
                            },
                            "nativeSrc": "6549:12:11",
                            "nodeType": "YulExpressionStatement",
                            "src": "6549:12:11"
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "value",
                                "nativeSrc": "6513:5:11",
                                "nodeType": "YulIdentifier",
                                "src": "6513:5:11"
                              },
                              {
                                "arguments": [
                                  {
                                    "name": "value",
                                    "nativeSrc": "6538:5:11",
                                    "nodeType": "YulIdentifier",
                                    "src": "6538:5:11"
                                  }
                                ],
                                "functionName": {
                                  "name": "cleanup_t_bytes32",
                                  "nativeSrc": "6520:17:11",
                                  "nodeType": "YulIdentifier",
                                  "src": "6520:17:11"
                                },
                                "nativeSrc": "6520:24:11",
                                "nodeType": "YulFunctionCall",
                                "src": "6520:24:11"
                              }
                            ],
                            "functionName": {
                              "name": "eq",
                              "nativeSrc": "6510:2:11",
                              "nodeType": "YulIdentifier",
                              "src": "6510:2:11"
                            },
                            "nativeSrc": "6510:35:11",
                            "nodeType": "YulFunctionCall",
                            "src": "6510:35:11"
                          }
                        ],
                        "functionName": {
                          "name": "iszero",
                          "nativeSrc": "6503:6:11",
                          "nodeType": "YulIdentifier",
                          "src": "6503:6:11"
                        },
                        "nativeSrc": "6503:43:11",
                        "nodeType": "YulFunctionCall",
                        "src": "6503:43:11"
                      },
                      "nativeSrc": "6500:63:11",
                      "nodeType": "YulIf",
                      "src": "6500:63:11"
                    }
                  ]
                },
                "name": "validator_revert_t_bytes32",
                "nativeSrc": "6447:122:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "value",
                    "nativeSrc": "6483:5:11",
                    "nodeType": "YulTypedName",
                    "src": "6483:5:11",
                    "type": ""
                  }
                ],
                "src": "6447:122:11"
              },
              {
                "body": {
                  "nativeSrc": "6638:80:11",
                  "nodeType": "YulBlock",
                  "src": "6638:80:11",
                  "statements": [
                    {
                      "nativeSrc": "6648:22:11",
                      "nodeType": "YulAssignment",
                      "src": "6648:22:11",
                      "value": {
                        "arguments": [
                          {
                            "name": "offset",
                            "nativeSrc": "6663:6:11",
                            "nodeType": "YulIdentifier",
                            "src": "6663:6:11"
                          }
                        ],
                        "functionName": {
                          "name": "mload",
                          "nativeSrc": "6657:5:11",
                          "nodeType": "YulIdentifier",
                          "src": "6657:5:11"
                        },
                        "nativeSrc": "6657:13:11",
                        "nodeType": "YulFunctionCall",
                        "src": "6657:13:11"
                      },
                      "variableNames": [
                        {
                          "name": "value",
                          "nativeSrc": "6648:5:11",
                          "nodeType": "YulIdentifier",
                          "src": "6648:5:11"
                        }
                      ]
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "value",
                            "nativeSrc": "6706:5:11",
                            "nodeType": "YulIdentifier",
                            "src": "6706:5:11"
                          }
                        ],
                        "functionName": {
                          "name": "validator_revert_t_bytes32",
                          "nativeSrc": "6679:26:11",
                          "nodeType": "YulIdentifier",
                          "src": "6679:26:11"
                        },
                        "nativeSrc": "6679:33:11",
                        "nodeType": "YulFunctionCall",
                        "src": "6679:33:11"
                      },
                      "nativeSrc": "6679:33:11",
                      "nodeType": "YulExpressionStatement",
                      "src": "6679:33:11"
                    }
                  ]
                },
                "name": "abi_decode_t_bytes32_fromMemory",
                "nativeSrc": "6575:143:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "offset",
                    "nativeSrc": "6616:6:11",
                    "nodeType": "YulTypedName",
                    "src": "6616:6:11",
                    "type": ""
                  },
                  {
                    "name": "end",
                    "nativeSrc": "6624:3:11",
                    "nodeType": "YulTypedName",
                    "src": "6624:3:11",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "value",
                    "nativeSrc": "6632:5:11",
                    "nodeType": "YulTypedName",
                    "src": "6632:5:11",
                    "type": ""
                  }
                ],
                "src": "6575:143:11"
              },
              {
                "body": {
                  "nativeSrc": "6801:274:11",
                  "nodeType": "YulBlock",
                  "src": "6801:274:11",
                  "statements": [
                    {
                      "body": {
                        "nativeSrc": "6847:83:11",
                        "nodeType": "YulBlock",
                        "src": "6847:83:11",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [],
                              "functionName": {
                                "name": "revert_error_dbdddcbe895c83990c08b3492a0e83918d802a52331272ac6fdb6a7c4aea3b1b",
                                "nativeSrc": "6849:77:11",
                                "nodeType": "YulIdentifier",
                                "src": "6849:77:11"
                              },
                              "nativeSrc": "6849:79:11",
                              "nodeType": "YulFunctionCall",
                              "src": "6849:79:11"
                            },
                            "nativeSrc": "6849:79:11",
                            "nodeType": "YulExpressionStatement",
                            "src": "6849:79:11"
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "dataEnd",
                                "nativeSrc": "6822:7:11",
                                "nodeType": "YulIdentifier",
                                "src": "6822:7:11"
                              },
                              {
                                "name": "headStart",
                                "nativeSrc": "6831:9:11",
                                "nodeType": "YulIdentifier",
                                "src": "6831:9:11"
                              }
                            ],
                            "functionName": {
                              "name": "sub",
                              "nativeSrc": "6818:3:11",
                              "nodeType": "YulIdentifier",
                              "src": "6818:3:11"
                            },
                            "nativeSrc": "6818:23:11",
                            "nodeType": "YulFunctionCall",
                            "src": "6818:23:11"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "6843:2:11",
                            "nodeType": "YulLiteral",
                            "src": "6843:2:11",
                            "type": "",
                            "value": "32"
                          }
                        ],
                        "functionName": {
                          "name": "slt",
                          "nativeSrc": "6814:3:11",
                          "nodeType": "YulIdentifier",
                          "src": "6814:3:11"
                        },
                        "nativeSrc": "6814:32:11",
                        "nodeType": "YulFunctionCall",
                        "src": "6814:32:11"
                      },
                      "nativeSrc": "6811:119:11",
                      "nodeType": "YulIf",
                      "src": "6811:119:11"
                    },
                    {
                      "nativeSrc": "6940:128:11",
                      "nodeType": "YulBlock",
                      "src": "6940:128:11",
                      "statements": [
                        {
                          "nativeSrc": "6955:15:11",
                          "nodeType": "YulVariableDeclaration",
                          "src": "6955:15:11",
                          "value": {
                            "kind": "number",
                            "nativeSrc": "6969:1:11",
                            "nodeType": "YulLiteral",
                            "src": "6969:1:11",
                            "type": "",
                            "value": "0"
                          },
                          "variables": [
                            {
                              "name": "offset",
                              "nativeSrc": "6959:6:11",
                              "nodeType": "YulTypedName",
                              "src": "6959:6:11",
                              "type": ""
                            }
                          ]
                        },
                        {
                          "nativeSrc": "6984:74:11",
                          "nodeType": "YulAssignment",
                          "src": "6984:74:11",
                          "value": {
                            "arguments": [
                              {
                                "arguments": [
                                  {
                                    "name": "headStart",
                                    "nativeSrc": "7030:9:11",
                                    "nodeType": "YulIdentifier",
                                    "src": "7030:9:11"
                                  },
                                  {
                                    "name": "offset",
                                    "nativeSrc": "7041:6:11",
                                    "nodeType": "YulIdentifier",
                                    "src": "7041:6:11"
                                  }
                                ],
                                "functionName": {
                                  "name": "add",
                                  "nativeSrc": "7026:3:11",
                                  "nodeType": "YulIdentifier",
                                  "src": "7026:3:11"
                                },
                                "nativeSrc": "7026:22:11",
                                "nodeType": "YulFunctionCall",
                                "src": "7026:22:11"
                              },
                              {
                                "name": "dataEnd",
                                "nativeSrc": "7050:7:11",
                                "nodeType": "YulIdentifier",
                                "src": "7050:7:11"
                              }
                            ],
                            "functionName": {
                              "name": "abi_decode_t_bytes32_fromMemory",
                              "nativeSrc": "6994:31:11",
                              "nodeType": "YulIdentifier",
                              "src": "6994:31:11"
                            },
                            "nativeSrc": "6994:64:11",
                            "nodeType": "YulFunctionCall",
                            "src": "6994:64:11"
                          },
                          "variableNames": [
                            {
                              "name": "value0",
                              "nativeSrc": "6984:6:11",
                              "nodeType": "YulIdentifier",
                              "src": "6984:6:11"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                },
                "name": "abi_decode_tuple_t_bytes32_fromMemory",
                "nativeSrc": "6724:351:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "headStart",
                    "nativeSrc": "6771:9:11",
                    "nodeType": "YulTypedName",
                    "src": "6771:9:11",
                    "type": ""
                  },
                  {
                    "name": "dataEnd",
                    "nativeSrc": "6782:7:11",
                    "nodeType": "YulTypedName",
                    "src": "6782:7:11",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "value0",
                    "nativeSrc": "6794:6:11",
                    "nodeType": "YulTypedName",
                    "src": "6794:6:11",
                    "type": ""
                  }
                ],
                "src": "6724:351:11"
              },
              {
                "body": {
                  "nativeSrc": "7144:80:11",
                  "nodeType": "YulBlock",
                  "src": "7144:80:11",
                  "statements": [
                    {
                      "nativeSrc": "7154:22:11",
                      "nodeType": "YulAssignment",
                      "src": "7154:22:11",
                      "value": {
                        "arguments": [
                          {
                            "name": "offset",
                            "nativeSrc": "7169:6:11",
                            "nodeType": "YulIdentifier",
                            "src": "7169:6:11"
                          }
                        ],
                        "functionName": {
                          "name": "mload",
                          "nativeSrc": "7163:5:11",
                          "nodeType": "YulIdentifier",
                          "src": "7163:5:11"
                        },
                        "nativeSrc": "7163:13:11",
                        "nodeType": "YulFunctionCall",
                        "src": "7163:13:11"
                      },
                      "variableNames": [
                        {
                          "name": "value",
                          "nativeSrc": "7154:5:11",
                          "nodeType": "YulIdentifier",
                          "src": "7154:5:11"
                        }
                      ]
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "value",
                            "nativeSrc": "7212:5:11",
                            "nodeType": "YulIdentifier",
                            "src": "7212:5:11"
                          }
                        ],
                        "functionName": {
                          "name": "validator_revert_t_address",
                          "nativeSrc": "7185:26:11",
                          "nodeType": "YulIdentifier",
                          "src": "7185:26:11"
                        },
                        "nativeSrc": "7185:33:11",
                        "nodeType": "YulFunctionCall",
                        "src": "7185:33:11"
                      },
                      "nativeSrc": "7185:33:11",
                      "nodeType": "YulExpressionStatement",
                      "src": "7185:33:11"
                    }
                  ]
                },
                "name": "abi_decode_t_address_fromMemory",
                "nativeSrc": "7081:143:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "offset",
                    "nativeSrc": "7122:6:11",
                    "nodeType": "YulTypedName",
                    "src": "7122:6:11",
                    "type": ""
                  },
                  {
                    "name": "end",
                    "nativeSrc": "7130:3:11",
                    "nodeType": "YulTypedName",
                    "src": "7130:3:11",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "value",
                    "nativeSrc": "7138:5:11",
                    "nodeType": "YulTypedName",
                    "src": "7138:5:11",
                    "type": ""
                  }
                ],
                "src": "7081:143:11"
              },
              {
                "body": {
                  "nativeSrc": "7307:274:11",
                  "nodeType": "YulBlock",
                  "src": "7307:274:11",
                  "statements": [
                    {
                      "body": {
                        "nativeSrc": "7353:83:11",
                        "nodeType": "YulBlock",
                        "src": "7353:83:11",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [],
                              "functionName": {
                                "name": "revert_error_dbdddcbe895c83990c08b3492a0e83918d802a52331272ac6fdb6a7c4aea3b1b",
                                "nativeSrc": "7355:77:11",
                                "nodeType": "YulIdentifier",
                                "src": "7355:77:11"
                              },
                              "nativeSrc": "7355:79:11",
                              "nodeType": "YulFunctionCall",
                              "src": "7355:79:11"
                            },
                            "nativeSrc": "7355:79:11",
                            "nodeType": "YulExpressionStatement",
                            "src": "7355:79:11"
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "dataEnd",
                                "nativeSrc": "7328:7:11",
                                "nodeType": "YulIdentifier",
                                "src": "7328:7:11"
                              },
                              {
                                "name": "headStart",
                                "nativeSrc": "7337:9:11",
                                "nodeType": "YulIdentifier",
                                "src": "7337:9:11"
                              }
                            ],
                            "functionName": {
                              "name": "sub",
                              "nativeSrc": "7324:3:11",
                              "nodeType": "YulIdentifier",
                              "src": "7324:3:11"
                            },
                            "nativeSrc": "7324:23:11",
                            "nodeType": "YulFunctionCall",
                            "src": "7324:23:11"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "7349:2:11",
                            "nodeType": "YulLiteral",
                            "src": "7349:2:11",
                            "type": "",
                            "value": "32"
                          }
                        ],
                        "functionName": {
                          "name": "slt",
                          "nativeSrc": "7320:3:11",
                          "nodeType": "YulIdentifier",
                          "src": "7320:3:11"
                        },
                        "nativeSrc": "7320:32:11",
                        "nodeType": "YulFunctionCall",
                        "src": "7320:32:11"
                      },
                      "nativeSrc": "7317:119:11",
                      "nodeType": "YulIf",
                      "src": "7317:119:11"
                    },
                    {
                      "nativeSrc": "7446:128:11",
                      "nodeType": "YulBlock",
                      "src": "7446:128:11",
                      "statements": [
                        {
                          "nativeSrc": "7461:15:11",
                          "nodeType": "YulVariableDeclaration",
                          "src": "7461:15:11",
                          "value": {
                            "kind": "number",
                            "nativeSrc": "7475:1:11",
                            "nodeType": "YulLiteral",
                            "src": "7475:1:11",
                            "type": "",
                            "value": "0"
                          },
                          "variables": [
                            {
                              "name": "offset",
                              "nativeSrc": "7465:6:11",
                              "nodeType": "YulTypedName",
                              "src": "7465:6:11",
                              "type": ""
                            }
                          ]
                        },
                        {
                          "nativeSrc": "7490:74:11",
                          "nodeType": "YulAssignment",
                          "src": "7490:74:11",
                          "value": {
                            "arguments": [
                              {
                                "arguments": [
                                  {
                                    "name": "headStart",
                                    "nativeSrc": "7536:9:11",
                                    "nodeType": "YulIdentifier",
                                    "src": "7536:9:11"
                                  },
                                  {
                                    "name": "offset",
                                    "nativeSrc": "7547:6:11",
                                    "nodeType": "YulIdentifier",
                                    "src": "7547:6:11"
                                  }
                                ],
                                "functionName": {
                                  "name": "add",
                                  "nativeSrc": "7532:3:11",
                                  "nodeType": "YulIdentifier",
                                  "src": "7532:3:11"
                                },
                                "nativeSrc": "7532:22:11",
                                "nodeType": "YulFunctionCall",
                                "src": "7532:22:11"
                              },
                              {
                                "name": "dataEnd",
                                "nativeSrc": "7556:7:11",
                                "nodeType": "YulIdentifier",
                                "src": "7556:7:11"
                              }
                            ],
                            "functionName": {
                              "name": "abi_decode_t_address_fromMemory",
                              "nativeSrc": "7500:31:11",
                              "nodeType": "YulIdentifier",
                              "src": "7500:31:11"
                            },
                            "nativeSrc": "7500:64:11",
                            "nodeType": "YulFunctionCall",
                            "src": "7500:64:11"
                          },
                          "variableNames": [
                            {
                              "name": "value0",
                              "nativeSrc": "7490:6:11",
                              "nodeType": "YulIdentifier",
                              "src": "7490:6:11"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                },
                "name": "abi_decode_tuple_t_address_fromMemory",
                "nativeSrc": "7230:351:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "headStart",
                    "nativeSrc": "7277:9:11",
                    "nodeType": "YulTypedName",
                    "src": "7277:9:11",
                    "type": ""
                  },
                  {
                    "name": "dataEnd",
                    "nativeSrc": "7288:7:11",
                    "nodeType": "YulTypedName",
                    "src": "7288:7:11",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "value0",
                    "nativeSrc": "7300:6:11",
                    "nodeType": "YulTypedName",
                    "src": "7300:6:11",
                    "type": ""
                  }
                ],
                "src": "7230:351:11"
              },
              {
                "body": {
                  "nativeSrc": "7693:71:11",
                  "nodeType": "YulBlock",
                  "src": "7693:71:11",
                  "statements": [
                    {
                      "expression": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "memPtr",
                                "nativeSrc": "7715:6:11",
                                "nodeType": "YulIdentifier",
                                "src": "7715:6:11"
                              },
                              {
                                "kind": "number",
                                "nativeSrc": "7723:1:11",
                                "nodeType": "YulLiteral",
                                "src": "7723:1:11",
                                "type": "",
                                "value": "0"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nativeSrc": "7711:3:11",
                              "nodeType": "YulIdentifier",
                              "src": "7711:3:11"
                            },
                            "nativeSrc": "7711:14:11",
                            "nodeType": "YulFunctionCall",
                            "src": "7711:14:11"
                          },
                          {
                            "hexValue": "456d7074795570677261646561626c653a206e6f742061646d696e",
                            "kind": "string",
                            "nativeSrc": "7727:29:11",
                            "nodeType": "YulLiteral",
                            "src": "7727:29:11",
                            "type": "",
                            "value": "EmptyUpgradeable: not admin"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nativeSrc": "7704:6:11",
                          "nodeType": "YulIdentifier",
                          "src": "7704:6:11"
                        },
                        "nativeSrc": "7704:53:11",
                        "nodeType": "YulFunctionCall",
                        "src": "7704:53:11"
                      },
                      "nativeSrc": "7704:53:11",
                      "nodeType": "YulExpressionStatement",
                      "src": "7704:53:11"
                    }
                  ]
                },
                "name": "store_literal_in_memory_03f40cee5660bd143d9b924d72d6dd3b24c95d7cbe3d44039ee05c2eddcab91f",
                "nativeSrc": "7587:177:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "memPtr",
                    "nativeSrc": "7685:6:11",
                    "nodeType": "YulTypedName",
                    "src": "7685:6:11",
                    "type": ""
                  }
                ],
                "src": "7587:177:11"
              },
              {
                "body": {
                  "nativeSrc": "7916:220:11",
                  "nodeType": "YulBlock",
                  "src": "7916:220:11",
                  "statements": [
                    {
                      "nativeSrc": "7926:74:11",
                      "nodeType": "YulAssignment",
                      "src": "7926:74:11",
                      "value": {
                        "arguments": [
                          {
                            "name": "pos",
                            "nativeSrc": "7992:3:11",
                            "nodeType": "YulIdentifier",
                            "src": "7992:3:11"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "7997:2:11",
                            "nodeType": "YulLiteral",
                            "src": "7997:2:11",
                            "type": "",
                            "value": "27"
                          }
                        ],
                        "functionName": {
                          "name": "array_storeLengthForEncoding_t_string_memory_ptr_fromStack",
                          "nativeSrc": "7933:58:11",
                          "nodeType": "YulIdentifier",
                          "src": "7933:58:11"
                        },
                        "nativeSrc": "7933:67:11",
                        "nodeType": "YulFunctionCall",
                        "src": "7933:67:11"
                      },
                      "variableNames": [
                        {
                          "name": "pos",
                          "nativeSrc": "7926:3:11",
                          "nodeType": "YulIdentifier",
                          "src": "7926:3:11"
                        }
                      ]
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "pos",
                            "nativeSrc": "8098:3:11",
                            "nodeType": "YulIdentifier",
                            "src": "8098:3:11"
                          }
                        ],
                        "functionName": {
                          "name": "store_literal_in_memory_03f40cee5660bd143d9b924d72d6dd3b24c95d7cbe3d44039ee05c2eddcab91f",
                          "nativeSrc": "8009:88:11",
                          "nodeType": "YulIdentifier",
                          "src": "8009:88:11"
                        },
                        "nativeSrc": "8009:93:11",
                        "nodeType": "YulFunctionCall",
                        "src": "8009:93:11"
                      },
                      "nativeSrc": "8009:93:11",
                      "nodeType": "YulExpressionStatement",
                      "src": "8009:93:11"
                    },
                    {
                      "nativeSrc": "8111:19:11",
                      "nodeType": "YulAssignment",
                      "src": "8111:19:11",
                      "value": {
                        "arguments": [
                          {
                            "name": "pos",
                            "nativeSrc": "8122:3:11",
                            "nodeType": "YulIdentifier",
                            "src": "8122:3:11"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "8127:2:11",
                            "nodeType": "YulLiteral",
                            "src": "8127:2:11",
                            "type": "",
                            "value": "32"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nativeSrc": "8118:3:11",
                          "nodeType": "YulIdentifier",
                          "src": "8118:3:11"
                        },
                        "nativeSrc": "8118:12:11",
                        "nodeType": "YulFunctionCall",
                        "src": "8118:12:11"
                      },
                      "variableNames": [
                        {
                          "name": "end",
                          "nativeSrc": "8111:3:11",
                          "nodeType": "YulIdentifier",
                          "src": "8111:3:11"
                        }
                      ]
                    }
                  ]
                },
                "name": "abi_encode_t_stringliteral_03f40cee5660bd143d9b924d72d6dd3b24c95d7cbe3d44039ee05c2eddcab91f_to_t_string_memory_ptr_fromStack",
                "nativeSrc": "7770:366:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "pos",
                    "nativeSrc": "7904:3:11",
                    "nodeType": "YulTypedName",
                    "src": "7904:3:11",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "end",
                    "nativeSrc": "7912:3:11",
                    "nodeType": "YulTypedName",
                    "src": "7912:3:11",
                    "type": ""
                  }
                ],
                "src": "7770:366:11"
              },
              {
                "body": {
                  "nativeSrc": "8313:248:11",
                  "nodeType": "YulBlock",
                  "src": "8313:248:11",
                  "statements": [
                    {
                      "nativeSrc": "8323:26:11",
                      "nodeType": "YulAssignment",
                      "src": "8323:26:11",
                      "value": {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nativeSrc": "8335:9:11",
                            "nodeType": "YulIdentifier",
                            "src": "8335:9:11"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "8346:2:11",
                            "nodeType": "YulLiteral",
                            "src": "8346:2:11",
                            "type": "",
                            "value": "32"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nativeSrc": "8331:3:11",
                          "nodeType": "YulIdentifier",
                          "src": "8331:3:11"
                        },
                        "nativeSrc": "8331:18:11",
                        "nodeType": "YulFunctionCall",
                        "src": "8331:18:11"
                      },
                      "variableNames": [
                        {
                          "name": "tail",
                          "nativeSrc": "8323:4:11",
                          "nodeType": "YulIdentifier",
                          "src": "8323:4:11"
                        }
                      ]
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "headStart",
                                "nativeSrc": "8370:9:11",
                                "nodeType": "YulIdentifier",
                                "src": "8370:9:11"
                              },
                              {
                                "kind": "number",
                                "nativeSrc": "8381:1:11",
                                "nodeType": "YulLiteral",
                                "src": "8381:1:11",
                                "type": "",
                                "value": "0"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nativeSrc": "8366:3:11",
                              "nodeType": "YulIdentifier",
                              "src": "8366:3:11"
                            },
                            "nativeSrc": "8366:17:11",
                            "nodeType": "YulFunctionCall",
                            "src": "8366:17:11"
                          },
                          {
                            "arguments": [
                              {
                                "name": "tail",
                                "nativeSrc": "8389:4:11",
                                "nodeType": "YulIdentifier",
                                "src": "8389:4:11"
                              },
                              {
                                "name": "headStart",
                                "nativeSrc": "8395:9:11",
                                "nodeType": "YulIdentifier",
                                "src": "8395:9:11"
                              }
                            ],
                            "functionName": {
                              "name": "sub",
                              "nativeSrc": "8385:3:11",
                              "nodeType": "YulIdentifier",
                              "src": "8385:3:11"
                            },
                            "nativeSrc": "8385:20:11",
                            "nodeType": "YulFunctionCall",
                            "src": "8385:20:11"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nativeSrc": "8359:6:11",
                          "nodeType": "YulIdentifier",
                          "src": "8359:6:11"
                        },
                        "nativeSrc": "8359:47:11",
                        "nodeType": "YulFunctionCall",
                        "src": "8359:47:11"
                      },
                      "nativeSrc": "8359:47:11",
                      "nodeType": "YulExpressionStatement",
                      "src": "8359:47:11"
                    },
                    {
                      "nativeSrc": "8415:139:11",
                      "nodeType": "YulAssignment",
                      "src": "8415:139:11",
                      "value": {
                        "arguments": [
                          {
                            "name": "tail",
                            "nativeSrc": "8549:4:11",
                            "nodeType": "YulIdentifier",
                            "src": "8549:4:11"
                          }
                        ],
                        "functionName": {
                          "name": "abi_encode_t_stringliteral_03f40cee5660bd143d9b924d72d6dd3b24c95d7cbe3d44039ee05c2eddcab91f_to_t_string_memory_ptr_fromStack",
                          "nativeSrc": "8423:124:11",
                          "nodeType": "YulIdentifier",
                          "src": "8423:124:11"
                        },
                        "nativeSrc": "8423:131:11",
                        "nodeType": "YulFunctionCall",
                        "src": "8423:131:11"
                      },
                      "variableNames": [
                        {
                          "name": "tail",
                          "nativeSrc": "8415:4:11",
                          "nodeType": "YulIdentifier",
                          "src": "8415:4:11"
                        }
                      ]
                    }
                  ]
                },
                "name": "abi_encode_tuple_t_stringliteral_03f40cee5660bd143d9b924d72d6dd3b24c95d7cbe3d44039ee05c2eddcab91f__to_t_string_memory_ptr__fromStack_reversed",
                "nativeSrc": "8142:419:11",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "headStart",
                    "nativeSrc": "8293:9:11",
                    "nodeType": "YulTypedName",
                    "src": "8293:9:11",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "tail",
                    "nativeSrc": "8308:4:11",
                    "nodeType": "YulTypedName",
                    "src": "8308:4:11",
                    "type": ""
                  }
                ],
                "src": "8142:419:11"
              }
            ]
          },
          "contents": "{\n\n    function allocate_unbounded() -> memPtr {\n        memPtr := mload(64)\n    }\n\n    function revert_error_dbdddcbe895c83990c08b3492a0e83918d802a52331272ac6fdb6a7c4aea3b1b() {\n        revert(0, 0)\n    }\n\n    function revert_error_c1322bf8034eace5e0b5c7295db60986aa89aae5e0ea0873e4689e076861a5db() {\n        revert(0, 0)\n    }\n\n    function cleanup_t_uint160(value) -> cleaned {\n        cleaned := and(value, 0xffffffffffffffffffffffffffffffffffffffff)\n    }\n\n    function cleanup_t_address(value) -> cleaned {\n        cleaned := cleanup_t_uint160(value)\n    }\n\n    function validator_revert_t_address(value) {\n        if iszero(eq(value, cleanup_t_address(value))) { revert(0, 0) }\n    }\n\n    function abi_decode_t_address(offset, end) -> value {\n        value := calldataload(offset)\n        validator_revert_t_address(value)\n    }\n\n    function revert_error_1b9f4a0a5773e33b91aa01db23bf8c55fce1411167c872835e7fa00a4f17d46d() {\n        revert(0, 0)\n    }\n\n    function revert_error_987264b3b1d58a9c7f8255e93e81c77d86d6299019c33110a076957a3e06e2ae() {\n        revert(0, 0)\n    }\n\n    function round_up_to_mul_of_32(value) -> result {\n        result := and(add(value, 31), not(31))\n    }\n\n    function panic_error_0x41() {\n        mstore(0, 35408467139433450592217433187231851964531694900788300625387963629091585785856)\n        mstore(4, 0x41)\n        revert(0, 0x24)\n    }\n\n    function finalize_allocation(memPtr, size) {\n        let newFreePtr := add(memPtr, round_up_to_mul_of_32(size))\n        // protect against overflow\n        if or(gt(newFreePtr, 0xffffffffffffffff), lt(newFreePtr, memPtr)) { panic_error_0x41() }\n        mstore(64, newFreePtr)\n    }\n\n    function allocate_memory(size) -> memPtr {\n        memPtr := allocate_unbounded()\n        finalize_allocation(memPtr, size)\n    }\n\n    function array_allocation_size_t_bytes_memory_ptr(length) -> size {\n        // Make sure we can allocate memory without overflow\n        if gt(length, 0xffffffffffffffff) { panic_error_0x41() }\n\n        size := round_up_to_mul_of_32(length)\n\n        // add length slot\n        size := add(size, 0x20)\n\n    }\n\n    function copy_calldata_to_memory_with_cleanup(src, dst, length) {\n\n        calldatacopy(dst, src, length)\n        mstore(add(dst, length), 0)\n\n    }\n\n    function abi_decode_available_length_t_bytes_memory_ptr(src, length, end) -> array {\n        array := allocate_memory(array_allocation_size_t_bytes_memory_ptr(length))\n        mstore(array, length)\n        let dst := add(array, 0x20)\n        if gt(add(src, length), end) { revert_error_987264b3b1d58a9c7f8255e93e81c77d86d6299019c33110a076957a3e06e2ae() }\n        copy_calldata_to_memory_with_cleanup(src, dst, length)\n    }\n\n    // bytes\n    function abi_decode_t_bytes_memory_ptr(offset, end) -> array {\n        if iszero(slt(add(offset, 0x1f), end)) { revert_error_1b9f4a0a5773e33b91aa01db23bf8c55fce1411167c872835e7fa00a4f17d46d() }\n        let length := calldataload(offset)\n        array := abi_decode_available_length_t_bytes_memory_ptr(add(offset, 0x20), length, end)\n    }\n\n    function abi_decode_tuple_t_addresst_bytes_memory_ptr(headStart, dataEnd) -> value0, value1 {\n        if slt(sub(dataEnd, headStart), 64) { revert_error_dbdddcbe895c83990c08b3492a0e83918d802a52331272ac6fdb6a7c4aea3b1b() }\n\n        {\n\n            let offset := 0\n\n            value0 := abi_decode_t_address(add(headStart, offset), dataEnd)\n        }\n\n        {\n\n            let offset := calldataload(add(headStart, 32))\n            if gt(offset, 0xffffffffffffffff) { revert_error_c1322bf8034eace5e0b5c7295db60986aa89aae5e0ea0873e4689e076861a5db() }\n\n            value1 := abi_decode_t_bytes_memory_ptr(add(headStart, offset), dataEnd)\n        }\n\n    }\n\n    function cleanup_t_bytes32(value) -> cleaned {\n        cleaned := value\n    }\n\n    function abi_encode_t_bytes32_to_t_bytes32_fromStack(value, pos) {\n        mstore(pos, cleanup_t_bytes32(value))\n    }\n\n    function abi_encode_tuple_t_bytes32__to_t_bytes32__fromStack_reversed(headStart , value0) -> tail {\n        tail := add(headStart, 32)\n\n        abi_encode_t_bytes32_to_t_bytes32_fromStack(value0,  add(headStart, 0))\n\n    }\n\n    function abi_encode_t_address_to_t_address_fromStack(value, pos) {\n        mstore(pos, cleanup_t_address(value))\n    }\n\n    function abi_encode_tuple_t_address__to_t_address__fromStack_reversed(headStart , value0) -> tail {\n        tail := add(headStart, 32)\n\n        abi_encode_t_address_to_t_address_fromStack(value0,  add(headStart, 0))\n\n    }\n\n    function array_length_t_string_memory_ptr(value) -> length {\n\n        length := mload(value)\n\n    }\n\n    function array_storeLengthForEncoding_t_string_memory_ptr_fromStack(pos, length) -> updated_pos {\n        mstore(pos, length)\n        updated_pos := add(pos, 0x20)\n    }\n\n    function copy_memory_to_memory_with_cleanup(src, dst, length) {\n\n        mcopy(dst, src, length)\n        mstore(add(dst, length), 0)\n\n    }\n\n    function abi_encode_t_string_memory_ptr_to_t_string_memory_ptr_fromStack(value, pos) -> end {\n        let length := array_length_t_string_memory_ptr(value)\n        pos := array_storeLengthForEncoding_t_string_memory_ptr_fromStack(pos, length)\n        copy_memory_to_memory_with_cleanup(add(value, 0x20), pos, length)\n        end := add(pos, round_up_to_mul_of_32(length))\n    }\n\n    function abi_encode_tuple_t_string_memory_ptr__to_t_string_memory_ptr__fromStack_reversed(headStart , value0) -> tail {\n        tail := add(headStart, 32)\n\n        mstore(add(headStart, 0), sub(tail, headStart))\n        tail := abi_encode_t_string_memory_ptr_to_t_string_memory_ptr_fromStack(value0,  tail)\n\n    }\n\n    function cleanup_t_rational_1_by_1(value) -> cleaned {\n        cleaned := value\n    }\n\n    function cleanup_t_uint64(value) -> cleaned {\n        cleaned := and(value, 0xffffffffffffffff)\n    }\n\n    function identity(value) -> ret {\n        ret := value\n    }\n\n    function convert_t_rational_1_by_1_to_t_uint64(value) -> converted {\n        converted := cleanup_t_uint64(identity(cleanup_t_rational_1_by_1(value)))\n    }\n\n    function abi_encode_t_rational_1_by_1_to_t_uint64_fromStack(value, pos) {\n        mstore(pos, convert_t_rational_1_by_1_to_t_uint64(value))\n    }\n\n    function abi_encode_tuple_t_rational_1_by_1__to_t_uint64__fromStack_reversed(headStart , value0) -> tail {\n        tail := add(headStart, 32)\n\n        abi_encode_t_rational_1_by_1_to_t_uint64_fromStack(value0,  add(headStart, 0))\n\n    }\n\n    function validator_revert_t_bytes32(value) {\n        if iszero(eq(value, cleanup_t_bytes32(value))) { revert(0, 0) }\n    }\n\n    function abi_decode_t_bytes32_fromMemory(offset, end) -> value {\n        value := mload(offset)\n        validator_revert_t_bytes32(value)\n    }\n\n    function abi_decode_tuple_t_bytes32_fromMemory(headStart, dataEnd) -> value0 {\n        if slt(sub(dataEnd, headStart), 32) { revert_error_dbdddcbe895c83990c08b3492a0e83918d802a52331272ac6fdb6a7c4aea3b1b() }\n\n        {\n\n            let offset := 0\n\n            value0 := abi_decode_t_bytes32_fromMemory(add(headStart, offset), dataEnd)\n        }\n\n    }\n\n    function abi_decode_t_address_fromMemory(offset, end) -> value {\n        value := mload(offset)\n        validator_revert_t_address(value)\n    }\n\n    function abi_decode_tuple_t_address_fromMemory(headStart, dataEnd) -> value0 {\n        if slt(sub(dataEnd, headStart), 32) { revert_error_dbdddcbe895c83990c08b3492a0e83918d802a52331272ac6fdb6a7c4aea3b1b() }\n\n        {\n\n            let offset := 0\n\n            value0 := abi_decode_t_address_fromMemory(add(headStart, offset), dataEnd)\n        }\n\n    }\n\n    function store_literal_in_memory_03f40cee5660bd143d9b924d72d6dd3b24c95d7cbe3d44039ee05c2eddcab91f(memPtr) {\n\n        mstore(add(memPtr, 0), \"EmptyUpgradeable: not admin\")\n\n    }\n\n    function abi_encode_t_stringliteral_03f40cee5660bd143d9b924d72d6dd3b24c95d7cbe3d44039ee05c2eddcab91f_to_t_string_memory_ptr_fromStack(pos) -> end {\n        pos := array_storeLengthForEncoding_t_string_memory_ptr_fromStack(pos, 27)\n        store_literal_in_memory_03f40cee5660bd143d9b924d72d6dd3b24c95d7cbe3d44039ee05c2eddcab91f(pos)\n        end := add(pos, 32)\n    }\n\n    function abi_encode_tuple_t_stringliteral_03f40cee5660bd143d9b924d72d6dd3b24c95d7cbe3d44039ee05c2eddcab91f__to_t_string_memory_ptr__fromStack_reversed(headStart ) -> tail {\n        tail := add(headStart, 32)\n\n        mstore(add(headStart, 0), sub(tail, headStart))\n        tail := abi_encode_t_stringliteral_03f40cee5660bd143d9b924d72d6dd3b24c95d7cbe3d44039ee05c2eddcab91f_to_t_string_memory_ptr_fromStack( tail)\n\n    }\n\n}\n",
          "id": 11,
          "language": "Yul",
          "name": "#utility.yul"
        }
      ],
      "immutableReferences": {
        "618": [
          {
            "length": 32,
            "start": 858
          },
          {
            "length": 32,
            "start": 943
          },
          {
            "length": 32,
            "start": 1385
          }
        ]
      },
      "linkReferences": {},
      "object": "608060405260043610610049575f3560e01c80634f1ef2861461004d57806352d1902d146100695780636e9960c3146100935780638129fc1c146100bd578063ad3cb1cc146100d3575b5f5ffd5b61006760048036038101906100629190610bf8565b6100fd565b005b348015610074575f5ffd5b5061007d61011c565b60405161008a9190610c6a565b60405180910390f35b34801561009e575f5ffd5b506100a761014d565b6040516100b49190610c92565b60405180910390f35b3480156100c8575f5ffd5b506100d16101a0565b005b3480156100de575f5ffd5b506100e761031f565b6040516100f49190610d0b565b60405180910390f35b610105610358565b61010e8261043e565b6101188282610449565b5050565b5f610125610567565b7f360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc5f1b905090565b5f6101797f509783e1a58a9e90733726afb25902abc2d9ea28bcce5532c5734dc1dbfbf7005f1b6105ee565b5f015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff16905090565b5f6101a96105f7565b90505f815f0160089054906101000a900460ff161590505f825f015f9054906101000a900467ffffffffffffffff1690505f5f8267ffffffffffffffff161480156101f15750825b90505f60018367ffffffffffffffff1614801561022457505f3073ffffffffffffffffffffffffffffffffffffffff163b145b905081158015610232575080155b15610269576040517ff92ee8a900000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b6001855f015f6101000a81548167ffffffffffffffff021916908367ffffffffffffffff16021790555083156102b6576001855f0160086101000a81548160ff0219169083151502179055505b6102be61060a565b8315610318575f855f0160086101000a81548160ff0219169083151502179055507fc7f505b2f371ae2175ee4913f4499e1f2633a7b5936321eed1cdaeb6115181d2600160405161030f9190610d80565b60405180910390a15b5050505050565b6040518060400160405280600581526020017f352e302e3000000000000000000000000000000000000000000000000000000081525081565b7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff163073ffffffffffffffffffffffffffffffffffffffff16148061040557507f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff166103ec61072a565b73ffffffffffffffffffffffffffffffffffffffff1614155b1561043c576040517fe07c8dba00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b565b61044661060a565b50565b8173ffffffffffffffffffffffffffffffffffffffff166352d1902d6040518163ffffffff1660e01b8152600401602060405180830381865afa9250505080156104b157506040513d601f19601f820116820180604052508101906104ae9190610dc3565b60015b6104f257816040517f4c9c8ce30000000000000000000000000000000000000000000000000000000081526004016104e99190610c92565b60405180910390fd5b7f360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc5f1b811461055857806040517faa1d49a400000000000000000000000000000000000000000000000000000000815260040161054f9190610c6a565b60405180910390fd5b610562838361077d565b505050565b7f000000000000000000000000000000000000000000000000000000000000000073ffffffffffffffffffffffffffffffffffffffff163073ffffffffffffffffffffffffffffffffffffffff16146105ec576040517fe07c8dba00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b565b5f819050919050565b5f5f6106016107ef565b90508091505090565b3373ffffffffffffffffffffffffffffffffffffffff1661062961014d565b73ffffffffffffffffffffffffffffffffffffffff1614806106e957503373ffffffffffffffffffffffffffffffffffffffff1661066561072a565b73ffffffffffffffffffffffffffffffffffffffff16636e9960c36040518163ffffffff1660e01b8152600401602060405180830381865afa1580156106ad573d5f5f3e3d5ffd5b505050506040513d601f19601f820116820180604052508101906106d19190610e02565b73ffffffffffffffffffffffffffffffffffffffff16145b610728576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161071f90610e77565b60405180910390fd5b565b5f6107567f360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc5f1b6105ee565b5f015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff16905090565b61078682610818565b8173ffffffffffffffffffffffffffffffffffffffff167fbc7cd75a20ee27fd9adebab32041f755214dbc6bffa90cc0225b39da2e5c2d3b60405160405180910390a25f815111156107e2576107dc82826108e1565b506107eb565b6107ea6109d2565b5b5050565b5f7ff0c57e16840df040f15088dc2f81fe391c3923bec73e23a9662efc9c229c6a005f1b905090565b5f8173ffffffffffffffffffffffffffffffffffffffff163b0361087357806040517f4c9c8ce300000000000000000000000000000000000000000000000000000000815260040161086a9190610c92565b60405180910390fd5b8061089f7f360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc5f1b6105ee565b5f015f6101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff16021790555050565b60605f6108ee8484610a0e565b905080801561092457505f610901610a22565b118061092357505f8473ffffffffffffffffffffffffffffffffffffffff163b115b5b1561093957610931610a29565b9150506109cc565b801561097c57836040517f9996b3150000000000000000000000000000000000000000000000000000000081526004016109739190610c92565b60405180910390fd5b5f610985610a22565b111561099857610993610a46565b6109ca565b6040517fd6bda27500000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b505b92915050565b5f341115610a0c576040517fb398979f00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b565b5f5f5f835160208501865af4905092915050565b5f3d905090565b606060405190503d81523d5f602083013e3d602001810160405290565b6040513d5f823e3d81fd5b5f604051905090565b5f5ffd5b5f5ffd5b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f610a8b82610a62565b9050919050565b610a9b81610a81565b8114610aa5575f5ffd5b50565b5f81359050610ab681610a92565b92915050565b5f5ffd5b5f5ffd5b5f601f19601f8301169050919050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52604160045260245ffd5b610b0a82610ac4565b810181811067ffffffffffffffff82111715610b2957610b28610ad4565b5b80604052505050565b5f610b3b610a51565b9050610b478282610b01565b919050565b5f67ffffffffffffffff821115610b6657610b65610ad4565b5b610b6f82610ac4565b9050602081019050919050565b828183375f83830152505050565b5f610b9c610b9784610b4c565b610b32565b905082815260208101848484011115610bb857610bb7610ac0565b5b610bc3848285610b7c565b509392505050565b5f82601f830112610bdf57610bde610abc565b5b8135610bef848260208601610b8a565b91505092915050565b5f5f60408385031215610c0e57610c0d610a5a565b5b5f610c1b85828601610aa8565b925050602083013567ffffffffffffffff811115610c3c57610c3b610a5e565b5b610c4885828601610bcb565b9150509250929050565b5f819050919050565b610c6481610c52565b82525050565b5f602082019050610c7d5f830184610c5b565b92915050565b610c8c81610a81565b82525050565b5f602082019050610ca55f830184610c83565b92915050565b5f81519050919050565b5f82825260208201905092915050565b8281835e5f83830152505050565b5f610cdd82610cab565b610ce78185610cb5565b9350610cf7818560208601610cc5565b610d0081610ac4565b840191505092915050565b5f6020820190508181035f830152610d238184610cd3565b905092915050565b5f819050919050565b5f67ffffffffffffffff82169050919050565b5f819050919050565b5f610d6a610d65610d6084610d2b565b610d47565b610d34565b9050919050565b610d7a81610d50565b82525050565b5f602082019050610d935f830184610d71565b92915050565b610da281610c52565b8114610dac575f5ffd5b50565b5f81519050610dbd81610d99565b92915050565b5f60208284031215610dd857610dd7610a5a565b5b5f610de584828501610daf565b91505092915050565b5f81519050610dfc81610a92565b92915050565b5f60208284031215610e1757610e16610a5a565b5b5f610e2484828501610dee565b91505092915050565b7f456d7074795570677261646561626c653a206e6f742061646d696e00000000005f82015250565b5f610e61601b83610cb5565b9150610e6c82610e2d565b602082019050919050565b5f6020820190508181035f830152610e8e81610e55565b905091905056fea26469706673582212206c53dccc91f2debd7f635768de933507d71f5a44523549feeb269bc60569487664736f6c634300081e0033",
      "opcodes": "PUSH1 0x80 PUSH1 0x40 MSTORE PUSH1 0x4 CALLDATASIZE LT PUSH2 0x49 JUMPI PUSH0 CALLDATALOAD PUSH1 0xE0 SHR DUP1 PUSH4 0x4F1EF286 EQ PUSH2 0x4D JUMPI DUP1 PUSH4 0x52D1902D EQ PUSH2 0x69 JUMPI DUP1 PUSH4 0x6E9960C3 EQ PUSH2 0x93 JUMPI DUP1 PUSH4 0x8129FC1C EQ PUSH2 0xBD JUMPI DUP1 PUSH4 0xAD3CB1CC EQ PUSH2 0xD3 JUMPI JUMPDEST PUSH0 PUSH0 REVERT JUMPDEST PUSH2 0x67 PUSH1 0x4 DUP1 CALLDATASIZE SUB DUP2 ADD SWAP1 PUSH2 0x62 SWAP2 SWAP1 PUSH2 0xBF8 JUMP JUMPDEST PUSH2 0xFD JUMP JUMPDEST STOP JUMPDEST CALLVALUE DUP1 ISZERO PUSH2 0x74 JUMPI PUSH0 PUSH0 REVERT JUMPDEST POP PUSH2 0x7D PUSH2 0x11C JUMP JUMPDEST PUSH1 0x40 MLOAD PUSH2 0x8A SWAP2 SWAP1 PUSH2 0xC6A JUMP JUMPDEST PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 RETURN JUMPDEST CALLVALUE DUP1 ISZERO PUSH2 0x9E JUMPI PUSH0 PUSH0 REVERT JUMPDEST POP PUSH2 0xA7 PUSH2 0x14D JUMP JUMPDEST PUSH1 0x40 MLOAD PUSH2 0xB4 SWAP2 SWAP1 PUSH2 0xC92 JUMP JUMPDEST PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 RETURN JUMPDEST CALLVALUE DUP1 ISZERO PUSH2 0xC8 JUMPI PUSH0 PUSH0 REVERT JUMPDEST POP PUSH2 0xD1 PUSH2 0x1A0 JUMP JUMPDEST STOP JUMPDEST CALLVALUE DUP1 ISZERO PUSH2 0xDE JUMPI PUSH0 PUSH0 REVERT JUMPDEST POP PUSH2 0xE7 PUSH2 0x31F JUMP JUMPDEST PUSH1 0x40 MLOAD PUSH2 0xF4 SWAP2 SWAP1 PUSH2 0xD0B JUMP JUMPDEST PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 RETURN JUMPDEST PUSH2 0x105 PUSH2 0x358 JUMP JUMPDEST PUSH2 0x10E DUP3 PUSH2 0x43E JUMP JUMPDEST PUSH2 0x118 DUP3 DUP3 PUSH2 0x449 JUMP JUMPDEST POP POP JUMP JUMPDEST PUSH0 PUSH2 0x125 PUSH2 0x567 JUMP JUMPDEST PUSH32 0x360894A13BA1A3210667C828492DB98DCA3E2076CC3735A920A3CA505D382BBC PUSH0 SHL SWAP1 POP SWAP1 JUMP JUMPDEST PUSH0 PUSH2 0x179 PUSH32 0x509783E1A58A9E90733726AFB25902ABC2D9EA28BCCE5532C5734DC1DBFBF700 PUSH0 SHL PUSH2 0x5EE JUMP JUMPDEST PUSH0 ADD PUSH0 SWAP1 SLOAD SWAP1 PUSH2 0x100 EXP SWAP1 DIV PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND SWAP1 POP SWAP1 JUMP JUMPDEST PUSH0 PUSH2 0x1A9 PUSH2 0x5F7 JUMP JUMPDEST SWAP1 POP PUSH0 DUP2 PUSH0 ADD PUSH1 0x8 SWAP1 SLOAD SWAP1 PUSH2 0x100 EXP SWAP1 DIV PUSH1 0xFF AND ISZERO SWAP1 POP PUSH0 DUP3 PUSH0 ADD PUSH0 SWAP1 SLOAD SWAP1 PUSH2 0x100 EXP SWAP1 DIV PUSH8 0xFFFFFFFFFFFFFFFF AND SWAP1 POP PUSH0 PUSH0 DUP3 PUSH8 0xFFFFFFFFFFFFFFFF AND EQ DUP1 ISZERO PUSH2 0x1F1 JUMPI POP DUP3 JUMPDEST SWAP1 POP PUSH0 PUSH1 0x1 DUP4 PUSH8 0xFFFFFFFFFFFFFFFF AND EQ DUP1 ISZERO PUSH2 0x224 JUMPI POP PUSH0 ADDRESS PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND EXTCODESIZE EQ JUMPDEST SWAP1 POP DUP2 ISZERO DUP1 ISZERO PUSH2 0x232 JUMPI POP DUP1 ISZERO JUMPDEST ISZERO PUSH2 0x269 JUMPI PUSH1 0x40 MLOAD PUSH32 0xF92EE8A900000000000000000000000000000000000000000000000000000000 DUP2 MSTORE PUSH1 0x4 ADD PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 REVERT JUMPDEST PUSH1 0x1 DUP6 PUSH0 ADD PUSH0 PUSH2 0x100 EXP DUP2 SLOAD DUP2 PUSH8 0xFFFFFFFFFFFFFFFF MUL NOT AND SWAP1 DUP4 PUSH8 0xFFFFFFFFFFFFFFFF AND MUL OR SWAP1 SSTORE POP DUP4 ISZERO PUSH2 0x2B6 JUMPI PUSH1 0x1 DUP6 PUSH0 ADD PUSH1 0x8 PUSH2 0x100 EXP DUP2 SLOAD DUP2 PUSH1 0xFF MUL NOT AND SWAP1 DUP4 ISZERO ISZERO MUL OR SWAP1 SSTORE POP JUMPDEST PUSH2 0x2BE PUSH2 0x60A JUMP JUMPDEST DUP4 ISZERO PUSH2 0x318 JUMPI PUSH0 DUP6 PUSH0 ADD PUSH1 0x8 PUSH2 0x100 EXP DUP2 SLOAD DUP2 PUSH1 0xFF MUL NOT AND SWAP1 DUP4 ISZERO ISZERO MUL OR SWAP1 SSTORE POP PUSH32 0xC7F505B2F371AE2175EE4913F4499E1F2633A7B5936321EED1CDAEB6115181D2 PUSH1 0x1 PUSH1 0x40 MLOAD PUSH2 0x30F SWAP2 SWAP1 PUSH2 0xD80 JUMP JUMPDEST PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 LOG1 JUMPDEST POP POP POP POP POP JUMP JUMPDEST PUSH1 0x40 MLOAD DUP1 PUSH1 0x40 ADD PUSH1 0x40 MSTORE DUP1 PUSH1 0x5 DUP2 MSTORE PUSH1 0x20 ADD PUSH32 0x352E302E30000000000000000000000000000000000000000000000000000000 DUP2 MSTORE POP DUP2 JUMP JUMPDEST PUSH32 0x0 PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND ADDRESS PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND EQ DUP1 PUSH2 0x405 JUMPI POP PUSH32 0x0 PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND PUSH2 0x3EC PUSH2 0x72A JUMP JUMPDEST PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND EQ ISZERO JUMPDEST ISZERO PUSH2 0x43C JUMPI PUSH1 0x40 MLOAD PUSH32 0xE07C8DBA00000000000000000000000000000000000000000000000000000000 DUP2 MSTORE PUSH1 0x4 ADD PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 REVERT JUMPDEST JUMP JUMPDEST PUSH2 0x446 PUSH2 0x60A JUMP JUMPDEST POP JUMP JUMPDEST DUP2 PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND PUSH4 0x52D1902D PUSH1 0x40 MLOAD DUP2 PUSH4 0xFFFFFFFF AND PUSH1 0xE0 SHL DUP2 MSTORE PUSH1 0x4 ADD PUSH1 0x20 PUSH1 0x40 MLOAD DUP1 DUP4 SUB DUP2 DUP7 GAS STATICCALL SWAP3 POP POP POP DUP1 ISZERO PUSH2 0x4B1 JUMPI POP PUSH1 0x40 MLOAD RETURNDATASIZE PUSH1 0x1F NOT PUSH1 0x1F DUP3 ADD AND DUP3 ADD DUP1 PUSH1 0x40 MSTORE POP DUP2 ADD SWAP1 PUSH2 0x4AE SWAP2 SWAP1 PUSH2 0xDC3 JUMP JUMPDEST PUSH1 0x1 JUMPDEST PUSH2 0x4F2 JUMPI DUP2 PUSH1 0x40 MLOAD PUSH32 0x4C9C8CE300000000000000000000000000000000000000000000000000000000 DUP2 MSTORE PUSH1 0x4 ADD PUSH2 0x4E9 SWAP2 SWAP1 PUSH2 0xC92 JUMP JUMPDEST PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 REVERT JUMPDEST PUSH32 0x360894A13BA1A3210667C828492DB98DCA3E2076CC3735A920A3CA505D382BBC PUSH0 SHL DUP2 EQ PUSH2 0x558 JUMPI DUP1 PUSH1 0x40 MLOAD PUSH32 0xAA1D49A400000000000000000000000000000000000000000000000000000000 DUP2 MSTORE PUSH1 0x4 ADD PUSH2 0x54F SWAP2 SWAP1 PUSH2 0xC6A JUMP JUMPDEST PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 REVERT JUMPDEST PUSH2 0x562 DUP4 DUP4 PUSH2 0x77D JUMP JUMPDEST POP POP POP JUMP JUMPDEST PUSH32 0x0 PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND ADDRESS PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND EQ PUSH2 0x5EC JUMPI PUSH1 0x40 MLOAD PUSH32 0xE07C8DBA00000000000000000000000000000000000000000000000000000000 DUP2 MSTORE PUSH1 0x4 ADD PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 REVERT JUMPDEST JUMP JUMPDEST PUSH0 DUP2 SWAP1 POP SWAP2 SWAP1 POP JUMP JUMPDEST PUSH0 PUSH0 PUSH2 0x601 PUSH2 0x7EF JUMP JUMPDEST SWAP1 POP DUP1 SWAP2 POP POP SWAP1 JUMP JUMPDEST CALLER PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND PUSH2 0x629 PUSH2 0x14D JUMP JUMPDEST PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND EQ DUP1 PUSH2 0x6E9 JUMPI POP CALLER PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND PUSH2 0x665 PUSH2 0x72A JUMP JUMPDEST PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND PUSH4 0x6E9960C3 PUSH1 0x40 MLOAD DUP2 PUSH4 0xFFFFFFFF AND PUSH1 0xE0 SHL DUP2 MSTORE PUSH1 0x4 ADD PUSH1 0x20 PUSH1 0x40 MLOAD DUP1 DUP4 SUB DUP2 DUP7 GAS STATICCALL ISZERO DUP1 ISZERO PUSH2 0x6AD JUMPI RETURNDATASIZE PUSH0 PUSH0 RETURNDATACOPY RETURNDATASIZE PUSH0 REVERT JUMPDEST POP POP POP POP PUSH1 0x40 MLOAD RETURNDATASIZE PUSH1 0x1F NOT PUSH1 0x1F DUP3 ADD AND DUP3 ADD DUP1 PUSH1 0x40 MSTORE POP DUP2 ADD SWAP1 PUSH2 0x6D1 SWAP2 SWAP1 PUSH2 0xE02 JUMP JUMPDEST PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND EQ JUMPDEST PUSH2 0x728 JUMPI PUSH1 0x40 MLOAD PUSH32 0x8C379A000000000000000000000000000000000000000000000000000000000 DUP2 MSTORE PUSH1 0x4 ADD PUSH2 0x71F SWAP1 PUSH2 0xE77 JUMP JUMPDEST PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 REVERT JUMPDEST JUMP JUMPDEST PUSH0 PUSH2 0x756 PUSH32 0x360894A13BA1A3210667C828492DB98DCA3E2076CC3735A920A3CA505D382BBC PUSH0 SHL PUSH2 0x5EE JUMP JUMPDEST PUSH0 ADD PUSH0 SWAP1 SLOAD SWAP1 PUSH2 0x100 EXP SWAP1 DIV PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND SWAP1 POP SWAP1 JUMP JUMPDEST PUSH2 0x786 DUP3 PUSH2 0x818 JUMP JUMPDEST DUP2 PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND PUSH32 0xBC7CD75A20EE27FD9ADEBAB32041F755214DBC6BFFA90CC0225B39DA2E5C2D3B PUSH1 0x40 MLOAD PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 LOG2 PUSH0 DUP2 MLOAD GT ISZERO PUSH2 0x7E2 JUMPI PUSH2 0x7DC DUP3 DUP3 PUSH2 0x8E1 JUMP JUMPDEST POP PUSH2 0x7EB JUMP JUMPDEST PUSH2 0x7EA PUSH2 0x9D2 JUMP JUMPDEST JUMPDEST POP POP JUMP JUMPDEST PUSH0 PUSH32 0xF0C57E16840DF040F15088DC2F81FE391C3923BEC73E23A9662EFC9C229C6A00 PUSH0 SHL SWAP1 POP SWAP1 JUMP JUMPDEST PUSH0 DUP2 PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND EXTCODESIZE SUB PUSH2 0x873 JUMPI DUP1 PUSH1 0x40 MLOAD PUSH32 0x4C9C8CE300000000000000000000000000000000000000000000000000000000 DUP2 MSTORE PUSH1 0x4 ADD PUSH2 0x86A SWAP2 SWAP1 PUSH2 0xC92 JUMP JUMPDEST PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 REVERT JUMPDEST DUP1 PUSH2 0x89F PUSH32 0x360894A13BA1A3210667C828492DB98DCA3E2076CC3735A920A3CA505D382BBC PUSH0 SHL PUSH2 0x5EE JUMP JUMPDEST PUSH0 ADD PUSH0 PUSH2 0x100 EXP DUP2 SLOAD DUP2 PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF MUL NOT AND SWAP1 DUP4 PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND MUL OR SWAP1 SSTORE POP POP JUMP JUMPDEST PUSH1 0x60 PUSH0 PUSH2 0x8EE DUP5 DUP5 PUSH2 0xA0E JUMP JUMPDEST SWAP1 POP DUP1 DUP1 ISZERO PUSH2 0x924 JUMPI POP PUSH0 PUSH2 0x901 PUSH2 0xA22 JUMP JUMPDEST GT DUP1 PUSH2 0x923 JUMPI POP PUSH0 DUP5 PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND EXTCODESIZE GT JUMPDEST JUMPDEST ISZERO PUSH2 0x939 JUMPI PUSH2 0x931 PUSH2 0xA29 JUMP JUMPDEST SWAP2 POP POP PUSH2 0x9CC JUMP JUMPDEST DUP1 ISZERO PUSH2 0x97C JUMPI DUP4 PUSH1 0x40 MLOAD PUSH32 0x9996B31500000000000000000000000000000000000000000000000000000000 DUP2 MSTORE PUSH1 0x4 ADD PUSH2 0x973 SWAP2 SWAP1 PUSH2 0xC92 JUMP JUMPDEST PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 REVERT JUMPDEST PUSH0 PUSH2 0x985 PUSH2 0xA22 JUMP JUMPDEST GT ISZERO PUSH2 0x998 JUMPI PUSH2 0x993 PUSH2 0xA46 JUMP JUMPDEST PUSH2 0x9CA JUMP JUMPDEST PUSH1 0x40 MLOAD PUSH32 0xD6BDA27500000000000000000000000000000000000000000000000000000000 DUP2 MSTORE PUSH1 0x4 ADD PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 REVERT JUMPDEST POP JUMPDEST SWAP3 SWAP2 POP POP JUMP JUMPDEST PUSH0 CALLVALUE GT ISZERO PUSH2 0xA0C JUMPI PUSH1 0x40 MLOAD PUSH32 0xB398979F00000000000000000000000000000000000000000000000000000000 DUP2 MSTORE PUSH1 0x4 ADD PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 REVERT JUMPDEST JUMP JUMPDEST PUSH0 PUSH0 PUSH0 DUP4 MLOAD PUSH1 0x20 DUP6 ADD DUP7 GAS DELEGATECALL SWAP1 POP SWAP3 SWAP2 POP POP JUMP JUMPDEST PUSH0 RETURNDATASIZE SWAP1 POP SWAP1 JUMP JUMPDEST PUSH1 0x60 PUSH1 0x40 MLOAD SWAP1 POP RETURNDATASIZE DUP2 MSTORE RETURNDATASIZE PUSH0 PUSH1 0x20 DUP4 ADD RETURNDATACOPY RETURNDATASIZE PUSH1 0x20 ADD DUP2 ADD PUSH1 0x40 MSTORE SWAP1 JUMP JUMPDEST PUSH1 0x40 MLOAD RETURNDATASIZE PUSH0 DUP3 RETURNDATACOPY RETURNDATASIZE DUP2 REVERT JUMPDEST PUSH0 PUSH1 0x40 MLOAD SWAP1 POP SWAP1 JUMP JUMPDEST PUSH0 PUSH0 REVERT JUMPDEST PUSH0 PUSH0 REVERT JUMPDEST PUSH0 PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF DUP3 AND SWAP1 POP SWAP2 SWAP1 POP JUMP JUMPDEST PUSH0 PUSH2 0xA8B DUP3 PUSH2 0xA62 JUMP JUMPDEST SWAP1 POP SWAP2 SWAP1 POP JUMP JUMPDEST PUSH2 0xA9B DUP2 PUSH2 0xA81 JUMP JUMPDEST DUP2 EQ PUSH2 0xAA5 JUMPI PUSH0 PUSH0 REVERT JUMPDEST POP JUMP JUMPDEST PUSH0 DUP2 CALLDATALOAD SWAP1 POP PUSH2 0xAB6 DUP2 PUSH2 0xA92 JUMP JUMPDEST SWAP3 SWAP2 POP POP JUMP JUMPDEST PUSH0 PUSH0 REVERT JUMPDEST PUSH0 PUSH0 REVERT JUMPDEST PUSH0 PUSH1 0x1F NOT PUSH1 0x1F DUP4 ADD AND SWAP1 POP SWAP2 SWAP1 POP JUMP JUMPDEST PUSH32 0x4E487B7100000000000000000000000000000000000000000000000000000000 PUSH0 MSTORE PUSH1 0x41 PUSH1 0x4 MSTORE PUSH1 0x24 PUSH0 REVERT JUMPDEST PUSH2 0xB0A DUP3 PUSH2 0xAC4 JUMP JUMPDEST DUP2 ADD DUP2 DUP2 LT PUSH8 0xFFFFFFFFFFFFFFFF DUP3 GT OR ISZERO PUSH2 0xB29 JUMPI PUSH2 0xB28 PUSH2 0xAD4 JUMP JUMPDEST JUMPDEST DUP1 PUSH1 0x40 MSTORE POP POP POP JUMP JUMPDEST PUSH0 PUSH2 0xB3B PUSH2 0xA51 JUMP JUMPDEST SWAP1 POP PUSH2 0xB47 DUP3 DUP3 PUSH2 0xB01 JUMP JUMPDEST SWAP2 SWAP1 POP JUMP JUMPDEST PUSH0 PUSH8 0xFFFFFFFFFFFFFFFF DUP3 GT ISZERO PUSH2 0xB66 JUMPI PUSH2 0xB65 PUSH2 0xAD4 JUMP JUMPDEST JUMPDEST PUSH2 0xB6F DUP3 PUSH2 0xAC4 JUMP JUMPDEST SWAP1 POP PUSH1 0x20 DUP2 ADD SWAP1 POP SWAP2 SWAP1 POP JUMP JUMPDEST DUP3 DUP2 DUP4 CALLDATACOPY PUSH0 DUP4 DUP4 ADD MSTORE POP POP POP JUMP JUMPDEST PUSH0 PUSH2 0xB9C PUSH2 0xB97 DUP5 PUSH2 0xB4C JUMP JUMPDEST PUSH2 0xB32 JUMP JUMPDEST SWAP1 POP DUP3 DUP2 MSTORE PUSH1 0x20 DUP2 ADD DUP5 DUP5 DUP5 ADD GT ISZERO PUSH2 0xBB8 JUMPI PUSH2 0xBB7 PUSH2 0xAC0 JUMP JUMPDEST JUMPDEST PUSH2 0xBC3 DUP5 DUP3 DUP6 PUSH2 0xB7C JUMP JUMPDEST POP SWAP4 SWAP3 POP POP POP JUMP JUMPDEST PUSH0 DUP3 PUSH1 0x1F DUP4 ADD SLT PUSH2 0xBDF JUMPI PUSH2 0xBDE PUSH2 0xABC JUMP JUMPDEST JUMPDEST DUP2 CALLDATALOAD PUSH2 0xBEF DUP5 DUP3 PUSH1 0x20 DUP7 ADD PUSH2 0xB8A JUMP JUMPDEST SWAP2 POP POP SWAP3 SWAP2 POP POP JUMP JUMPDEST PUSH0 PUSH0 PUSH1 0x40 DUP4 DUP6 SUB SLT ISZERO PUSH2 0xC0E JUMPI PUSH2 0xC0D PUSH2 0xA5A JUMP JUMPDEST JUMPDEST PUSH0 PUSH2 0xC1B DUP6 DUP3 DUP7 ADD PUSH2 0xAA8 JUMP JUMPDEST SWAP3 POP POP PUSH1 0x20 DUP4 ADD CALLDATALOAD PUSH8 0xFFFFFFFFFFFFFFFF DUP2 GT ISZERO PUSH2 0xC3C JUMPI PUSH2 0xC3B PUSH2 0xA5E JUMP JUMPDEST JUMPDEST PUSH2 0xC48 DUP6 DUP3 DUP7 ADD PUSH2 0xBCB JUMP JUMPDEST SWAP2 POP POP SWAP3 POP SWAP3 SWAP1 POP JUMP JUMPDEST PUSH0 DUP2 SWAP1 POP SWAP2 SWAP1 POP JUMP JUMPDEST PUSH2 0xC64 DUP2 PUSH2 0xC52 JUMP JUMPDEST DUP3 MSTORE POP POP JUMP JUMPDEST PUSH0 PUSH1 0x20 DUP3 ADD SWAP1 POP PUSH2 0xC7D PUSH0 DUP4 ADD DUP5 PUSH2 0xC5B JUMP JUMPDEST SWAP3 SWAP2 POP POP JUMP JUMPDEST PUSH2 0xC8C DUP2 PUSH2 0xA81 JUMP JUMPDEST DUP3 MSTORE POP POP JUMP JUMPDEST PUSH0 PUSH1 0x20 DUP3 ADD SWAP1 POP PUSH2 0xCA5 PUSH0 DUP4 ADD DUP5 PUSH2 0xC83 JUMP JUMPDEST SWAP3 SWAP2 POP POP JUMP JUMPDEST PUSH0 DUP2 MLOAD SWAP1 POP SWAP2 SWAP1 POP JUMP JUMPDEST PUSH0 DUP3 DUP3 MSTORE PUSH1 0x20 DUP3 ADD SWAP1 POP SWAP3 SWAP2 POP POP JUMP JUMPDEST DUP3 DUP2 DUP4 MCOPY PUSH0 DUP4 DUP4 ADD MSTORE POP POP POP JUMP JUMPDEST PUSH0 PUSH2 0xCDD DUP3 PUSH2 0xCAB JUMP JUMPDEST PUSH2 0xCE7 DUP2 DUP6 PUSH2 0xCB5 JUMP JUMPDEST SWAP4 POP PUSH2 0xCF7 DUP2 DUP6 PUSH1 0x20 DUP7 ADD PUSH2 0xCC5 JUMP JUMPDEST PUSH2 0xD00 DUP2 PUSH2 0xAC4 JUMP JUMPDEST DUP5 ADD SWAP2 POP POP SWAP3 SWAP2 POP POP JUMP JUMPDEST PUSH0 PUSH1 0x20 DUP3 ADD SWAP1 POP DUP2 DUP2 SUB PUSH0 DUP4 ADD MSTORE PUSH2 0xD23 DUP2 DUP5 PUSH2 0xCD3 JUMP JUMPDEST SWAP1 POP SWAP3 SWAP2 POP POP JUMP JUMPDEST PUSH0 DUP2 SWAP1 POP SWAP2 SWAP1 POP JUMP JUMPDEST PUSH0 PUSH8 0xFFFFFFFFFFFFFFFF DUP3 AND SWAP1 POP SWAP2 SWAP1 POP JUMP JUMPDEST PUSH0 DUP2 SWAP1 POP SWAP2 SWAP1 POP JUMP JUMPDEST PUSH0 PUSH2 0xD6A PUSH2 0xD65 PUSH2 0xD60 DUP5 PUSH2 0xD2B JUMP JUMPDEST PUSH2 0xD47 JUMP JUMPDEST PUSH2 0xD34 JUMP JUMPDEST SWAP1 POP SWAP2 SWAP1 POP JUMP JUMPDEST PUSH2 0xD7A DUP2 PUSH2 0xD50 JUMP JUMPDEST DUP3 MSTORE POP POP JUMP JUMPDEST PUSH0 PUSH1 0x20 DUP3 ADD SWAP1 POP PUSH2 0xD93 PUSH0 DUP4 ADD DUP5 PUSH2 0xD71 JUMP JUMPDEST SWAP3 SWAP2 POP POP JUMP JUMPDEST PUSH2 0xDA2 DUP2 PUSH2 0xC52 JUMP JUMPDEST DUP2 EQ PUSH2 0xDAC JUMPI PUSH0 PUSH0 REVERT JUMPDEST POP JUMP JUMPDEST PUSH0 DUP2 MLOAD SWAP1 POP PUSH2 0xDBD DUP2 PUSH2 0xD99 JUMP JUMPDEST SWAP3 SWAP2 POP POP JUMP JUMPDEST PUSH0 PUSH1 0x20 DUP3 DUP5 SUB SLT ISZERO PUSH2 0xDD8 JUMPI PUSH2 0xDD7 PUSH2 0xA5A JUMP JUMPDEST JUMPDEST PUSH0 PUSH2 0xDE5 DUP5 DUP3 DUP6 ADD PUSH2 0xDAF JUMP JUMPDEST SWAP2 POP POP SWAP3 SWAP2 POP POP JUMP JUMPDEST PUSH0 DUP2 MLOAD SWAP1 POP PUSH2 0xDFC DUP2 PUSH2 0xA92 JUMP JUMPDEST SWAP3 SWAP2 POP POP JUMP JUMPDEST PUSH0 PUSH1 0x20 DUP3 DUP5 SUB SLT ISZERO PUSH2 0xE17 JUMPI PUSH2 0xE16 PUSH2 0xA5A JUMP JUMPDEST JUMPDEST PUSH0 PUSH2 0xE24 DUP5 DUP3 DUP6 ADD PUSH2 0xDEE JUMP JUMPDEST SWAP2 POP POP SWAP3 SWAP2 POP POP JUMP JUMPDEST PUSH32 0x456D7074795570677261646561626C653A206E6F742061646D696E0000000000 PUSH0 DUP3 ADD MSTORE POP JUMP JUMPDEST PUSH0 PUSH2 0xE61 PUSH1 0x1B DUP4 PUSH2 0xCB5 JUMP JUMPDEST SWAP2 POP PUSH2 0xE6C DUP3 PUSH2 0xE2D JUMP JUMPDEST PUSH1 0x20 DUP3 ADD SWAP1 POP SWAP2 SWAP1 POP JUMP JUMPDEST PUSH0 PUSH1 0x20 DUP3 ADD SWAP1 POP DUP2 DUP2 SUB PUSH0 DUP4 ADD MSTORE PUSH2 0xE8E DUP2 PUSH2 0xE55 JUMP JUMPDEST SWAP1 POP SWAP2 SWAP1 POP JUMP INVALID LOG2 PUSH5 0x6970667358 0x22 SLT KECCAK256 PUSH13 0x53DCCC91F2DEBD7F635768DE93 CALLDATALOAD SMOD 0xD7 0x1F GAS PREVRANDAO MSTORE CALLDATALOAD BLOBHASH INVALID 0xEB 0x26 SWAP12 0xC6 SDIV PUSH10 0x487664736F6C63430008 0x1E STOP CALLER ",
      "sourceMap": "490:977:10:-:0;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;3911:214:5;;;;;;;;;;;;;:::i;:::-;;:::i;:::-;;3466:126;;;;;;;;;;;;;:::i;:::-;;;;;;;:::i;:::-;;;;;;;;1097:131:10;;;;;;;;;;;;;:::i;:::-;;;;;;;:::i;:::-;;;;;;;;943:58;;;;;;;;;;;;;:::i;:::-;;1732::5;;;;;;;;;;;;;:::i;:::-;;;;;;;:::i;:::-;;;;;;;;3911:214;2568:13;:11;:13::i;:::-;4026:36:::1;4044:17;4026;:36::i;:::-;4072:46;4094:17;4113:4;4072:21;:46::i;:::-;3911:214:::0;;:::o;3466:126::-;3527:7;2839:20;:18;:20::i;:::-;811:66:2::1;3553:32:5;;3546:39;;3466:126:::0;:::o;1097:131:10:-;1138:7;1164:51;611:66;1191:23;;1164:26;:51::i;:::-;:57;;;;;;;;;;;;1157:64;;1097:131;:::o;943:58::-;4158:30:4;4191:26;:24;:26::i;:::-;4158:59;;4279:19;4302:1;:15;;;;;;;;;;;;4301:16;4279:38;;4327:18;4348:1;:14;;;;;;;;;;;;4327:35;;4704:17;4739:1;4724:11;:16;;;:34;;;;;4744:14;4724:34;4704:54;;4768:17;4803:1;4788:11;:16;;;:50;;;;;4837:1;4816:4;4808:25;;;:30;4788:50;4768:70;;4854:12;4853:13;:30;;;;;4871:12;4870:13;4853:30;4849:91;;;4906:23;;;;;;;;;;;;;;4849:91;4966:1;4949;:14;;;:18;;;;;;;;;;;;;;;;;;4981:14;4977:67;;;5029:4;5011:1;:15;;;:22;;;;;;;;;;;;;;;;;;4977:67;715:12:10::1;:10;:12::i;:::-;5068:14:4::0;5064:101;;;5116:5;5098:1;:15;;;:23;;;;;;;;;;;;;;;;;;5140:14;5152:1;5140:14;;;;;;:::i;:::-;;;;;;;;5064:101;4092:1079;;;;;943:58:10:o;1732::5:-;;;;;;;;;;;;;;;;;;;:::o;4328:312::-;4417:6;4400:23;;4408:4;4400:23;;;:120;;;;4514:6;4478:42;;:32;:30;:32::i;:::-;:42;;;;4400:120;4383:251;;;4594:29;;;;;;;;;;;;;;4383:251;4328:312::o;1007:84:10:-;715:12;:10;:12::i;:::-;1007:84;:::o;5782:538:5:-;5899:17;5881:50;;;:52;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;;;5877:437;;6285:17;6243:60;;;;;;;;;;;:::i;:::-;;;;;;;;5877:437;811:66:2;5983:32:5;;5975:4;:40;5971:120;;6071:4;6042:34;;;;;;;;;;;:::i;:::-;;;;;;;;5971:120;6104:54;6134:17;6153:4;6104:29;:54::i;:::-;5934:235;5782:538;;:::o;4757:213::-;4840:6;4823:23;;4831:4;4823:23;;;4819:145;;4924:29;;;;;;;;;;;;;;4819:145;4757:213::o;1899:163:9:-;1960:21;2042:4;2032:14;;1899:163;;;:::o;9071:205:4:-;9129:30;9171:12;9186:27;:25;:27::i;:::-;9171:42;;9256:4;9246:14;;9232:38;9071:205;:::o;1234:231:10:-;1315:10;1301:24;;:10;:8;:10::i;:::-;:24;;;:104;;;;1395:10;1329:76;;1347:32;:30;:32::i;:::-;1329:60;;;:62;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;:76;;;1301:104;1280:178;;;;;;;;;;;;:::i;:::-;;;;;;;;;1234:231::o;1441:138:2:-;1493:7;1519:47;811:66;1546:19;;1519:26;:47::i;:::-;:53;;;;;;;;;;;;1512:60;;1441:138;:::o;2264:344::-;2355:37;2374:17;2355:18;:37::i;:::-;2425:17;2407:36;;;;;;;;;;;;2472:1;2458:4;:11;:15;2454:148;;;2489:53;2518:17;2537:4;2489:28;:53::i;:::-;;2454:148;;;2573:18;:16;:18::i;:::-;2454:148;2264:344;;:::o;8819:122:4:-;8887:7;3147:66;8913:21;;8906:28;;8819:122;:::o;1671:281:2:-;1781:1;1748:17;:29;;;:34;1744:119;;1834:17;1805:47;;;;;;;;;;;:::i;:::-;;;;;;;;1744:119;1928:17;1872:47;811:66;1899:19;;1872:26;:47::i;:::-;:53;;;:73;;;;;;;;;;;;;;;;;;1671:281;:::o;4691:549:6:-;4774:12;4798;4813:47;4847:6;4855:4;4813:33;:47::i;:::-;4798:62;;4874:7;:72;;;;;4918:1;4886:29;:27;:29::i;:::-;:33;:59;;;;4944:1;4923:6;:18;;;:22;4886:59;4874:72;4870:364;;;4969:25;:23;:25::i;:::-;4962:32;;;;;4870:364;5015:7;5011:223;;;5062:6;5045:24;;;;;;;;;;;:::i;:::-;;;;;;;;5011:223;5122:1;5090:29;:27;:29::i;:::-;:33;5086:148;;;5139:27;:25;:27::i;:::-;5086:148;;;5204:19;;;;;;;;;;;;;;5086:148;4788:452;4691:549;;;;;:::o;6113:122:2:-;6175:1;6163:9;:13;6159:70;;;6199:19;;;;;;;;;;;;;;6159:70;6113:122::o;3383:242:8:-;3466:12;3604:4;3598;3591;3585:11;3578:4;3572;3568:15;3560:6;3553:5;3540:69;3529:80;;3383:242;;;;:::o;4463:152::-;4512:12;4583:16;4575:24;;4463:152;:::o;4698:334::-;4743:19;4829:4;4823:11;4813:21;;4862:16;4854:6;4847:32;4932:16;4926:4;4919;4911:6;4907:17;4892:57;4997:16;4991:4;4987:27;4979:6;4975:40;4969:4;4962:54;4698:334;:::o;5099:223::-;5203:4;5197:11;5247:16;5241:4;5236:3;5221:43;5289:16;5284:3;5277:29;7:75:11;40:6;73:2;67:9;57:19;;7:75;:::o;88:117::-;197:1;194;187:12;211:117;320:1;317;310:12;334:126;371:7;411:42;404:5;400:54;389:65;;334:126;;;:::o;466:96::-;503:7;532:24;550:5;532:24;:::i;:::-;521:35;;466:96;;;:::o;568:122::-;641:24;659:5;641:24;:::i;:::-;634:5;631:35;621:63;;680:1;677;670:12;621:63;568:122;:::o;696:139::-;742:5;780:6;767:20;758:29;;796:33;823:5;796:33;:::i;:::-;696:139;;;;:::o;841:117::-;950:1;947;940:12;964:117;1073:1;1070;1063:12;1087:102;1128:6;1179:2;1175:7;1170:2;1163:5;1159:14;1155:28;1145:38;;1087:102;;;:::o;1195:180::-;1243:77;1240:1;1233:88;1340:4;1337:1;1330:15;1364:4;1361:1;1354:15;1381:281;1464:27;1486:4;1464:27;:::i;:::-;1456:6;1452:40;1594:6;1582:10;1579:22;1558:18;1546:10;1543:34;1540:62;1537:88;;;1605:18;;:::i;:::-;1537:88;1645:10;1641:2;1634:22;1424:238;1381:281;;:::o;1668:129::-;1702:6;1729:20;;:::i;:::-;1719:30;;1758:33;1786:4;1778:6;1758:33;:::i;:::-;1668:129;;;:::o;1803:307::-;1864:4;1954:18;1946:6;1943:30;1940:56;;;1976:18;;:::i;:::-;1940:56;2014:29;2036:6;2014:29;:::i;:::-;2006:37;;2098:4;2092;2088:15;2080:23;;1803:307;;;:::o;2116:148::-;2214:6;2209:3;2204;2191:30;2255:1;2246:6;2241:3;2237:16;2230:27;2116:148;;;:::o;2270:423::-;2347:5;2372:65;2388:48;2429:6;2388:48;:::i;:::-;2372:65;:::i;:::-;2363:74;;2460:6;2453:5;2446:21;2498:4;2491:5;2487:16;2536:3;2527:6;2522:3;2518:16;2515:25;2512:112;;;2543:79;;:::i;:::-;2512:112;2633:54;2680:6;2675:3;2670;2633:54;:::i;:::-;2353:340;2270:423;;;;;:::o;2712:338::-;2767:5;2816:3;2809:4;2801:6;2797:17;2793:27;2783:122;;2824:79;;:::i;:::-;2783:122;2941:6;2928:20;2966:78;3040:3;3032:6;3025:4;3017:6;3013:17;2966:78;:::i;:::-;2957:87;;2773:277;2712:338;;;;:::o;3056:652::-;3133:6;3141;3190:2;3178:9;3169:7;3165:23;3161:32;3158:119;;;3196:79;;:::i;:::-;3158:119;3316:1;3341:53;3386:7;3377:6;3366:9;3362:22;3341:53;:::i;:::-;3331:63;;3287:117;3471:2;3460:9;3456:18;3443:32;3502:18;3494:6;3491:30;3488:117;;;3524:79;;:::i;:::-;3488:117;3629:62;3683:7;3674:6;3663:9;3659:22;3629:62;:::i;:::-;3619:72;;3414:287;3056:652;;;;;:::o;3714:77::-;3751:7;3780:5;3769:16;;3714:77;;;:::o;3797:118::-;3884:24;3902:5;3884:24;:::i;:::-;3879:3;3872:37;3797:118;;:::o;3921:222::-;4014:4;4052:2;4041:9;4037:18;4029:26;;4065:71;4133:1;4122:9;4118:17;4109:6;4065:71;:::i;:::-;3921:222;;;;:::o;4149:118::-;4236:24;4254:5;4236:24;:::i;:::-;4231:3;4224:37;4149:118;;:::o;4273:222::-;4366:4;4404:2;4393:9;4389:18;4381:26;;4417:71;4485:1;4474:9;4470:17;4461:6;4417:71;:::i;:::-;4273:222;;;;:::o;4501:99::-;4553:6;4587:5;4581:12;4571:22;;4501:99;;;:::o;4606:169::-;4690:11;4724:6;4719:3;4712:19;4764:4;4759:3;4755:14;4740:29;;4606:169;;;;:::o;4781:139::-;4870:6;4865:3;4860;4854:23;4911:1;4902:6;4897:3;4893:16;4886:27;4781:139;;;:::o;4926:377::-;5014:3;5042:39;5075:5;5042:39;:::i;:::-;5097:71;5161:6;5156:3;5097:71;:::i;:::-;5090:78;;5177:65;5235:6;5230:3;5223:4;5216:5;5212:16;5177:65;:::i;:::-;5267:29;5289:6;5267:29;:::i;:::-;5262:3;5258:39;5251:46;;5018:285;4926:377;;;;:::o;5309:313::-;5422:4;5460:2;5449:9;5445:18;5437:26;;5509:9;5503:4;5499:20;5495:1;5484:9;5480:17;5473:47;5537:78;5610:4;5601:6;5537:78;:::i;:::-;5529:86;;5309:313;;;;:::o;5628:85::-;5673:7;5702:5;5691:16;;5628:85;;;:::o;5719:101::-;5755:7;5795:18;5788:5;5784:30;5773:41;;5719:101;;;:::o;5826:60::-;5854:3;5875:5;5868:12;;5826:60;;;:::o;5892:156::-;5949:9;5982:60;5999:42;6008:32;6034:5;6008:32;:::i;:::-;5999:42;:::i;:::-;5982:60;:::i;:::-;5969:73;;5892:156;;;:::o;6054:145::-;6148:44;6186:5;6148:44;:::i;:::-;6143:3;6136:57;6054:145;;:::o;6205:236::-;6305:4;6343:2;6332:9;6328:18;6320:26;;6356:78;6431:1;6420:9;6416:17;6407:6;6356:78;:::i;:::-;6205:236;;;;:::o;6447:122::-;6520:24;6538:5;6520:24;:::i;:::-;6513:5;6510:35;6500:63;;6559:1;6556;6549:12;6500:63;6447:122;:::o;6575:143::-;6632:5;6663:6;6657:13;6648:22;;6679:33;6706:5;6679:33;:::i;:::-;6575:143;;;;:::o;6724:351::-;6794:6;6843:2;6831:9;6822:7;6818:23;6814:32;6811:119;;;6849:79;;:::i;:::-;6811:119;6969:1;6994:64;7050:7;7041:6;7030:9;7026:22;6994:64;:::i;:::-;6984:74;;6940:128;6724:351;;;;:::o;7081:143::-;7138:5;7169:6;7163:13;7154:22;;7185:33;7212:5;7185:33;:::i;:::-;7081:143;;;;:::o;7230:351::-;7300:6;7349:2;7337:9;7328:7;7324:23;7320:32;7317:119;;;7355:79;;:::i;:::-;7317:119;7475:1;7500:64;7556:7;7547:6;7536:9;7532:22;7500:64;:::i;:::-;7490:74;;7446:128;7230:351;;;;:::o;7587:177::-;7727:29;7723:1;7715:6;7711:14;7704:53;7587:177;:::o;7770:366::-;7912:3;7933:67;7997:2;7992:3;7933:67;:::i;:::-;7926:74;;8009:93;8098:3;8009:93;:::i;:::-;8127:2;8122:3;8118:12;8111:19;;7770:366;;;:::o;8142:419::-;8308:4;8346:2;8335:9;8331:18;8323:26;;8395:9;8389:4;8385:20;8381:1;8370:9;8366:17;8359:47;8423:131;8549:4;8423:131;:::i;:::-;8415:139;;8142:419;;;:::o"
    },
    "gasEstimates": {
      "creation": {
        "codeDepositCost": "757400",
        "executionCost": "infinite",
        "totalCost": "infinite"
      },
      "external": {
        "UPGRADE_INTERFACE_VERSION()": "infinite",
        "getAdmin()": "2589",
        "initialize()": "infinite",
        "proxiableUUID()": "infinite",
        "upgradeToAndCall(address,bytes)": "infinite"
      },
      "internal": {
        "_authorizeUpgrade(address)": "infinite",
        "_onlyAdmin()": "infinite"
      }
    },
    "methodIdentifiers": {
      "UPGRADE_INTERFACE_VERSION()": "ad3cb1cc",
      "getAdmin()": "6e9960c3",
      "initialize()": "8129fc1c",
      "proxiableUUID()": "52d1902d",
      "upgradeToAndCall(address,bytes)": "4f1ef286"
    }
  },
  "metadata": "{\"compiler\":{\"version\":\"0.8.30+commit.73712a01\"},\"language\":\"Solidity\",\"output\":{\"abi\":[{\"inputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"constructor\"},{\"inputs\":[{\"internalType\":\"address\",\"name\":\"target\",\"type\":\"address\"}],\"name\":\"AddressEmptyCode\",\"type\":\"error\"},{\"inputs\":[{\"internalType\":\"address\",\"name\":\"implementation\",\"type\":\"address\"}],\"name\":\"ERC1967InvalidImplementation\",\"type\":\"error\"},{\"inputs\":[],\"name\":\"ERC1967NonPayable\",\"type\":\"error\"},{\"inputs\":[],\"name\":\"FailedCall\",\"type\":\"error\"},{\"inputs\":[],\"name\":\"InvalidInitialization\",\"type\":\"error\"},{\"inputs\":[],\"name\":\"NotInitializing\",\"type\":\"error\"},{\"inputs\":[],\"name\":\"UUPSUnauthorizedCallContext\",\"type\":\"error\"},{\"inputs\":[{\"internalType\":\"bytes32\",\"name\":\"slot\",\"type\":\"bytes32\"}],\"name\":\"UUPSUnsupportedProxiableUUID\",\"type\":\"error\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":false,\"internalType\":\"uint64\",\"name\":\"version\",\"type\":\"uint64\"}],\"name\":\"Initialized\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"address\",\"name\":\"implementation\",\"type\":\"address\"}],\"name\":\"Upgraded\",\"type\":\"event\"},{\"inputs\":[],\"name\":\"UPGRADE_INTERFACE_VERSION\",\"outputs\":[{\"internalType\":\"string\",\"name\":\"\",\"type\":\"string\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"getAdmin\",\"outputs\":[{\"internalType\":\"address\",\"name\":\"\",\"type\":\"address\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"initialize\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"proxiableUUID\",\"outputs\":[{\"internalType\":\"bytes32\",\"name\":\"\",\"type\":\"bytes32\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"address\",\"name\":\"newImplementation\",\"type\":\"address\"},{\"internalType\":\"bytes\",\"name\":\"data\",\"type\":\"bytes\"}],\"name\":\"upgradeToAndCall\",\"outputs\":[],\"stateMutability\":\"payable\",\"type\":\"function\"}],\"devdoc\":{\"errors\":{\"AddressEmptyCode(address)\":[{\"details\":\"There's no code at `target` (it is not a contract).\"}],\"ERC1967InvalidImplementation(address)\":[{\"details\":\"The `implementation` of the proxy is invalid.\"}],\"ERC1967NonPayable()\":[{\"details\":\"An upgrade function sees `msg.value > 0` that may be lost.\"}],\"FailedCall()\":[{\"details\":\"A call to an address target failed. The target may have reverted.\"}],\"InvalidInitialization()\":[{\"details\":\"The contract is already initialized.\"}],\"NotInitializing()\":[{\"details\":\"The contract is not initializing.\"}],\"UUPSUnauthorizedCallContext()\":[{\"details\":\"The call is from an unauthorized context.\"}],\"UUPSUnsupportedProxiableUUID(bytes32)\":[{\"details\":\"The storage `slot` is unsupported as a UUID.\"}]},\"events\":{\"Initialized(uint64)\":{\"details\":\"Triggered when the contract has been initialized or reinitialized.\"},\"Upgraded(address)\":{\"details\":\"Emitted when the implementation is upgraded.\"}},\"kind\":\"dev\",\"methods\":{\"constructor\":{\"custom:oz-upgrades-unsafe-allow\":\"constructor\"},\"proxiableUUID()\":{\"details\":\"Implementation of the ERC-1822 {proxiableUUID} function. This returns the storage slot used by the implementation. It is used to validate the implementation's compatibility when performing an upgrade. IMPORTANT: A proxy pointing at a proxiable contract should not be considered proxiable itself, because this risks bricking a proxy that upgrades to it, by delegating to itself until out of gas. Thus it is critical that this function revert if invoked through a proxy. This is guaranteed by the `notDelegated` modifier.\"},\"upgradeToAndCall(address,bytes)\":{\"custom:oz-upgrades-unsafe-allow-reachable\":\"delegatecall\",\"details\":\"Upgrade the implementation of the proxy to `newImplementation`, and subsequently execute the function call encoded in `data`. Calls {_authorizeUpgrade}. Emits an {Upgraded} event.\"}},\"version\":1},\"userdoc\":{\"kind\":\"user\",\"methods\":{},\"version\":1}},\"settings\":{\"compilationTarget\":{\"project/contracts/EmptyUpgradeable.sol\":\"EmptyUpgradeable\"},\"evmVersion\":\"prague\",\"libraries\":{},\"metadata\":{\"bytecodeHash\":\"ipfs\",\"useLiteralContent\":true},\"optimizer\":{\"enabled\":false,\"runs\":200},\"remappings\":[\"project/:@openzeppelin/contracts/=npm/@openzeppelin/contracts@5.5.0/\"]},\"sources\":{\"npm/@openzeppelin/contracts@5.5.0/interfaces/IERC1967.sol\":{\"content\":\"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.4.0) (interfaces/IERC1967.sol)\\n\\npragma solidity >=0.4.11;\\n\\n/**\\n * @dev ERC-1967: Proxy Storage Slots. This interface contains the events defined in the ERC.\\n */\\ninterface IERC1967 {\\n    /**\\n     * @dev Emitted when the implementation is upgraded.\\n     */\\n    event Upgraded(address indexed implementation);\\n\\n    /**\\n     * @dev Emitted when the admin account has changed.\\n     */\\n    event AdminChanged(address previousAdmin, address newAdmin);\\n\\n    /**\\n     * @dev Emitted when the beacon is changed.\\n     */\\n    event BeaconUpgraded(address indexed beacon);\\n}\\n\",\"keccak256\":\"0xbf2aefe54b76d7f7bcd4f6da1080b7b1662611937d870b880db584d09cea56b5\",\"license\":\"MIT\"},\"npm/@openzeppelin/contracts@5.5.0/interfaces/draft-IERC1822.sol\":{\"content\":\"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.4.0) (interfaces/draft-IERC1822.sol)\\n\\npragma solidity >=0.4.16;\\n\\n/**\\n * @dev ERC-1822: Universal Upgradeable Proxy Standard (UUPS) documents a method for upgradeability through a simplified\\n * proxy whose upgrades are fully controlled by the current implementation.\\n */\\ninterface IERC1822Proxiable {\\n    /**\\n     * @dev Returns the storage slot that the proxiable contract assumes is being used to store the implementation\\n     * address.\\n     *\\n     * IMPORTANT: A proxy pointing at a proxiable contract should not be considered proxiable itself, because this risks\\n     * bricking a proxy that upgrades to it, by delegating to itself until out of gas. Thus it is critical that this\\n     * function revert if invoked through a proxy.\\n     */\\n    function proxiableUUID() external view returns (bytes32);\\n}\\n\",\"keccak256\":\"0x82f757819bf2429a0d4db141b99a4bbe5039e4ef86dfb94e2e6d40577ed5b28b\",\"license\":\"MIT\"},\"npm/@openzeppelin/contracts@5.5.0/proxy/ERC1967/ERC1967Utils.sol\":{\"content\":\"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.4.0) (proxy/ERC1967/ERC1967Utils.sol)\\n\\npragma solidity ^0.8.21;\\n\\nimport {IBeacon} from \\\"../beacon/IBeacon.sol\\\";\\nimport {IERC1967} from \\\"../../interfaces/IERC1967.sol\\\";\\nimport {Address} from \\\"../../utils/Address.sol\\\";\\nimport {StorageSlot} from \\\"../../utils/StorageSlot.sol\\\";\\n\\n/**\\n * @dev This library provides getters and event emitting update functions for\\n * https://eips.ethereum.org/EIPS/eip-1967[ERC-1967] slots.\\n */\\nlibrary ERC1967Utils {\\n    /**\\n     * @dev Storage slot with the address of the current implementation.\\n     * This is the keccak-256 hash of \\\"eip1967.proxy.implementation\\\" subtracted by 1.\\n     */\\n    // solhint-disable-next-line private-vars-leading-underscore\\n    bytes32 internal constant IMPLEMENTATION_SLOT = 0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc;\\n\\n    /**\\n     * @dev The `implementation` of the proxy is invalid.\\n     */\\n    error ERC1967InvalidImplementation(address implementation);\\n\\n    /**\\n     * @dev The `admin` of the proxy is invalid.\\n     */\\n    error ERC1967InvalidAdmin(address admin);\\n\\n    /**\\n     * @dev The `beacon` of the proxy is invalid.\\n     */\\n    error ERC1967InvalidBeacon(address beacon);\\n\\n    /**\\n     * @dev An upgrade function sees `msg.value > 0` that may be lost.\\n     */\\n    error ERC1967NonPayable();\\n\\n    /**\\n     * @dev Returns the current implementation address.\\n     */\\n    function getImplementation() internal view returns (address) {\\n        return StorageSlot.getAddressSlot(IMPLEMENTATION_SLOT).value;\\n    }\\n\\n    /**\\n     * @dev Stores a new address in the ERC-1967 implementation slot.\\n     */\\n    function _setImplementation(address newImplementation) private {\\n        if (newImplementation.code.length == 0) {\\n            revert ERC1967InvalidImplementation(newImplementation);\\n        }\\n        StorageSlot.getAddressSlot(IMPLEMENTATION_SLOT).value = newImplementation;\\n    }\\n\\n    /**\\n     * @dev Performs implementation upgrade with additional setup call if data is nonempty.\\n     * This function is payable only if the setup call is performed, otherwise `msg.value` is rejected\\n     * to avoid stuck value in the contract.\\n     *\\n     * Emits an {IERC1967-Upgraded} event.\\n     */\\n    function upgradeToAndCall(address newImplementation, bytes memory data) internal {\\n        _setImplementation(newImplementation);\\n        emit IERC1967.Upgraded(newImplementation);\\n\\n        if (data.length > 0) {\\n            Address.functionDelegateCall(newImplementation, data);\\n        } else {\\n            _checkNonPayable();\\n        }\\n    }\\n\\n    /**\\n     * @dev Storage slot with the admin of the contract.\\n     * This is the keccak-256 hash of \\\"eip1967.proxy.admin\\\" subtracted by 1.\\n     */\\n    // solhint-disable-next-line private-vars-leading-underscore\\n    bytes32 internal constant ADMIN_SLOT = 0xb53127684a568b3173ae13b9f8a6016e243e63b6e8ee1178d6a717850b5d6103;\\n\\n    /**\\n     * @dev Returns the current admin.\\n     *\\n     * TIP: To get this value clients can read directly from the storage slot shown below (specified by ERC-1967) using\\n     * the https://eth.wiki/json-rpc/API#eth_getstorageat[`eth_getStorageAt`] RPC call.\\n     * `0xb53127684a568b3173ae13b9f8a6016e243e63b6e8ee1178d6a717850b5d6103`\\n     */\\n    function getAdmin() internal view returns (address) {\\n        return StorageSlot.getAddressSlot(ADMIN_SLOT).value;\\n    }\\n\\n    /**\\n     * @dev Stores a new address in the ERC-1967 admin slot.\\n     */\\n    function _setAdmin(address newAdmin) private {\\n        if (newAdmin == address(0)) {\\n            revert ERC1967InvalidAdmin(address(0));\\n        }\\n        StorageSlot.getAddressSlot(ADMIN_SLOT).value = newAdmin;\\n    }\\n\\n    /**\\n     * @dev Changes the admin of the proxy.\\n     *\\n     * Emits an {IERC1967-AdminChanged} event.\\n     */\\n    function changeAdmin(address newAdmin) internal {\\n        emit IERC1967.AdminChanged(getAdmin(), newAdmin);\\n        _setAdmin(newAdmin);\\n    }\\n\\n    /**\\n     * @dev The storage slot of the UpgradeableBeacon contract which defines the implementation for this proxy.\\n     * This is the keccak-256 hash of \\\"eip1967.proxy.beacon\\\" subtracted by 1.\\n     */\\n    // solhint-disable-next-line private-vars-leading-underscore\\n    bytes32 internal constant BEACON_SLOT = 0xa3f0ad74e5423aebfd80d3ef4346578335a9a72aeaee59ff6cb3582b35133d50;\\n\\n    /**\\n     * @dev Returns the current beacon.\\n     */\\n    function getBeacon() internal view returns (address) {\\n        return StorageSlot.getAddressSlot(BEACON_SLOT).value;\\n    }\\n\\n    /**\\n     * @dev Stores a new beacon in the ERC-1967 beacon slot.\\n     */\\n    function _setBeacon(address newBeacon) private {\\n        if (newBeacon.code.length == 0) {\\n            revert ERC1967InvalidBeacon(newBeacon);\\n        }\\n\\n        StorageSlot.getAddressSlot(BEACON_SLOT).value = newBeacon;\\n\\n        address beaconImplementation = IBeacon(newBeacon).implementation();\\n        if (beaconImplementation.code.length == 0) {\\n            revert ERC1967InvalidImplementation(beaconImplementation);\\n        }\\n    }\\n\\n    /**\\n     * @dev Change the beacon and trigger a setup call if data is nonempty.\\n     * This function is payable only if the setup call is performed, otherwise `msg.value` is rejected\\n     * to avoid stuck value in the contract.\\n     *\\n     * Emits an {IERC1967-BeaconUpgraded} event.\\n     *\\n     * CAUTION: Invoking this function has no effect on an instance of {BeaconProxy} since v5, since\\n     * it uses an immutable beacon without looking at the value of the ERC-1967 beacon slot for\\n     * efficiency.\\n     */\\n    function upgradeBeaconToAndCall(address newBeacon, bytes memory data) internal {\\n        _setBeacon(newBeacon);\\n        emit IERC1967.BeaconUpgraded(newBeacon);\\n\\n        if (data.length > 0) {\\n            Address.functionDelegateCall(IBeacon(newBeacon).implementation(), data);\\n        } else {\\n            _checkNonPayable();\\n        }\\n    }\\n\\n    /**\\n     * @dev Reverts if `msg.value` is not zero. It can be used to avoid `msg.value` stuck in the contract\\n     * if an upgrade doesn't perform an initialization call.\\n     */\\n    function _checkNonPayable() private {\\n        if (msg.value > 0) {\\n            revert ERC1967NonPayable();\\n        }\\n    }\\n}\\n\",\"keccak256\":\"0xa1ad192cd45317c788618bef5cb1fb3ca4ce8b230f6433ac68cc1d850fb81618\",\"license\":\"MIT\"},\"npm/@openzeppelin/contracts@5.5.0/proxy/beacon/IBeacon.sol\":{\"content\":\"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.4.0) (proxy/beacon/IBeacon.sol)\\n\\npragma solidity >=0.4.16;\\n\\n/**\\n * @dev This is the interface that {BeaconProxy} expects of its beacon.\\n */\\ninterface IBeacon {\\n    /**\\n     * @dev Must return an address that can be used as a delegate call target.\\n     *\\n     * {UpgradeableBeacon} will check that this address is a contract.\\n     */\\n    function implementation() external view returns (address);\\n}\\n\",\"keccak256\":\"0x20462ddb2665e9521372c76b001d0ce196e59dbbd989de9af5576cad0bd5628b\",\"license\":\"MIT\"},\"npm/@openzeppelin/contracts@5.5.0/proxy/utils/Initializable.sol\":{\"content\":\"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.3.0) (proxy/utils/Initializable.sol)\\n\\npragma solidity ^0.8.20;\\n\\n/**\\n * @dev This is a base contract to aid in writing upgradeable contracts, or any kind of contract that will be deployed\\n * behind a proxy. Since proxied contracts do not make use of a constructor, it's common to move constructor logic to an\\n * external initializer function, usually called `initialize`. It then becomes necessary to protect this initializer\\n * function so it can only be called once. The {initializer} modifier provided by this contract will have this effect.\\n *\\n * The initialization functions use a version number. Once a version number is used, it is consumed and cannot be\\n * reused. This mechanism prevents re-execution of each \\\"step\\\" but allows the creation of new initialization steps in\\n * case an upgrade adds a module that needs to be initialized.\\n *\\n * For example:\\n *\\n * [.hljs-theme-light.nopadding]\\n * ```solidity\\n * contract MyToken is ERC20Upgradeable {\\n *     function initialize() initializer public {\\n *         __ERC20_init(\\\"MyToken\\\", \\\"MTK\\\");\\n *     }\\n * }\\n *\\n * contract MyTokenV2 is MyToken, ERC20PermitUpgradeable {\\n *     function initializeV2() reinitializer(2) public {\\n *         __ERC20Permit_init(\\\"MyToken\\\");\\n *     }\\n * }\\n * ```\\n *\\n * TIP: To avoid leaving the proxy in an uninitialized state, the initializer function should be called as early as\\n * possible by providing the encoded function call as the `_data` argument to {ERC1967Proxy-constructor}.\\n *\\n * CAUTION: When used with inheritance, manual care must be taken to not invoke a parent initializer twice, or to ensure\\n * that all initializers are idempotent. This is not verified automatically as constructors are by Solidity.\\n *\\n * [CAUTION]\\n * ====\\n * Avoid leaving a contract uninitialized.\\n *\\n * An uninitialized contract can be taken over by an attacker. This applies to both a proxy and its implementation\\n * contract, which may impact the proxy. To prevent the implementation contract from being used, you should invoke\\n * the {_disableInitializers} function in the constructor to automatically lock it when it is deployed:\\n *\\n * [.hljs-theme-light.nopadding]\\n * ```\\n * /// @custom:oz-upgrades-unsafe-allow constructor\\n * constructor() {\\n *     _disableInitializers();\\n * }\\n * ```\\n * ====\\n */\\nabstract contract Initializable {\\n    /**\\n     * @dev Storage of the initializable contract.\\n     *\\n     * It's implemented on a custom ERC-7201 namespace to reduce the risk of storage collisions\\n     * when using with upgradeable contracts.\\n     *\\n     * @custom:storage-location erc7201:openzeppelin.storage.Initializable\\n     */\\n    struct InitializableStorage {\\n        /**\\n         * @dev Indicates that the contract has been initialized.\\n         */\\n        uint64 _initialized;\\n        /**\\n         * @dev Indicates that the contract is in the process of being initialized.\\n         */\\n        bool _initializing;\\n    }\\n\\n    // keccak256(abi.encode(uint256(keccak256(\\\"openzeppelin.storage.Initializable\\\")) - 1)) & ~bytes32(uint256(0xff))\\n    bytes32 private constant INITIALIZABLE_STORAGE = 0xf0c57e16840df040f15088dc2f81fe391c3923bec73e23a9662efc9c229c6a00;\\n\\n    /**\\n     * @dev The contract is already initialized.\\n     */\\n    error InvalidInitialization();\\n\\n    /**\\n     * @dev The contract is not initializing.\\n     */\\n    error NotInitializing();\\n\\n    /**\\n     * @dev Triggered when the contract has been initialized or reinitialized.\\n     */\\n    event Initialized(uint64 version);\\n\\n    /**\\n     * @dev A modifier that defines a protected initializer function that can be invoked at most once. In its scope,\\n     * `onlyInitializing` functions can be used to initialize parent contracts.\\n     *\\n     * Similar to `reinitializer(1)`, except that in the context of a constructor an `initializer` may be invoked any\\n     * number of times. This behavior in the constructor can be useful during testing and is not expected to be used in\\n     * production.\\n     *\\n     * Emits an {Initialized} event.\\n     */\\n    modifier initializer() {\\n        // solhint-disable-next-line var-name-mixedcase\\n        InitializableStorage storage $ = _getInitializableStorage();\\n\\n        // Cache values to avoid duplicated sloads\\n        bool isTopLevelCall = !$._initializing;\\n        uint64 initialized = $._initialized;\\n\\n        // Allowed calls:\\n        // - initialSetup: the contract is not in the initializing state and no previous version was\\n        //                 initialized\\n        // - construction: the contract is initialized at version 1 (no reinitialization) and the\\n        //                 current contract is just being deployed\\n        bool initialSetup = initialized == 0 && isTopLevelCall;\\n        bool construction = initialized == 1 && address(this).code.length == 0;\\n\\n        if (!initialSetup && !construction) {\\n            revert InvalidInitialization();\\n        }\\n        $._initialized = 1;\\n        if (isTopLevelCall) {\\n            $._initializing = true;\\n        }\\n        _;\\n        if (isTopLevelCall) {\\n            $._initializing = false;\\n            emit Initialized(1);\\n        }\\n    }\\n\\n    /**\\n     * @dev A modifier that defines a protected reinitializer function that can be invoked at most once, and only if the\\n     * contract hasn't been initialized to a greater version before. In its scope, `onlyInitializing` functions can be\\n     * used to initialize parent contracts.\\n     *\\n     * A reinitializer may be used after the original initialization step. This is essential to configure modules that\\n     * are added through upgrades and that require initialization.\\n     *\\n     * When `version` is 1, this modifier is similar to `initializer`, except that functions marked with `reinitializer`\\n     * cannot be nested. If one is invoked in the context of another, execution will revert.\\n     *\\n     * Note that versions can jump in increments greater than 1; this implies that if multiple reinitializers coexist in\\n     * a contract, executing them in the right order is up to the developer or operator.\\n     *\\n     * WARNING: Setting the version to 2**64 - 1 will prevent any future reinitialization.\\n     *\\n     * Emits an {Initialized} event.\\n     */\\n    modifier reinitializer(uint64 version) {\\n        // solhint-disable-next-line var-name-mixedcase\\n        InitializableStorage storage $ = _getInitializableStorage();\\n\\n        if ($._initializing || $._initialized >= version) {\\n            revert InvalidInitialization();\\n        }\\n        $._initialized = version;\\n        $._initializing = true;\\n        _;\\n        $._initializing = false;\\n        emit Initialized(version);\\n    }\\n\\n    /**\\n     * @dev Modifier to protect an initialization function so that it can only be invoked by functions with the\\n     * {initializer} and {reinitializer} modifiers, directly or indirectly.\\n     */\\n    modifier onlyInitializing() {\\n        _checkInitializing();\\n        _;\\n    }\\n\\n    /**\\n     * @dev Reverts if the contract is not in an initializing state. See {onlyInitializing}.\\n     */\\n    function _checkInitializing() internal view virtual {\\n        if (!_isInitializing()) {\\n            revert NotInitializing();\\n        }\\n    }\\n\\n    /**\\n     * @dev Locks the contract, preventing any future reinitialization. This cannot be part of an initializer call.\\n     * Calling this in the constructor of a contract will prevent that contract from being initialized or reinitialized\\n     * to any version. It is recommended to use this to lock implementation contracts that are designed to be called\\n     * through proxies.\\n     *\\n     * Emits an {Initialized} event the first time it is successfully executed.\\n     */\\n    function _disableInitializers() internal virtual {\\n        // solhint-disable-next-line var-name-mixedcase\\n        InitializableStorage storage $ = _getInitializableStorage();\\n\\n        if ($._initializing) {\\n            revert InvalidInitialization();\\n        }\\n        if ($._initialized != type(uint64).max) {\\n            $._initialized = type(uint64).max;\\n            emit Initialized(type(uint64).max);\\n        }\\n    }\\n\\n    /**\\n     * @dev Returns the highest version that has been initialized. See {reinitializer}.\\n     */\\n    function _getInitializedVersion() internal view returns (uint64) {\\n        return _getInitializableStorage()._initialized;\\n    }\\n\\n    /**\\n     * @dev Returns `true` if the contract is currently initializing. See {onlyInitializing}.\\n     */\\n    function _isInitializing() internal view returns (bool) {\\n        return _getInitializableStorage()._initializing;\\n    }\\n\\n    /**\\n     * @dev Pointer to storage slot. Allows integrators to override it with a custom storage location.\\n     *\\n     * NOTE: Consider following the ERC-7201 formula to derive storage locations.\\n     */\\n    function _initializableStorageSlot() internal pure virtual returns (bytes32) {\\n        return INITIALIZABLE_STORAGE;\\n    }\\n\\n    /**\\n     * @dev Returns a pointer to the storage namespace.\\n     */\\n    // solhint-disable-next-line var-name-mixedcase\\n    function _getInitializableStorage() private pure returns (InitializableStorage storage $) {\\n        bytes32 slot = _initializableStorageSlot();\\n        assembly {\\n            $.slot := slot\\n        }\\n    }\\n}\\n\",\"keccak256\":\"0xdb4d24ee2c087c391d587cd17adfe5b3f9d93b3110b1388c2ab6c7c0ad1dcd05\",\"license\":\"MIT\"},\"npm/@openzeppelin/contracts@5.5.0/proxy/utils/UUPSUpgradeable.sol\":{\"content\":\"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.5.0) (proxy/utils/UUPSUpgradeable.sol)\\n\\npragma solidity ^0.8.22;\\n\\nimport {IERC1822Proxiable} from \\\"../../interfaces/draft-IERC1822.sol\\\";\\nimport {ERC1967Utils} from \\\"../ERC1967/ERC1967Utils.sol\\\";\\n\\n/**\\n * @dev An upgradeability mechanism designed for UUPS proxies. The functions included here can perform an upgrade of an\\n * {ERC1967Proxy}, when this contract is set as the implementation behind such a proxy.\\n *\\n * A security mechanism ensures that an upgrade does not turn off upgradeability accidentally, although this risk is\\n * reinstated if the upgrade retains upgradeability but removes the security mechanism, e.g. by replacing\\n * `UUPSUpgradeable` with a custom implementation of upgrades.\\n *\\n * The {_authorizeUpgrade} function must be overridden to include access restriction to the upgrade mechanism.\\n *\\n * @custom:stateless\\n */\\nabstract contract UUPSUpgradeable is IERC1822Proxiable {\\n    /// @custom:oz-upgrades-unsafe-allow state-variable-immutable\\n    address private immutable __self = address(this);\\n\\n    /**\\n     * @dev The version of the upgrade interface of the contract. If this getter is missing, both `upgradeTo(address)`\\n     * and `upgradeToAndCall(address,bytes)` are present, and `upgradeTo` must be used if no function should be called,\\n     * while `upgradeToAndCall` will invoke the `receive` function if the second argument is the empty byte string.\\n     * If the getter returns `\\\"5.0.0\\\"`, only `upgradeToAndCall(address,bytes)` is present, and the second argument must\\n     * be the empty byte string if no function should be called, making it impossible to invoke the `receive` function\\n     * during an upgrade.\\n     */\\n    string public constant UPGRADE_INTERFACE_VERSION = \\\"5.0.0\\\";\\n\\n    /**\\n     * @dev The call is from an unauthorized context.\\n     */\\n    error UUPSUnauthorizedCallContext();\\n\\n    /**\\n     * @dev The storage `slot` is unsupported as a UUID.\\n     */\\n    error UUPSUnsupportedProxiableUUID(bytes32 slot);\\n\\n    /**\\n     * @dev Check that the execution is being performed through a delegatecall call and that the execution context is\\n     * a proxy contract with an implementation (as defined in ERC-1967) pointing to self. This should only be the case\\n     * for UUPS and transparent proxies that are using the current contract as their implementation. Execution of a\\n     * function through ERC-1167 minimal proxies (clones) would not normally pass this test, but is not guaranteed to\\n     * fail.\\n     */\\n    modifier onlyProxy() {\\n        _checkProxy();\\n        _;\\n    }\\n\\n    /**\\n     * @dev Check that the execution is not being performed through a delegate call. This allows a function to be\\n     * callable on the implementing contract but not through proxies.\\n     */\\n    modifier notDelegated() {\\n        _checkNotDelegated();\\n        _;\\n    }\\n\\n    /**\\n     * @dev Implementation of the ERC-1822 {proxiableUUID} function. This returns the storage slot used by the\\n     * implementation. It is used to validate the implementation's compatibility when performing an upgrade.\\n     *\\n     * IMPORTANT: A proxy pointing at a proxiable contract should not be considered proxiable itself, because this risks\\n     * bricking a proxy that upgrades to it, by delegating to itself until out of gas. Thus it is critical that this\\n     * function revert if invoked through a proxy. This is guaranteed by the `notDelegated` modifier.\\n     */\\n    function proxiableUUID() external view notDelegated returns (bytes32) {\\n        return ERC1967Utils.IMPLEMENTATION_SLOT;\\n    }\\n\\n    /**\\n     * @dev Upgrade the implementation of the proxy to `newImplementation`, and subsequently execute the function call\\n     * encoded in `data`.\\n     *\\n     * Calls {_authorizeUpgrade}.\\n     *\\n     * Emits an {Upgraded} event.\\n     *\\n     * @custom:oz-upgrades-unsafe-allow-reachable delegatecall\\n     */\\n    function upgradeToAndCall(address newImplementation, bytes memory data) public payable virtual onlyProxy {\\n        _authorizeUpgrade(newImplementation);\\n        _upgradeToAndCallUUPS(newImplementation, data);\\n    }\\n\\n    /**\\n     * @dev Reverts if the execution is not performed via delegatecall or the execution\\n     * context is not of a proxy with an ERC-1967 compliant implementation pointing to self.\\n     */\\n    function _checkProxy() internal view virtual {\\n        if (\\n            address(this) == __self || // Must be called through delegatecall\\n            ERC1967Utils.getImplementation() != __self // Must be called through an active proxy\\n        ) {\\n            revert UUPSUnauthorizedCallContext();\\n        }\\n    }\\n\\n    /**\\n     * @dev Reverts if the execution is performed via delegatecall.\\n     * See {notDelegated}.\\n     */\\n    function _checkNotDelegated() internal view virtual {\\n        if (address(this) != __self) {\\n            // Must not be called through delegatecall\\n            revert UUPSUnauthorizedCallContext();\\n        }\\n    }\\n\\n    /**\\n     * @dev Function that should revert when `msg.sender` is not authorized to upgrade the contract. Called by\\n     * {upgradeToAndCall}.\\n     *\\n     * Normally, this function will use an xref:access.adoc[access control] modifier such as {Ownable-onlyOwner}.\\n     *\\n     * ```solidity\\n     * function _authorizeUpgrade(address) internal onlyOwner {}\\n     * ```\\n     */\\n    function _authorizeUpgrade(address newImplementation) internal virtual;\\n\\n    /**\\n     * @dev Performs an implementation upgrade with a security check for UUPS proxies, and additional setup call.\\n     *\\n     * As a security check, {proxiableUUID} is invoked in the new implementation, and the return value\\n     * is expected to be the implementation slot in ERC-1967.\\n     *\\n     * Emits an {IERC1967-Upgraded} event.\\n     */\\n    function _upgradeToAndCallUUPS(address newImplementation, bytes memory data) private {\\n        try IERC1822Proxiable(newImplementation).proxiableUUID() returns (bytes32 slot) {\\n            if (slot != ERC1967Utils.IMPLEMENTATION_SLOT) {\\n                revert UUPSUnsupportedProxiableUUID(slot);\\n            }\\n            ERC1967Utils.upgradeToAndCall(newImplementation, data);\\n        } catch {\\n            // The implementation is not UUPS\\n            revert ERC1967Utils.ERC1967InvalidImplementation(newImplementation);\\n        }\\n    }\\n}\\n\",\"keccak256\":\"0x1a26353563a2c63b4120ea0b94727253eeff84fe2241d42c1452308b9080e66a\",\"license\":\"MIT\"},\"npm/@openzeppelin/contracts@5.5.0/utils/Address.sol\":{\"content\":\"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.5.0) (utils/Address.sol)\\n\\npragma solidity ^0.8.20;\\n\\nimport {Errors} from \\\"./Errors.sol\\\";\\nimport {LowLevelCall} from \\\"./LowLevelCall.sol\\\";\\n\\n/**\\n * @dev Collection of functions related to the address type\\n */\\nlibrary Address {\\n    /**\\n     * @dev There's no code at `target` (it is not a contract).\\n     */\\n    error AddressEmptyCode(address target);\\n\\n    /**\\n     * @dev Replacement for Solidity's `transfer`: sends `amount` wei to\\n     * `recipient`, forwarding all available gas and reverting on errors.\\n     *\\n     * https://eips.ethereum.org/EIPS/eip-1884[EIP1884] increases the gas cost\\n     * of certain opcodes, possibly making contracts go over the 2300 gas limit\\n     * imposed by `transfer`, making them unable to receive funds via\\n     * `transfer`. {sendValue} removes this limitation.\\n     *\\n     * https://consensys.net/diligence/blog/2019/09/stop-using-soliditys-transfer-now/[Learn more].\\n     *\\n     * IMPORTANT: because control is transferred to `recipient`, care must be\\n     * taken to not create reentrancy vulnerabilities. Consider using\\n     * {ReentrancyGuard} or the\\n     * https://solidity.readthedocs.io/en/v0.8.20/security-considerations.html#use-the-checks-effects-interactions-pattern[checks-effects-interactions pattern].\\n     */\\n    function sendValue(address payable recipient, uint256 amount) internal {\\n        if (address(this).balance < amount) {\\n            revert Errors.InsufficientBalance(address(this).balance, amount);\\n        }\\n        if (LowLevelCall.callNoReturn(recipient, amount, \\\"\\\")) {\\n            // call successful, nothing to do\\n            return;\\n        } else if (LowLevelCall.returnDataSize() > 0) {\\n            LowLevelCall.bubbleRevert();\\n        } else {\\n            revert Errors.FailedCall();\\n        }\\n    }\\n\\n    /**\\n     * @dev Performs a Solidity function call using a low level `call`. A\\n     * plain `call` is an unsafe replacement for a function call: use this\\n     * function instead.\\n     *\\n     * If `target` reverts with a revert reason or custom error, it is bubbled\\n     * up by this function (like regular Solidity function calls). However, if\\n     * the call reverted with no returned reason, this function reverts with a\\n     * {Errors.FailedCall} error.\\n     *\\n     * Returns the raw returned data. To convert to the expected return value,\\n     * use https://solidity.readthedocs.io/en/latest/units-and-global-variables.html?highlight=abi.decode#abi-encoding-and-decoding-functions[`abi.decode`].\\n     *\\n     * Requirements:\\n     *\\n     * - `target` must be a contract.\\n     * - calling `target` with `data` must not revert.\\n     */\\n    function functionCall(address target, bytes memory data) internal returns (bytes memory) {\\n        return functionCallWithValue(target, data, 0);\\n    }\\n\\n    /**\\n     * @dev Same as {xref-Address-functionCall-address-bytes-}[`functionCall`],\\n     * but also transferring `value` wei to `target`.\\n     *\\n     * Requirements:\\n     *\\n     * - the calling contract must have an ETH balance of at least `value`.\\n     * - the called Solidity function must be `payable`.\\n     */\\n    function functionCallWithValue(address target, bytes memory data, uint256 value) internal returns (bytes memory) {\\n        if (address(this).balance < value) {\\n            revert Errors.InsufficientBalance(address(this).balance, value);\\n        }\\n        bool success = LowLevelCall.callNoReturn(target, value, data);\\n        if (success && (LowLevelCall.returnDataSize() > 0 || target.code.length > 0)) {\\n            return LowLevelCall.returnData();\\n        } else if (success) {\\n            revert AddressEmptyCode(target);\\n        } else if (LowLevelCall.returnDataSize() > 0) {\\n            LowLevelCall.bubbleRevert();\\n        } else {\\n            revert Errors.FailedCall();\\n        }\\n    }\\n\\n    /**\\n     * @dev Same as {xref-Address-functionCall-address-bytes-}[`functionCall`],\\n     * but performing a static call.\\n     */\\n    function functionStaticCall(address target, bytes memory data) internal view returns (bytes memory) {\\n        bool success = LowLevelCall.staticcallNoReturn(target, data);\\n        if (success && (LowLevelCall.returnDataSize() > 0 || target.code.length > 0)) {\\n            return LowLevelCall.returnData();\\n        } else if (success) {\\n            revert AddressEmptyCode(target);\\n        } else if (LowLevelCall.returnDataSize() > 0) {\\n            LowLevelCall.bubbleRevert();\\n        } else {\\n            revert Errors.FailedCall();\\n        }\\n    }\\n\\n    /**\\n     * @dev Same as {xref-Address-functionCall-address-bytes-}[`functionCall`],\\n     * but performing a delegate call.\\n     */\\n    function functionDelegateCall(address target, bytes memory data) internal returns (bytes memory) {\\n        bool success = LowLevelCall.delegatecallNoReturn(target, data);\\n        if (success && (LowLevelCall.returnDataSize() > 0 || target.code.length > 0)) {\\n            return LowLevelCall.returnData();\\n        } else if (success) {\\n            revert AddressEmptyCode(target);\\n        } else if (LowLevelCall.returnDataSize() > 0) {\\n            LowLevelCall.bubbleRevert();\\n        } else {\\n            revert Errors.FailedCall();\\n        }\\n    }\\n\\n    /**\\n     * @dev Tool to verify that a low level call to smart-contract was successful, and reverts if the target\\n     * was not a contract or bubbling up the revert reason (falling back to {Errors.FailedCall}) in case\\n     * of an unsuccessful call.\\n     *\\n     * NOTE: This function is DEPRECATED and may be removed in the next major release.\\n     */\\n    function verifyCallResultFromTarget(\\n        address target,\\n        bool success,\\n        bytes memory returndata\\n    ) internal view returns (bytes memory) {\\n        // only check if target is a contract if the call was successful and the return data is empty\\n        // otherwise we already know that it was a contract\\n        if (success && (returndata.length > 0 || target.code.length > 0)) {\\n            return returndata;\\n        } else if (success) {\\n            revert AddressEmptyCode(target);\\n        } else if (returndata.length > 0) {\\n            LowLevelCall.bubbleRevert(returndata);\\n        } else {\\n            revert Errors.FailedCall();\\n        }\\n    }\\n\\n    /**\\n     * @dev Tool to verify that a low level call was successful, and reverts if it wasn't, either by bubbling the\\n     * revert reason or with a default {Errors.FailedCall} error.\\n     */\\n    function verifyCallResult(bool success, bytes memory returndata) internal pure returns (bytes memory) {\\n        if (success) {\\n            return returndata;\\n        } else if (returndata.length > 0) {\\n            LowLevelCall.bubbleRevert(returndata);\\n        } else {\\n            revert Errors.FailedCall();\\n        }\\n    }\\n}\\n\",\"keccak256\":\"0x0fa9e0d3a859900b5a46f70a03c73adf259603d5e05027a37fe0b45529d85346\",\"license\":\"MIT\"},\"npm/@openzeppelin/contracts@5.5.0/utils/Errors.sol\":{\"content\":\"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.1.0) (utils/Errors.sol)\\n\\npragma solidity ^0.8.20;\\n\\n/**\\n * @dev Collection of common custom errors used in multiple contracts\\n *\\n * IMPORTANT: Backwards compatibility is not guaranteed in future versions of the library.\\n * It is recommended to avoid relying on the error API for critical functionality.\\n *\\n * _Available since v5.1._\\n */\\nlibrary Errors {\\n    /**\\n     * @dev The ETH balance of the account is not enough to perform the operation.\\n     */\\n    error InsufficientBalance(uint256 balance, uint256 needed);\\n\\n    /**\\n     * @dev A call to an address target failed. The target may have reverted.\\n     */\\n    error FailedCall();\\n\\n    /**\\n     * @dev The deployment failed.\\n     */\\n    error FailedDeployment();\\n\\n    /**\\n     * @dev A necessary precompile is missing.\\n     */\\n    error MissingPrecompile(address);\\n}\\n\",\"keccak256\":\"0x6afa713bfd42cf0f7656efa91201007ac465e42049d7de1d50753a373648c123\",\"license\":\"MIT\"},\"npm/@openzeppelin/contracts@5.5.0/utils/LowLevelCall.sol\":{\"content\":\"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.5.0) (utils/LowLevelCall.sol)\\n\\npragma solidity ^0.8.20;\\n\\n/**\\n * @dev Library of low level call functions that implement different calling strategies to deal with the return data.\\n *\\n * WARNING: Using this library requires an advanced understanding of Solidity and how the EVM works. It is recommended\\n * to use the {Address} library instead.\\n */\\nlibrary LowLevelCall {\\n    /// @dev Performs a Solidity function call using a low level `call` and ignoring the return data.\\n    function callNoReturn(address target, bytes memory data) internal returns (bool success) {\\n        return callNoReturn(target, 0, data);\\n    }\\n\\n    /// @dev Same as {callNoReturn}, but allows to specify the value to be sent in the call.\\n    function callNoReturn(address target, uint256 value, bytes memory data) internal returns (bool success) {\\n        assembly (\\\"memory-safe\\\") {\\n            success := call(gas(), target, value, add(data, 0x20), mload(data), 0x00, 0x00)\\n        }\\n    }\\n\\n    /// @dev Performs a Solidity function call using a low level `call` and returns the first 64 bytes of the result\\n    /// in the scratch space of memory. Useful for functions that return a tuple of single-word values.\\n    ///\\n    /// WARNING: Do not assume that the results are zero if `success` is false. Memory can be already allocated\\n    /// and this function doesn't zero it out.\\n    function callReturn64Bytes(\\n        address target,\\n        bytes memory data\\n    ) internal returns (bool success, bytes32 result1, bytes32 result2) {\\n        return callReturn64Bytes(target, 0, data);\\n    }\\n\\n    /// @dev Same as {callReturnBytes32Pair}, but allows to specify the value to be sent in the call.\\n    function callReturn64Bytes(\\n        address target,\\n        uint256 value,\\n        bytes memory data\\n    ) internal returns (bool success, bytes32 result1, bytes32 result2) {\\n        assembly (\\\"memory-safe\\\") {\\n            success := call(gas(), target, value, add(data, 0x20), mload(data), 0x00, 0x40)\\n            result1 := mload(0x00)\\n            result2 := mload(0x20)\\n        }\\n    }\\n\\n    /// @dev Performs a Solidity function call using a low level `staticcall` and ignoring the return data.\\n    function staticcallNoReturn(address target, bytes memory data) internal view returns (bool success) {\\n        assembly (\\\"memory-safe\\\") {\\n            success := staticcall(gas(), target, add(data, 0x20), mload(data), 0x00, 0x00)\\n        }\\n    }\\n\\n    /// @dev Performs a Solidity function call using a low level `staticcall` and returns the first 64 bytes of the result\\n    /// in the scratch space of memory. Useful for functions that return a tuple of single-word values.\\n    ///\\n    /// WARNING: Do not assume that the results are zero if `success` is false. Memory can be already allocated\\n    /// and this function doesn't zero it out.\\n    function staticcallReturn64Bytes(\\n        address target,\\n        bytes memory data\\n    ) internal view returns (bool success, bytes32 result1, bytes32 result2) {\\n        assembly (\\\"memory-safe\\\") {\\n            success := staticcall(gas(), target, add(data, 0x20), mload(data), 0x00, 0x40)\\n            result1 := mload(0x00)\\n            result2 := mload(0x20)\\n        }\\n    }\\n\\n    /// @dev Performs a Solidity function call using a low level `delegatecall` and ignoring the return data.\\n    function delegatecallNoReturn(address target, bytes memory data) internal returns (bool success) {\\n        assembly (\\\"memory-safe\\\") {\\n            success := delegatecall(gas(), target, add(data, 0x20), mload(data), 0x00, 0x00)\\n        }\\n    }\\n\\n    /// @dev Performs a Solidity function call using a low level `delegatecall` and returns the first 64 bytes of the result\\n    /// in the scratch space of memory. Useful for functions that return a tuple of single-word values.\\n    ///\\n    /// WARNING: Do not assume that the results are zero if `success` is false. Memory can be already allocated\\n    /// and this function doesn't zero it out.\\n    function delegatecallReturn64Bytes(\\n        address target,\\n        bytes memory data\\n    ) internal returns (bool success, bytes32 result1, bytes32 result2) {\\n        assembly (\\\"memory-safe\\\") {\\n            success := delegatecall(gas(), target, add(data, 0x20), mload(data), 0x00, 0x40)\\n            result1 := mload(0x00)\\n            result2 := mload(0x20)\\n        }\\n    }\\n\\n    /// @dev Returns the size of the return data buffer.\\n    function returnDataSize() internal pure returns (uint256 size) {\\n        assembly (\\\"memory-safe\\\") {\\n            size := returndatasize()\\n        }\\n    }\\n\\n    /// @dev Returns a buffer containing the return data from the last call.\\n    function returnData() internal pure returns (bytes memory result) {\\n        assembly (\\\"memory-safe\\\") {\\n            result := mload(0x40)\\n            mstore(result, returndatasize())\\n            returndatacopy(add(result, 0x20), 0x00, returndatasize())\\n            mstore(0x40, add(result, add(0x20, returndatasize())))\\n        }\\n    }\\n\\n    /// @dev Revert with the return data from the last call.\\n    function bubbleRevert() internal pure {\\n        assembly (\\\"memory-safe\\\") {\\n            let fmp := mload(0x40)\\n            returndatacopy(fmp, 0x00, returndatasize())\\n            revert(fmp, returndatasize())\\n        }\\n    }\\n\\n    function bubbleRevert(bytes memory returndata) internal pure {\\n        assembly (\\\"memory-safe\\\") {\\n            revert(add(returndata, 0x20), mload(returndata))\\n        }\\n    }\\n}\\n\",\"keccak256\":\"0x5b4802a4352474792df3107e961d1cc593e47b820c14f69d3505cb28f5a6a583\",\"license\":\"MIT\"},\"npm/@openzeppelin/contracts@5.5.0/utils/StorageSlot.sol\":{\"content\":\"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.1.0) (utils/StorageSlot.sol)\\n// This file was procedurally generated from scripts/generate/templates/StorageSlot.js.\\n\\npragma solidity ^0.8.20;\\n\\n/**\\n * @dev Library for reading and writing primitive types to specific storage slots.\\n *\\n * Storage slots are often used to avoid storage conflict when dealing with upgradeable contracts.\\n * This library helps with reading and writing to such slots without the need for inline assembly.\\n *\\n * The functions in this library return Slot structs that contain a `value` member that can be used to read or write.\\n *\\n * Example usage to set ERC-1967 implementation slot:\\n * ```solidity\\n * contract ERC1967 {\\n *     // Define the slot. Alternatively, use the SlotDerivation library to derive the slot.\\n *     bytes32 internal constant _IMPLEMENTATION_SLOT = 0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc;\\n *\\n *     function _getImplementation() internal view returns (address) {\\n *         return StorageSlot.getAddressSlot(_IMPLEMENTATION_SLOT).value;\\n *     }\\n *\\n *     function _setImplementation(address newImplementation) internal {\\n *         require(newImplementation.code.length > 0);\\n *         StorageSlot.getAddressSlot(_IMPLEMENTATION_SLOT).value = newImplementation;\\n *     }\\n * }\\n * ```\\n *\\n * TIP: Consider using this library along with {SlotDerivation}.\\n */\\nlibrary StorageSlot {\\n    struct AddressSlot {\\n        address value;\\n    }\\n\\n    struct BooleanSlot {\\n        bool value;\\n    }\\n\\n    struct Bytes32Slot {\\n        bytes32 value;\\n    }\\n\\n    struct Uint256Slot {\\n        uint256 value;\\n    }\\n\\n    struct Int256Slot {\\n        int256 value;\\n    }\\n\\n    struct StringSlot {\\n        string value;\\n    }\\n\\n    struct BytesSlot {\\n        bytes value;\\n    }\\n\\n    /**\\n     * @dev Returns an `AddressSlot` with member `value` located at `slot`.\\n     */\\n    function getAddressSlot(bytes32 slot) internal pure returns (AddressSlot storage r) {\\n        assembly (\\\"memory-safe\\\") {\\n            r.slot := slot\\n        }\\n    }\\n\\n    /**\\n     * @dev Returns a `BooleanSlot` with member `value` located at `slot`.\\n     */\\n    function getBooleanSlot(bytes32 slot) internal pure returns (BooleanSlot storage r) {\\n        assembly (\\\"memory-safe\\\") {\\n            r.slot := slot\\n        }\\n    }\\n\\n    /**\\n     * @dev Returns a `Bytes32Slot` with member `value` located at `slot`.\\n     */\\n    function getBytes32Slot(bytes32 slot) internal pure returns (Bytes32Slot storage r) {\\n        assembly (\\\"memory-safe\\\") {\\n            r.slot := slot\\n        }\\n    }\\n\\n    /**\\n     * @dev Returns a `Uint256Slot` with member `value` located at `slot`.\\n     */\\n    function getUint256Slot(bytes32 slot) internal pure returns (Uint256Slot storage r) {\\n        assembly (\\\"memory-safe\\\") {\\n            r.slot := slot\\n        }\\n    }\\n\\n    /**\\n     * @dev Returns a `Int256Slot` with member `value` located at `slot`.\\n     */\\n    function getInt256Slot(bytes32 slot) internal pure returns (Int256Slot storage r) {\\n        assembly (\\\"memory-safe\\\") {\\n            r.slot := slot\\n        }\\n    }\\n\\n    /**\\n     * @dev Returns a `StringSlot` with member `value` located at `slot`.\\n     */\\n    function getStringSlot(bytes32 slot) internal pure returns (StringSlot storage r) {\\n        assembly (\\\"memory-safe\\\") {\\n            r.slot := slot\\n        }\\n    }\\n\\n    /**\\n     * @dev Returns an `StringSlot` representation of the string storage pointer `store`.\\n     */\\n    function getStringSlot(string storage store) internal pure returns (StringSlot storage r) {\\n        assembly (\\\"memory-safe\\\") {\\n            r.slot := store.slot\\n        }\\n    }\\n\\n    /**\\n     * @dev Returns a `BytesSlot` with member `value` located at `slot`.\\n     */\\n    function getBytesSlot(bytes32 slot) internal pure returns (BytesSlot storage r) {\\n        assembly (\\\"memory-safe\\\") {\\n            r.slot := slot\\n        }\\n    }\\n\\n    /**\\n     * @dev Returns an `BytesSlot` representation of the bytes storage pointer `store`.\\n     */\\n    function getBytesSlot(bytes storage store) internal pure returns (BytesSlot storage r) {\\n        assembly (\\\"memory-safe\\\") {\\n            r.slot := store.slot\\n        }\\n    }\\n}\\n\",\"keccak256\":\"0xcf74f855663ce2ae00ed8352666b7935f6cddea2932fdf2c3ecd30a9b1cd0e97\",\"license\":\"MIT\"},\"project/contracts/EmptyUpgradeable.sol\":{\"content\":\"// SPDX-License-Identifier: UNLICENSED\\npragma solidity ^0.8.30;\\n\\nimport {UUPSUpgradeable} from \\\"@openzeppelin/contracts/proxy/utils/UUPSUpgradeable.sol\\\";\\nimport {Initializable} from \\\"@openzeppelin/contracts/proxy/utils/Initializable.sol\\\";\\nimport {ERC1967Utils} from \\\"@openzeppelin/contracts/proxy/ERC1967/ERC1967Utils.sol\\\";\\nimport {StorageSlot} from \\\"@openzeppelin/contracts/utils/StorageSlot.sol\\\";\\n\\ninterface IEmptyUpgradeable {\\n    function getAdmin() external view returns (address);\\n}\\n\\ncontract EmptyUpgradeable is UUPSUpgradeable, Initializable {\\n    bytes32 private constant _ADMIN_STORAGE_LOCATION =\\n    0x509783e1a58a9e90733726afb25902abc2d9ea28bcce5532c5734dc1dbfbf700;\\n\\n    modifier onlyAdmin() {\\n        _onlyAdmin();\\n        _;\\n    }\\n\\n    /// @custom:oz-upgrades-unsafe-allow constructor\\n    constructor() {\\n        StorageSlot.getAddressSlot(_ADMIN_STORAGE_LOCATION).value = msg.sender;\\n        _disableInitializers();\\n    }\\n\\n    function initialize() public initializer onlyAdmin {\\n    }\\n\\n    function _authorizeUpgrade(address newImplementation) internal override onlyAdmin {}\\n\\n    function getAdmin() public view returns (address) {\\n        return StorageSlot.getAddressSlot(_ADMIN_STORAGE_LOCATION).value;\\n    }\\n\\n    function _onlyAdmin() internal view {\\n        require(\\n            getAdmin() == msg.sender || IEmptyUpgradeable(ERC1967Utils.getImplementation()).getAdmin() == msg.sender,\\n            \\\"EmptyUpgradeable: not admin\\\"\\n        );\\n    }\\n}\\n\",\"keccak256\":\"0xe191017d0079b4a12f53de70a4bc166e12719115b66c92100964ce0f37d657d4\",\"license\":\"UNLICENSED\"}},\"version\":1}",
  "storageLayout": {
    "storage": [],
    "types": null
  },
  "userdoc": {
    "kind": "user",
    "methods": {},
    "version": 1
  }
});