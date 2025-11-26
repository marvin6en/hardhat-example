export const Artifact_ERC1967Proxy = /** @type {const} **/ ({
  "contractName": "ERC1967Proxy",
  "sourceName": "@openzeppelin/contracts/proxy/ERC1967/ERC1967Proxy.sol",
  "abi": [
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "implementation",
          "type": "address"
        },
        {
          "internalType": "bytes",
          "name": "_data",
          "type": "bytes"
        }
      ],
      "stateMutability": "payable",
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
      "stateMutability": "payable",
      "type": "fallback"
    }
  ],
  "bytecode": "0x608060405260405161062f38038061062f833981810160405281019061002591906104cd565b610035828261003c60201b60201c565b505061054f565b61004b826100c060201b60201c565b8173ffffffffffffffffffffffffffffffffffffffff167fbc7cd75a20ee27fd9adebab32041f755214dbc6bffa90cc0225b39da2e5c2d3b60405160405180910390a25f815111156100ad576100a7828261018f60201b60201c565b506100bc565b6100bb61029e60201b60201c565b5b5050565b5f8173ffffffffffffffffffffffffffffffffffffffff163b0361011b57806040517f4c9c8ce30000000000000000000000000000000000000000000000000000000081526004016101129190610536565b60405180910390fd5b8061014d7f360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc5f1b6102da60201b60201c565b5f015f6101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff16021790555050565b60605f6101a284846102e360201b60201c565b90508080156101de57505f6101bb6102f760201b60201c565b11806101dd57505f8473ffffffffffffffffffffffffffffffffffffffff163b115b5b156101f9576101f16102fe60201b60201c565b915050610298565b801561023c57836040517f9996b3150000000000000000000000000000000000000000000000000000000081526004016102339190610536565b60405180910390fd5b5f61024b6102f760201b60201c565b11156102645761025f61031b60201b60201c565b610296565b6040517fd6bda27500000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b505b92915050565b5f3411156102d8576040517fb398979f00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b565b5f819050919050565b5f5f5f835160208501865af4905092915050565b5f3d905090565b606060405190503d81523d5f602083013e3d602001810160405290565b6040513d5f823e3d81fd5b5f604051905090565b5f5ffd5b5f5ffd5b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f61036082610337565b9050919050565b61037081610356565b811461037a575f5ffd5b50565b5f8151905061038b81610367565b92915050565b5f5ffd5b5f5ffd5b5f601f19601f8301169050919050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52604160045260245ffd5b6103df82610399565b810181811067ffffffffffffffff821117156103fe576103fd6103a9565b5b80604052505050565b5f610410610326565b905061041c82826103d6565b919050565b5f67ffffffffffffffff82111561043b5761043a6103a9565b5b61044482610399565b9050602081019050919050565b8281835e5f83830152505050565b5f61047161046c84610421565b610407565b90508281526020810184848401111561048d5761048c610395565b5b610498848285610451565b509392505050565b5f82601f8301126104b4576104b3610391565b5b81516104c484826020860161045f565b91505092915050565b5f5f604083850312156104e3576104e261032f565b5b5f6104f08582860161037d565b925050602083015167ffffffffffffffff81111561051157610510610333565b5b61051d858286016104a0565b9150509250929050565b61053081610356565b82525050565b5f6020820190506105495f830184610527565b92915050565b60d48061055b5f395ff3fe6080604052600a600c565b005b60186014601a565b6026565b565b5f60216044565b905090565b365f5f375f5f365f845af43d5f5f3e805f81146040573d5ff35b3d5ffd5b5f606e7f360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc5f1b6095565b5f015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff16905090565b5f81905091905056fea26469706673582212208de6373c99e9ec49aa56a5eedfa2fa01d085b8417fd1bb5754ac3f695593519764736f6c634300081e0033",
  "deployedBytecode": "0x6080604052600a600c565b005b60186014601a565b6026565b565b5f60216044565b905090565b365f5f375f5f365f845af43d5f5f3e805f81146040573d5ff35b3d5ffd5b5f606e7f360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc5f1b6095565b5f015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff16905090565b5f81905091905056fea26469706673582212208de6373c99e9ec49aa56a5eedfa2fa01d085b8417fd1bb5754ac3f695593519764736f6c634300081e0033",
  "linkReferences": {},
  "deployedLinkReferences": {},
  "immutableReferences": {},
  "inputSourceName": "npm/@openzeppelin/contracts@5.5.0/proxy/ERC1967/ERC1967Proxy.sol",
  "devdoc": {
    "details": "This contract implements an upgradeable proxy. It is upgradeable because calls are delegated to an implementation address that can be changed. This address is stored in storage in the location specified by https://eips.ethereum.org/EIPS/eip-1967[ERC-1967], so that it doesn't conflict with the storage layout of the implementation behind the proxy.",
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
      ]
    },
    "events": {
      "Upgraded(address)": {
        "details": "Emitted when the implementation is upgraded."
      }
    },
    "kind": "dev",
    "methods": {
      "constructor": {
        "details": "Initializes the upgradeable proxy with an initial implementation specified by `implementation`. If `_data` is nonempty, it's used as data in a delegate call to `implementation`. This will typically be an encoded function call, and allows initializing the storage of the proxy like a Solidity constructor. Requirements: - If `data` is empty, `msg.value` must be zero."
      }
    },
    "version": 1
  },
  "evm": {
    "bytecode": {
      "functionDebugData": {
        "@_45": {
          "entryPoint": null,
          "id": 45,
          "parameterSlots": 2,
          "returnSlots": 0
        },
        "@_checkNonPayable_351": {
          "entryPoint": 670,
          "id": 351,
          "parameterSlots": 0,
          "returnSlots": 0
        },
        "@_setImplementation_131": {
          "entryPoint": 192,
          "id": 131,
          "parameterSlots": 1,
          "returnSlots": 0
        },
        "@bubbleRevert_961": {
          "entryPoint": 795,
          "id": 961,
          "parameterSlots": 0,
          "returnSlots": 0
        },
        "@delegatecallNoReturn_923": {
          "entryPoint": 739,
          "id": 923,
          "parameterSlots": 2,
          "returnSlots": 1
        },
        "@functionDelegateCall_698": {
          "entryPoint": 399,
          "id": 698,
          "parameterSlots": 2,
          "returnSlots": 1
        },
        "@getAddressSlot_1004": {
          "entryPoint": 730,
          "id": 1004,
          "parameterSlots": 1,
          "returnSlots": 1
        },
        "@returnDataSize_947": {
          "entryPoint": 759,
          "id": 947,
          "parameterSlots": 0,
          "returnSlots": 1
        },
        "@returnData_955": {
          "entryPoint": 766,
          "id": 955,
          "parameterSlots": 0,
          "returnSlots": 1
        },
        "@upgradeToAndCall_167": {
          "entryPoint": 60,
          "id": 167,
          "parameterSlots": 2,
          "returnSlots": 0
        },
        "abi_decode_available_length_t_bytes_memory_ptr_fromMemory": {
          "entryPoint": 1119,
          "id": null,
          "parameterSlots": 3,
          "returnSlots": 1
        },
        "abi_decode_t_address_fromMemory": {
          "entryPoint": 893,
          "id": null,
          "parameterSlots": 2,
          "returnSlots": 1
        },
        "abi_decode_t_bytes_memory_ptr_fromMemory": {
          "entryPoint": 1184,
          "id": null,
          "parameterSlots": 2,
          "returnSlots": 1
        },
        "abi_decode_tuple_t_addresst_bytes_memory_ptr_fromMemory": {
          "entryPoint": 1229,
          "id": null,
          "parameterSlots": 2,
          "returnSlots": 2
        },
        "abi_encode_t_address_to_t_address_fromStack": {
          "entryPoint": 1319,
          "id": null,
          "parameterSlots": 2,
          "returnSlots": 0
        },
        "abi_encode_tuple_t_address__to_t_address__fromStack_reversed": {
          "entryPoint": 1334,
          "id": null,
          "parameterSlots": 2,
          "returnSlots": 1
        },
        "allocate_memory": {
          "entryPoint": 1031,
          "id": null,
          "parameterSlots": 1,
          "returnSlots": 1
        },
        "allocate_unbounded": {
          "entryPoint": 806,
          "id": null,
          "parameterSlots": 0,
          "returnSlots": 1
        },
        "array_allocation_size_t_bytes_memory_ptr": {
          "entryPoint": 1057,
          "id": null,
          "parameterSlots": 1,
          "returnSlots": 1
        },
        "cleanup_t_address": {
          "entryPoint": 854,
          "id": null,
          "parameterSlots": 1,
          "returnSlots": 1
        },
        "cleanup_t_uint160": {
          "entryPoint": 823,
          "id": null,
          "parameterSlots": 1,
          "returnSlots": 1
        },
        "copy_memory_to_memory_with_cleanup": {
          "entryPoint": 1105,
          "id": null,
          "parameterSlots": 3,
          "returnSlots": 0
        },
        "finalize_allocation": {
          "entryPoint": 982,
          "id": null,
          "parameterSlots": 2,
          "returnSlots": 0
        },
        "panic_error_0x41": {
          "entryPoint": 937,
          "id": null,
          "parameterSlots": 0,
          "returnSlots": 0
        },
        "revert_error_1b9f4a0a5773e33b91aa01db23bf8c55fce1411167c872835e7fa00a4f17d46d": {
          "entryPoint": 913,
          "id": null,
          "parameterSlots": 0,
          "returnSlots": 0
        },
        "revert_error_987264b3b1d58a9c7f8255e93e81c77d86d6299019c33110a076957a3e06e2ae": {
          "entryPoint": 917,
          "id": null,
          "parameterSlots": 0,
          "returnSlots": 0
        },
        "revert_error_c1322bf8034eace5e0b5c7295db60986aa89aae5e0ea0873e4689e076861a5db": {
          "entryPoint": 819,
          "id": null,
          "parameterSlots": 0,
          "returnSlots": 0
        },
        "revert_error_dbdddcbe895c83990c08b3492a0e83918d802a52331272ac6fdb6a7c4aea3b1b": {
          "entryPoint": 815,
          "id": null,
          "parameterSlots": 0,
          "returnSlots": 0
        },
        "round_up_to_mul_of_32": {
          "entryPoint": 921,
          "id": null,
          "parameterSlots": 1,
          "returnSlots": 1
        },
        "validator_revert_t_address": {
          "entryPoint": 871,
          "id": null,
          "parameterSlots": 1,
          "returnSlots": 0
        }
      },
      "generatedSources": [
        {
          "ast": {
            "nativeSrc": "0:4108:9",
            "nodeType": "YulBlock",
            "src": "0:4108:9",
            "statements": [
              {
                "body": {
                  "nativeSrc": "47:35:9",
                  "nodeType": "YulBlock",
                  "src": "47:35:9",
                  "statements": [
                    {
                      "nativeSrc": "57:19:9",
                      "nodeType": "YulAssignment",
                      "src": "57:19:9",
                      "value": {
                        "arguments": [
                          {
                            "kind": "number",
                            "nativeSrc": "73:2:9",
                            "nodeType": "YulLiteral",
                            "src": "73:2:9",
                            "type": "",
                            "value": "64"
                          }
                        ],
                        "functionName": {
                          "name": "mload",
                          "nativeSrc": "67:5:9",
                          "nodeType": "YulIdentifier",
                          "src": "67:5:9"
                        },
                        "nativeSrc": "67:9:9",
                        "nodeType": "YulFunctionCall",
                        "src": "67:9:9"
                      },
                      "variableNames": [
                        {
                          "name": "memPtr",
                          "nativeSrc": "57:6:9",
                          "nodeType": "YulIdentifier",
                          "src": "57:6:9"
                        }
                      ]
                    }
                  ]
                },
                "name": "allocate_unbounded",
                "nativeSrc": "7:75:9",
                "nodeType": "YulFunctionDefinition",
                "returnVariables": [
                  {
                    "name": "memPtr",
                    "nativeSrc": "40:6:9",
                    "nodeType": "YulTypedName",
                    "src": "40:6:9",
                    "type": ""
                  }
                ],
                "src": "7:75:9"
              },
              {
                "body": {
                  "nativeSrc": "177:28:9",
                  "nodeType": "YulBlock",
                  "src": "177:28:9",
                  "statements": [
                    {
                      "expression": {
                        "arguments": [
                          {
                            "kind": "number",
                            "nativeSrc": "194:1:9",
                            "nodeType": "YulLiteral",
                            "src": "194:1:9",
                            "type": "",
                            "value": "0"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "197:1:9",
                            "nodeType": "YulLiteral",
                            "src": "197:1:9",
                            "type": "",
                            "value": "0"
                          }
                        ],
                        "functionName": {
                          "name": "revert",
                          "nativeSrc": "187:6:9",
                          "nodeType": "YulIdentifier",
                          "src": "187:6:9"
                        },
                        "nativeSrc": "187:12:9",
                        "nodeType": "YulFunctionCall",
                        "src": "187:12:9"
                      },
                      "nativeSrc": "187:12:9",
                      "nodeType": "YulExpressionStatement",
                      "src": "187:12:9"
                    }
                  ]
                },
                "name": "revert_error_dbdddcbe895c83990c08b3492a0e83918d802a52331272ac6fdb6a7c4aea3b1b",
                "nativeSrc": "88:117:9",
                "nodeType": "YulFunctionDefinition",
                "src": "88:117:9"
              },
              {
                "body": {
                  "nativeSrc": "300:28:9",
                  "nodeType": "YulBlock",
                  "src": "300:28:9",
                  "statements": [
                    {
                      "expression": {
                        "arguments": [
                          {
                            "kind": "number",
                            "nativeSrc": "317:1:9",
                            "nodeType": "YulLiteral",
                            "src": "317:1:9",
                            "type": "",
                            "value": "0"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "320:1:9",
                            "nodeType": "YulLiteral",
                            "src": "320:1:9",
                            "type": "",
                            "value": "0"
                          }
                        ],
                        "functionName": {
                          "name": "revert",
                          "nativeSrc": "310:6:9",
                          "nodeType": "YulIdentifier",
                          "src": "310:6:9"
                        },
                        "nativeSrc": "310:12:9",
                        "nodeType": "YulFunctionCall",
                        "src": "310:12:9"
                      },
                      "nativeSrc": "310:12:9",
                      "nodeType": "YulExpressionStatement",
                      "src": "310:12:9"
                    }
                  ]
                },
                "name": "revert_error_c1322bf8034eace5e0b5c7295db60986aa89aae5e0ea0873e4689e076861a5db",
                "nativeSrc": "211:117:9",
                "nodeType": "YulFunctionDefinition",
                "src": "211:117:9"
              },
              {
                "body": {
                  "nativeSrc": "379:81:9",
                  "nodeType": "YulBlock",
                  "src": "379:81:9",
                  "statements": [
                    {
                      "nativeSrc": "389:65:9",
                      "nodeType": "YulAssignment",
                      "src": "389:65:9",
                      "value": {
                        "arguments": [
                          {
                            "name": "value",
                            "nativeSrc": "404:5:9",
                            "nodeType": "YulIdentifier",
                            "src": "404:5:9"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "411:42:9",
                            "nodeType": "YulLiteral",
                            "src": "411:42:9",
                            "type": "",
                            "value": "0xffffffffffffffffffffffffffffffffffffffff"
                          }
                        ],
                        "functionName": {
                          "name": "and",
                          "nativeSrc": "400:3:9",
                          "nodeType": "YulIdentifier",
                          "src": "400:3:9"
                        },
                        "nativeSrc": "400:54:9",
                        "nodeType": "YulFunctionCall",
                        "src": "400:54:9"
                      },
                      "variableNames": [
                        {
                          "name": "cleaned",
                          "nativeSrc": "389:7:9",
                          "nodeType": "YulIdentifier",
                          "src": "389:7:9"
                        }
                      ]
                    }
                  ]
                },
                "name": "cleanup_t_uint160",
                "nativeSrc": "334:126:9",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "value",
                    "nativeSrc": "361:5:9",
                    "nodeType": "YulTypedName",
                    "src": "361:5:9",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "cleaned",
                    "nativeSrc": "371:7:9",
                    "nodeType": "YulTypedName",
                    "src": "371:7:9",
                    "type": ""
                  }
                ],
                "src": "334:126:9"
              },
              {
                "body": {
                  "nativeSrc": "511:51:9",
                  "nodeType": "YulBlock",
                  "src": "511:51:9",
                  "statements": [
                    {
                      "nativeSrc": "521:35:9",
                      "nodeType": "YulAssignment",
                      "src": "521:35:9",
                      "value": {
                        "arguments": [
                          {
                            "name": "value",
                            "nativeSrc": "550:5:9",
                            "nodeType": "YulIdentifier",
                            "src": "550:5:9"
                          }
                        ],
                        "functionName": {
                          "name": "cleanup_t_uint160",
                          "nativeSrc": "532:17:9",
                          "nodeType": "YulIdentifier",
                          "src": "532:17:9"
                        },
                        "nativeSrc": "532:24:9",
                        "nodeType": "YulFunctionCall",
                        "src": "532:24:9"
                      },
                      "variableNames": [
                        {
                          "name": "cleaned",
                          "nativeSrc": "521:7:9",
                          "nodeType": "YulIdentifier",
                          "src": "521:7:9"
                        }
                      ]
                    }
                  ]
                },
                "name": "cleanup_t_address",
                "nativeSrc": "466:96:9",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "value",
                    "nativeSrc": "493:5:9",
                    "nodeType": "YulTypedName",
                    "src": "493:5:9",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "cleaned",
                    "nativeSrc": "503:7:9",
                    "nodeType": "YulTypedName",
                    "src": "503:7:9",
                    "type": ""
                  }
                ],
                "src": "466:96:9"
              },
              {
                "body": {
                  "nativeSrc": "611:79:9",
                  "nodeType": "YulBlock",
                  "src": "611:79:9",
                  "statements": [
                    {
                      "body": {
                        "nativeSrc": "668:16:9",
                        "nodeType": "YulBlock",
                        "src": "668:16:9",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [
                                {
                                  "kind": "number",
                                  "nativeSrc": "677:1:9",
                                  "nodeType": "YulLiteral",
                                  "src": "677:1:9",
                                  "type": "",
                                  "value": "0"
                                },
                                {
                                  "kind": "number",
                                  "nativeSrc": "680:1:9",
                                  "nodeType": "YulLiteral",
                                  "src": "680:1:9",
                                  "type": "",
                                  "value": "0"
                                }
                              ],
                              "functionName": {
                                "name": "revert",
                                "nativeSrc": "670:6:9",
                                "nodeType": "YulIdentifier",
                                "src": "670:6:9"
                              },
                              "nativeSrc": "670:12:9",
                              "nodeType": "YulFunctionCall",
                              "src": "670:12:9"
                            },
                            "nativeSrc": "670:12:9",
                            "nodeType": "YulExpressionStatement",
                            "src": "670:12:9"
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "value",
                                "nativeSrc": "634:5:9",
                                "nodeType": "YulIdentifier",
                                "src": "634:5:9"
                              },
                              {
                                "arguments": [
                                  {
                                    "name": "value",
                                    "nativeSrc": "659:5:9",
                                    "nodeType": "YulIdentifier",
                                    "src": "659:5:9"
                                  }
                                ],
                                "functionName": {
                                  "name": "cleanup_t_address",
                                  "nativeSrc": "641:17:9",
                                  "nodeType": "YulIdentifier",
                                  "src": "641:17:9"
                                },
                                "nativeSrc": "641:24:9",
                                "nodeType": "YulFunctionCall",
                                "src": "641:24:9"
                              }
                            ],
                            "functionName": {
                              "name": "eq",
                              "nativeSrc": "631:2:9",
                              "nodeType": "YulIdentifier",
                              "src": "631:2:9"
                            },
                            "nativeSrc": "631:35:9",
                            "nodeType": "YulFunctionCall",
                            "src": "631:35:9"
                          }
                        ],
                        "functionName": {
                          "name": "iszero",
                          "nativeSrc": "624:6:9",
                          "nodeType": "YulIdentifier",
                          "src": "624:6:9"
                        },
                        "nativeSrc": "624:43:9",
                        "nodeType": "YulFunctionCall",
                        "src": "624:43:9"
                      },
                      "nativeSrc": "621:63:9",
                      "nodeType": "YulIf",
                      "src": "621:63:9"
                    }
                  ]
                },
                "name": "validator_revert_t_address",
                "nativeSrc": "568:122:9",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "value",
                    "nativeSrc": "604:5:9",
                    "nodeType": "YulTypedName",
                    "src": "604:5:9",
                    "type": ""
                  }
                ],
                "src": "568:122:9"
              },
              {
                "body": {
                  "nativeSrc": "759:80:9",
                  "nodeType": "YulBlock",
                  "src": "759:80:9",
                  "statements": [
                    {
                      "nativeSrc": "769:22:9",
                      "nodeType": "YulAssignment",
                      "src": "769:22:9",
                      "value": {
                        "arguments": [
                          {
                            "name": "offset",
                            "nativeSrc": "784:6:9",
                            "nodeType": "YulIdentifier",
                            "src": "784:6:9"
                          }
                        ],
                        "functionName": {
                          "name": "mload",
                          "nativeSrc": "778:5:9",
                          "nodeType": "YulIdentifier",
                          "src": "778:5:9"
                        },
                        "nativeSrc": "778:13:9",
                        "nodeType": "YulFunctionCall",
                        "src": "778:13:9"
                      },
                      "variableNames": [
                        {
                          "name": "value",
                          "nativeSrc": "769:5:9",
                          "nodeType": "YulIdentifier",
                          "src": "769:5:9"
                        }
                      ]
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "value",
                            "nativeSrc": "827:5:9",
                            "nodeType": "YulIdentifier",
                            "src": "827:5:9"
                          }
                        ],
                        "functionName": {
                          "name": "validator_revert_t_address",
                          "nativeSrc": "800:26:9",
                          "nodeType": "YulIdentifier",
                          "src": "800:26:9"
                        },
                        "nativeSrc": "800:33:9",
                        "nodeType": "YulFunctionCall",
                        "src": "800:33:9"
                      },
                      "nativeSrc": "800:33:9",
                      "nodeType": "YulExpressionStatement",
                      "src": "800:33:9"
                    }
                  ]
                },
                "name": "abi_decode_t_address_fromMemory",
                "nativeSrc": "696:143:9",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "offset",
                    "nativeSrc": "737:6:9",
                    "nodeType": "YulTypedName",
                    "src": "737:6:9",
                    "type": ""
                  },
                  {
                    "name": "end",
                    "nativeSrc": "745:3:9",
                    "nodeType": "YulTypedName",
                    "src": "745:3:9",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "value",
                    "nativeSrc": "753:5:9",
                    "nodeType": "YulTypedName",
                    "src": "753:5:9",
                    "type": ""
                  }
                ],
                "src": "696:143:9"
              },
              {
                "body": {
                  "nativeSrc": "934:28:9",
                  "nodeType": "YulBlock",
                  "src": "934:28:9",
                  "statements": [
                    {
                      "expression": {
                        "arguments": [
                          {
                            "kind": "number",
                            "nativeSrc": "951:1:9",
                            "nodeType": "YulLiteral",
                            "src": "951:1:9",
                            "type": "",
                            "value": "0"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "954:1:9",
                            "nodeType": "YulLiteral",
                            "src": "954:1:9",
                            "type": "",
                            "value": "0"
                          }
                        ],
                        "functionName": {
                          "name": "revert",
                          "nativeSrc": "944:6:9",
                          "nodeType": "YulIdentifier",
                          "src": "944:6:9"
                        },
                        "nativeSrc": "944:12:9",
                        "nodeType": "YulFunctionCall",
                        "src": "944:12:9"
                      },
                      "nativeSrc": "944:12:9",
                      "nodeType": "YulExpressionStatement",
                      "src": "944:12:9"
                    }
                  ]
                },
                "name": "revert_error_1b9f4a0a5773e33b91aa01db23bf8c55fce1411167c872835e7fa00a4f17d46d",
                "nativeSrc": "845:117:9",
                "nodeType": "YulFunctionDefinition",
                "src": "845:117:9"
              },
              {
                "body": {
                  "nativeSrc": "1057:28:9",
                  "nodeType": "YulBlock",
                  "src": "1057:28:9",
                  "statements": [
                    {
                      "expression": {
                        "arguments": [
                          {
                            "kind": "number",
                            "nativeSrc": "1074:1:9",
                            "nodeType": "YulLiteral",
                            "src": "1074:1:9",
                            "type": "",
                            "value": "0"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "1077:1:9",
                            "nodeType": "YulLiteral",
                            "src": "1077:1:9",
                            "type": "",
                            "value": "0"
                          }
                        ],
                        "functionName": {
                          "name": "revert",
                          "nativeSrc": "1067:6:9",
                          "nodeType": "YulIdentifier",
                          "src": "1067:6:9"
                        },
                        "nativeSrc": "1067:12:9",
                        "nodeType": "YulFunctionCall",
                        "src": "1067:12:9"
                      },
                      "nativeSrc": "1067:12:9",
                      "nodeType": "YulExpressionStatement",
                      "src": "1067:12:9"
                    }
                  ]
                },
                "name": "revert_error_987264b3b1d58a9c7f8255e93e81c77d86d6299019c33110a076957a3e06e2ae",
                "nativeSrc": "968:117:9",
                "nodeType": "YulFunctionDefinition",
                "src": "968:117:9"
              },
              {
                "body": {
                  "nativeSrc": "1139:54:9",
                  "nodeType": "YulBlock",
                  "src": "1139:54:9",
                  "statements": [
                    {
                      "nativeSrc": "1149:38:9",
                      "nodeType": "YulAssignment",
                      "src": "1149:38:9",
                      "value": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "value",
                                "nativeSrc": "1167:5:9",
                                "nodeType": "YulIdentifier",
                                "src": "1167:5:9"
                              },
                              {
                                "kind": "number",
                                "nativeSrc": "1174:2:9",
                                "nodeType": "YulLiteral",
                                "src": "1174:2:9",
                                "type": "",
                                "value": "31"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nativeSrc": "1163:3:9",
                              "nodeType": "YulIdentifier",
                              "src": "1163:3:9"
                            },
                            "nativeSrc": "1163:14:9",
                            "nodeType": "YulFunctionCall",
                            "src": "1163:14:9"
                          },
                          {
                            "arguments": [
                              {
                                "kind": "number",
                                "nativeSrc": "1183:2:9",
                                "nodeType": "YulLiteral",
                                "src": "1183:2:9",
                                "type": "",
                                "value": "31"
                              }
                            ],
                            "functionName": {
                              "name": "not",
                              "nativeSrc": "1179:3:9",
                              "nodeType": "YulIdentifier",
                              "src": "1179:3:9"
                            },
                            "nativeSrc": "1179:7:9",
                            "nodeType": "YulFunctionCall",
                            "src": "1179:7:9"
                          }
                        ],
                        "functionName": {
                          "name": "and",
                          "nativeSrc": "1159:3:9",
                          "nodeType": "YulIdentifier",
                          "src": "1159:3:9"
                        },
                        "nativeSrc": "1159:28:9",
                        "nodeType": "YulFunctionCall",
                        "src": "1159:28:9"
                      },
                      "variableNames": [
                        {
                          "name": "result",
                          "nativeSrc": "1149:6:9",
                          "nodeType": "YulIdentifier",
                          "src": "1149:6:9"
                        }
                      ]
                    }
                  ]
                },
                "name": "round_up_to_mul_of_32",
                "nativeSrc": "1091:102:9",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "value",
                    "nativeSrc": "1122:5:9",
                    "nodeType": "YulTypedName",
                    "src": "1122:5:9",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "result",
                    "nativeSrc": "1132:6:9",
                    "nodeType": "YulTypedName",
                    "src": "1132:6:9",
                    "type": ""
                  }
                ],
                "src": "1091:102:9"
              },
              {
                "body": {
                  "nativeSrc": "1227:152:9",
                  "nodeType": "YulBlock",
                  "src": "1227:152:9",
                  "statements": [
                    {
                      "expression": {
                        "arguments": [
                          {
                            "kind": "number",
                            "nativeSrc": "1244:1:9",
                            "nodeType": "YulLiteral",
                            "src": "1244:1:9",
                            "type": "",
                            "value": "0"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "1247:77:9",
                            "nodeType": "YulLiteral",
                            "src": "1247:77:9",
                            "type": "",
                            "value": "35408467139433450592217433187231851964531694900788300625387963629091585785856"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nativeSrc": "1237:6:9",
                          "nodeType": "YulIdentifier",
                          "src": "1237:6:9"
                        },
                        "nativeSrc": "1237:88:9",
                        "nodeType": "YulFunctionCall",
                        "src": "1237:88:9"
                      },
                      "nativeSrc": "1237:88:9",
                      "nodeType": "YulExpressionStatement",
                      "src": "1237:88:9"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "kind": "number",
                            "nativeSrc": "1341:1:9",
                            "nodeType": "YulLiteral",
                            "src": "1341:1:9",
                            "type": "",
                            "value": "4"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "1344:4:9",
                            "nodeType": "YulLiteral",
                            "src": "1344:4:9",
                            "type": "",
                            "value": "0x41"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nativeSrc": "1334:6:9",
                          "nodeType": "YulIdentifier",
                          "src": "1334:6:9"
                        },
                        "nativeSrc": "1334:15:9",
                        "nodeType": "YulFunctionCall",
                        "src": "1334:15:9"
                      },
                      "nativeSrc": "1334:15:9",
                      "nodeType": "YulExpressionStatement",
                      "src": "1334:15:9"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "kind": "number",
                            "nativeSrc": "1365:1:9",
                            "nodeType": "YulLiteral",
                            "src": "1365:1:9",
                            "type": "",
                            "value": "0"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "1368:4:9",
                            "nodeType": "YulLiteral",
                            "src": "1368:4:9",
                            "type": "",
                            "value": "0x24"
                          }
                        ],
                        "functionName": {
                          "name": "revert",
                          "nativeSrc": "1358:6:9",
                          "nodeType": "YulIdentifier",
                          "src": "1358:6:9"
                        },
                        "nativeSrc": "1358:15:9",
                        "nodeType": "YulFunctionCall",
                        "src": "1358:15:9"
                      },
                      "nativeSrc": "1358:15:9",
                      "nodeType": "YulExpressionStatement",
                      "src": "1358:15:9"
                    }
                  ]
                },
                "name": "panic_error_0x41",
                "nativeSrc": "1199:180:9",
                "nodeType": "YulFunctionDefinition",
                "src": "1199:180:9"
              },
              {
                "body": {
                  "nativeSrc": "1428:238:9",
                  "nodeType": "YulBlock",
                  "src": "1428:238:9",
                  "statements": [
                    {
                      "nativeSrc": "1438:58:9",
                      "nodeType": "YulVariableDeclaration",
                      "src": "1438:58:9",
                      "value": {
                        "arguments": [
                          {
                            "name": "memPtr",
                            "nativeSrc": "1460:6:9",
                            "nodeType": "YulIdentifier",
                            "src": "1460:6:9"
                          },
                          {
                            "arguments": [
                              {
                                "name": "size",
                                "nativeSrc": "1490:4:9",
                                "nodeType": "YulIdentifier",
                                "src": "1490:4:9"
                              }
                            ],
                            "functionName": {
                              "name": "round_up_to_mul_of_32",
                              "nativeSrc": "1468:21:9",
                              "nodeType": "YulIdentifier",
                              "src": "1468:21:9"
                            },
                            "nativeSrc": "1468:27:9",
                            "nodeType": "YulFunctionCall",
                            "src": "1468:27:9"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nativeSrc": "1456:3:9",
                          "nodeType": "YulIdentifier",
                          "src": "1456:3:9"
                        },
                        "nativeSrc": "1456:40:9",
                        "nodeType": "YulFunctionCall",
                        "src": "1456:40:9"
                      },
                      "variables": [
                        {
                          "name": "newFreePtr",
                          "nativeSrc": "1442:10:9",
                          "nodeType": "YulTypedName",
                          "src": "1442:10:9",
                          "type": ""
                        }
                      ]
                    },
                    {
                      "body": {
                        "nativeSrc": "1607:22:9",
                        "nodeType": "YulBlock",
                        "src": "1607:22:9",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [],
                              "functionName": {
                                "name": "panic_error_0x41",
                                "nativeSrc": "1609:16:9",
                                "nodeType": "YulIdentifier",
                                "src": "1609:16:9"
                              },
                              "nativeSrc": "1609:18:9",
                              "nodeType": "YulFunctionCall",
                              "src": "1609:18:9"
                            },
                            "nativeSrc": "1609:18:9",
                            "nodeType": "YulExpressionStatement",
                            "src": "1609:18:9"
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "newFreePtr",
                                "nativeSrc": "1550:10:9",
                                "nodeType": "YulIdentifier",
                                "src": "1550:10:9"
                              },
                              {
                                "kind": "number",
                                "nativeSrc": "1562:18:9",
                                "nodeType": "YulLiteral",
                                "src": "1562:18:9",
                                "type": "",
                                "value": "0xffffffffffffffff"
                              }
                            ],
                            "functionName": {
                              "name": "gt",
                              "nativeSrc": "1547:2:9",
                              "nodeType": "YulIdentifier",
                              "src": "1547:2:9"
                            },
                            "nativeSrc": "1547:34:9",
                            "nodeType": "YulFunctionCall",
                            "src": "1547:34:9"
                          },
                          {
                            "arguments": [
                              {
                                "name": "newFreePtr",
                                "nativeSrc": "1586:10:9",
                                "nodeType": "YulIdentifier",
                                "src": "1586:10:9"
                              },
                              {
                                "name": "memPtr",
                                "nativeSrc": "1598:6:9",
                                "nodeType": "YulIdentifier",
                                "src": "1598:6:9"
                              }
                            ],
                            "functionName": {
                              "name": "lt",
                              "nativeSrc": "1583:2:9",
                              "nodeType": "YulIdentifier",
                              "src": "1583:2:9"
                            },
                            "nativeSrc": "1583:22:9",
                            "nodeType": "YulFunctionCall",
                            "src": "1583:22:9"
                          }
                        ],
                        "functionName": {
                          "name": "or",
                          "nativeSrc": "1544:2:9",
                          "nodeType": "YulIdentifier",
                          "src": "1544:2:9"
                        },
                        "nativeSrc": "1544:62:9",
                        "nodeType": "YulFunctionCall",
                        "src": "1544:62:9"
                      },
                      "nativeSrc": "1541:88:9",
                      "nodeType": "YulIf",
                      "src": "1541:88:9"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "kind": "number",
                            "nativeSrc": "1645:2:9",
                            "nodeType": "YulLiteral",
                            "src": "1645:2:9",
                            "type": "",
                            "value": "64"
                          },
                          {
                            "name": "newFreePtr",
                            "nativeSrc": "1649:10:9",
                            "nodeType": "YulIdentifier",
                            "src": "1649:10:9"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nativeSrc": "1638:6:9",
                          "nodeType": "YulIdentifier",
                          "src": "1638:6:9"
                        },
                        "nativeSrc": "1638:22:9",
                        "nodeType": "YulFunctionCall",
                        "src": "1638:22:9"
                      },
                      "nativeSrc": "1638:22:9",
                      "nodeType": "YulExpressionStatement",
                      "src": "1638:22:9"
                    }
                  ]
                },
                "name": "finalize_allocation",
                "nativeSrc": "1385:281:9",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "memPtr",
                    "nativeSrc": "1414:6:9",
                    "nodeType": "YulTypedName",
                    "src": "1414:6:9",
                    "type": ""
                  },
                  {
                    "name": "size",
                    "nativeSrc": "1422:4:9",
                    "nodeType": "YulTypedName",
                    "src": "1422:4:9",
                    "type": ""
                  }
                ],
                "src": "1385:281:9"
              },
              {
                "body": {
                  "nativeSrc": "1713:88:9",
                  "nodeType": "YulBlock",
                  "src": "1713:88:9",
                  "statements": [
                    {
                      "nativeSrc": "1723:30:9",
                      "nodeType": "YulAssignment",
                      "src": "1723:30:9",
                      "value": {
                        "arguments": [],
                        "functionName": {
                          "name": "allocate_unbounded",
                          "nativeSrc": "1733:18:9",
                          "nodeType": "YulIdentifier",
                          "src": "1733:18:9"
                        },
                        "nativeSrc": "1733:20:9",
                        "nodeType": "YulFunctionCall",
                        "src": "1733:20:9"
                      },
                      "variableNames": [
                        {
                          "name": "memPtr",
                          "nativeSrc": "1723:6:9",
                          "nodeType": "YulIdentifier",
                          "src": "1723:6:9"
                        }
                      ]
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "memPtr",
                            "nativeSrc": "1782:6:9",
                            "nodeType": "YulIdentifier",
                            "src": "1782:6:9"
                          },
                          {
                            "name": "size",
                            "nativeSrc": "1790:4:9",
                            "nodeType": "YulIdentifier",
                            "src": "1790:4:9"
                          }
                        ],
                        "functionName": {
                          "name": "finalize_allocation",
                          "nativeSrc": "1762:19:9",
                          "nodeType": "YulIdentifier",
                          "src": "1762:19:9"
                        },
                        "nativeSrc": "1762:33:9",
                        "nodeType": "YulFunctionCall",
                        "src": "1762:33:9"
                      },
                      "nativeSrc": "1762:33:9",
                      "nodeType": "YulExpressionStatement",
                      "src": "1762:33:9"
                    }
                  ]
                },
                "name": "allocate_memory",
                "nativeSrc": "1672:129:9",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "size",
                    "nativeSrc": "1697:4:9",
                    "nodeType": "YulTypedName",
                    "src": "1697:4:9",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "memPtr",
                    "nativeSrc": "1706:6:9",
                    "nodeType": "YulTypedName",
                    "src": "1706:6:9",
                    "type": ""
                  }
                ],
                "src": "1672:129:9"
              },
              {
                "body": {
                  "nativeSrc": "1873:241:9",
                  "nodeType": "YulBlock",
                  "src": "1873:241:9",
                  "statements": [
                    {
                      "body": {
                        "nativeSrc": "1978:22:9",
                        "nodeType": "YulBlock",
                        "src": "1978:22:9",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [],
                              "functionName": {
                                "name": "panic_error_0x41",
                                "nativeSrc": "1980:16:9",
                                "nodeType": "YulIdentifier",
                                "src": "1980:16:9"
                              },
                              "nativeSrc": "1980:18:9",
                              "nodeType": "YulFunctionCall",
                              "src": "1980:18:9"
                            },
                            "nativeSrc": "1980:18:9",
                            "nodeType": "YulExpressionStatement",
                            "src": "1980:18:9"
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "name": "length",
                            "nativeSrc": "1950:6:9",
                            "nodeType": "YulIdentifier",
                            "src": "1950:6:9"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "1958:18:9",
                            "nodeType": "YulLiteral",
                            "src": "1958:18:9",
                            "type": "",
                            "value": "0xffffffffffffffff"
                          }
                        ],
                        "functionName": {
                          "name": "gt",
                          "nativeSrc": "1947:2:9",
                          "nodeType": "YulIdentifier",
                          "src": "1947:2:9"
                        },
                        "nativeSrc": "1947:30:9",
                        "nodeType": "YulFunctionCall",
                        "src": "1947:30:9"
                      },
                      "nativeSrc": "1944:56:9",
                      "nodeType": "YulIf",
                      "src": "1944:56:9"
                    },
                    {
                      "nativeSrc": "2010:37:9",
                      "nodeType": "YulAssignment",
                      "src": "2010:37:9",
                      "value": {
                        "arguments": [
                          {
                            "name": "length",
                            "nativeSrc": "2040:6:9",
                            "nodeType": "YulIdentifier",
                            "src": "2040:6:9"
                          }
                        ],
                        "functionName": {
                          "name": "round_up_to_mul_of_32",
                          "nativeSrc": "2018:21:9",
                          "nodeType": "YulIdentifier",
                          "src": "2018:21:9"
                        },
                        "nativeSrc": "2018:29:9",
                        "nodeType": "YulFunctionCall",
                        "src": "2018:29:9"
                      },
                      "variableNames": [
                        {
                          "name": "size",
                          "nativeSrc": "2010:4:9",
                          "nodeType": "YulIdentifier",
                          "src": "2010:4:9"
                        }
                      ]
                    },
                    {
                      "nativeSrc": "2084:23:9",
                      "nodeType": "YulAssignment",
                      "src": "2084:23:9",
                      "value": {
                        "arguments": [
                          {
                            "name": "size",
                            "nativeSrc": "2096:4:9",
                            "nodeType": "YulIdentifier",
                            "src": "2096:4:9"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "2102:4:9",
                            "nodeType": "YulLiteral",
                            "src": "2102:4:9",
                            "type": "",
                            "value": "0x20"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nativeSrc": "2092:3:9",
                          "nodeType": "YulIdentifier",
                          "src": "2092:3:9"
                        },
                        "nativeSrc": "2092:15:9",
                        "nodeType": "YulFunctionCall",
                        "src": "2092:15:9"
                      },
                      "variableNames": [
                        {
                          "name": "size",
                          "nativeSrc": "2084:4:9",
                          "nodeType": "YulIdentifier",
                          "src": "2084:4:9"
                        }
                      ]
                    }
                  ]
                },
                "name": "array_allocation_size_t_bytes_memory_ptr",
                "nativeSrc": "1807:307:9",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "length",
                    "nativeSrc": "1857:6:9",
                    "nodeType": "YulTypedName",
                    "src": "1857:6:9",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "size",
                    "nativeSrc": "1868:4:9",
                    "nodeType": "YulTypedName",
                    "src": "1868:4:9",
                    "type": ""
                  }
                ],
                "src": "1807:307:9"
              },
              {
                "body": {
                  "nativeSrc": "2182:77:9",
                  "nodeType": "YulBlock",
                  "src": "2182:77:9",
                  "statements": [
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "dst",
                            "nativeSrc": "2199:3:9",
                            "nodeType": "YulIdentifier",
                            "src": "2199:3:9"
                          },
                          {
                            "name": "src",
                            "nativeSrc": "2204:3:9",
                            "nodeType": "YulIdentifier",
                            "src": "2204:3:9"
                          },
                          {
                            "name": "length",
                            "nativeSrc": "2209:6:9",
                            "nodeType": "YulIdentifier",
                            "src": "2209:6:9"
                          }
                        ],
                        "functionName": {
                          "name": "mcopy",
                          "nativeSrc": "2193:5:9",
                          "nodeType": "YulIdentifier",
                          "src": "2193:5:9"
                        },
                        "nativeSrc": "2193:23:9",
                        "nodeType": "YulFunctionCall",
                        "src": "2193:23:9"
                      },
                      "nativeSrc": "2193:23:9",
                      "nodeType": "YulExpressionStatement",
                      "src": "2193:23:9"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "dst",
                                "nativeSrc": "2236:3:9",
                                "nodeType": "YulIdentifier",
                                "src": "2236:3:9"
                              },
                              {
                                "name": "length",
                                "nativeSrc": "2241:6:9",
                                "nodeType": "YulIdentifier",
                                "src": "2241:6:9"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nativeSrc": "2232:3:9",
                              "nodeType": "YulIdentifier",
                              "src": "2232:3:9"
                            },
                            "nativeSrc": "2232:16:9",
                            "nodeType": "YulFunctionCall",
                            "src": "2232:16:9"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "2250:1:9",
                            "nodeType": "YulLiteral",
                            "src": "2250:1:9",
                            "type": "",
                            "value": "0"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nativeSrc": "2225:6:9",
                          "nodeType": "YulIdentifier",
                          "src": "2225:6:9"
                        },
                        "nativeSrc": "2225:27:9",
                        "nodeType": "YulFunctionCall",
                        "src": "2225:27:9"
                      },
                      "nativeSrc": "2225:27:9",
                      "nodeType": "YulExpressionStatement",
                      "src": "2225:27:9"
                    }
                  ]
                },
                "name": "copy_memory_to_memory_with_cleanup",
                "nativeSrc": "2120:139:9",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "src",
                    "nativeSrc": "2164:3:9",
                    "nodeType": "YulTypedName",
                    "src": "2164:3:9",
                    "type": ""
                  },
                  {
                    "name": "dst",
                    "nativeSrc": "2169:3:9",
                    "nodeType": "YulTypedName",
                    "src": "2169:3:9",
                    "type": ""
                  },
                  {
                    "name": "length",
                    "nativeSrc": "2174:6:9",
                    "nodeType": "YulTypedName",
                    "src": "2174:6:9",
                    "type": ""
                  }
                ],
                "src": "2120:139:9"
              },
              {
                "body": {
                  "nativeSrc": "2359:338:9",
                  "nodeType": "YulBlock",
                  "src": "2359:338:9",
                  "statements": [
                    {
                      "nativeSrc": "2369:74:9",
                      "nodeType": "YulAssignment",
                      "src": "2369:74:9",
                      "value": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "length",
                                "nativeSrc": "2435:6:9",
                                "nodeType": "YulIdentifier",
                                "src": "2435:6:9"
                              }
                            ],
                            "functionName": {
                              "name": "array_allocation_size_t_bytes_memory_ptr",
                              "nativeSrc": "2394:40:9",
                              "nodeType": "YulIdentifier",
                              "src": "2394:40:9"
                            },
                            "nativeSrc": "2394:48:9",
                            "nodeType": "YulFunctionCall",
                            "src": "2394:48:9"
                          }
                        ],
                        "functionName": {
                          "name": "allocate_memory",
                          "nativeSrc": "2378:15:9",
                          "nodeType": "YulIdentifier",
                          "src": "2378:15:9"
                        },
                        "nativeSrc": "2378:65:9",
                        "nodeType": "YulFunctionCall",
                        "src": "2378:65:9"
                      },
                      "variableNames": [
                        {
                          "name": "array",
                          "nativeSrc": "2369:5:9",
                          "nodeType": "YulIdentifier",
                          "src": "2369:5:9"
                        }
                      ]
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "array",
                            "nativeSrc": "2459:5:9",
                            "nodeType": "YulIdentifier",
                            "src": "2459:5:9"
                          },
                          {
                            "name": "length",
                            "nativeSrc": "2466:6:9",
                            "nodeType": "YulIdentifier",
                            "src": "2466:6:9"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nativeSrc": "2452:6:9",
                          "nodeType": "YulIdentifier",
                          "src": "2452:6:9"
                        },
                        "nativeSrc": "2452:21:9",
                        "nodeType": "YulFunctionCall",
                        "src": "2452:21:9"
                      },
                      "nativeSrc": "2452:21:9",
                      "nodeType": "YulExpressionStatement",
                      "src": "2452:21:9"
                    },
                    {
                      "nativeSrc": "2482:27:9",
                      "nodeType": "YulVariableDeclaration",
                      "src": "2482:27:9",
                      "value": {
                        "arguments": [
                          {
                            "name": "array",
                            "nativeSrc": "2497:5:9",
                            "nodeType": "YulIdentifier",
                            "src": "2497:5:9"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "2504:4:9",
                            "nodeType": "YulLiteral",
                            "src": "2504:4:9",
                            "type": "",
                            "value": "0x20"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nativeSrc": "2493:3:9",
                          "nodeType": "YulIdentifier",
                          "src": "2493:3:9"
                        },
                        "nativeSrc": "2493:16:9",
                        "nodeType": "YulFunctionCall",
                        "src": "2493:16:9"
                      },
                      "variables": [
                        {
                          "name": "dst",
                          "nativeSrc": "2486:3:9",
                          "nodeType": "YulTypedName",
                          "src": "2486:3:9",
                          "type": ""
                        }
                      ]
                    },
                    {
                      "body": {
                        "nativeSrc": "2547:83:9",
                        "nodeType": "YulBlock",
                        "src": "2547:83:9",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [],
                              "functionName": {
                                "name": "revert_error_987264b3b1d58a9c7f8255e93e81c77d86d6299019c33110a076957a3e06e2ae",
                                "nativeSrc": "2549:77:9",
                                "nodeType": "YulIdentifier",
                                "src": "2549:77:9"
                              },
                              "nativeSrc": "2549:79:9",
                              "nodeType": "YulFunctionCall",
                              "src": "2549:79:9"
                            },
                            "nativeSrc": "2549:79:9",
                            "nodeType": "YulExpressionStatement",
                            "src": "2549:79:9"
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "src",
                                "nativeSrc": "2528:3:9",
                                "nodeType": "YulIdentifier",
                                "src": "2528:3:9"
                              },
                              {
                                "name": "length",
                                "nativeSrc": "2533:6:9",
                                "nodeType": "YulIdentifier",
                                "src": "2533:6:9"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nativeSrc": "2524:3:9",
                              "nodeType": "YulIdentifier",
                              "src": "2524:3:9"
                            },
                            "nativeSrc": "2524:16:9",
                            "nodeType": "YulFunctionCall",
                            "src": "2524:16:9"
                          },
                          {
                            "name": "end",
                            "nativeSrc": "2542:3:9",
                            "nodeType": "YulIdentifier",
                            "src": "2542:3:9"
                          }
                        ],
                        "functionName": {
                          "name": "gt",
                          "nativeSrc": "2521:2:9",
                          "nodeType": "YulIdentifier",
                          "src": "2521:2:9"
                        },
                        "nativeSrc": "2521:25:9",
                        "nodeType": "YulFunctionCall",
                        "src": "2521:25:9"
                      },
                      "nativeSrc": "2518:112:9",
                      "nodeType": "YulIf",
                      "src": "2518:112:9"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "src",
                            "nativeSrc": "2674:3:9",
                            "nodeType": "YulIdentifier",
                            "src": "2674:3:9"
                          },
                          {
                            "name": "dst",
                            "nativeSrc": "2679:3:9",
                            "nodeType": "YulIdentifier",
                            "src": "2679:3:9"
                          },
                          {
                            "name": "length",
                            "nativeSrc": "2684:6:9",
                            "nodeType": "YulIdentifier",
                            "src": "2684:6:9"
                          }
                        ],
                        "functionName": {
                          "name": "copy_memory_to_memory_with_cleanup",
                          "nativeSrc": "2639:34:9",
                          "nodeType": "YulIdentifier",
                          "src": "2639:34:9"
                        },
                        "nativeSrc": "2639:52:9",
                        "nodeType": "YulFunctionCall",
                        "src": "2639:52:9"
                      },
                      "nativeSrc": "2639:52:9",
                      "nodeType": "YulExpressionStatement",
                      "src": "2639:52:9"
                    }
                  ]
                },
                "name": "abi_decode_available_length_t_bytes_memory_ptr_fromMemory",
                "nativeSrc": "2265:432:9",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "src",
                    "nativeSrc": "2332:3:9",
                    "nodeType": "YulTypedName",
                    "src": "2332:3:9",
                    "type": ""
                  },
                  {
                    "name": "length",
                    "nativeSrc": "2337:6:9",
                    "nodeType": "YulTypedName",
                    "src": "2337:6:9",
                    "type": ""
                  },
                  {
                    "name": "end",
                    "nativeSrc": "2345:3:9",
                    "nodeType": "YulTypedName",
                    "src": "2345:3:9",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "array",
                    "nativeSrc": "2353:5:9",
                    "nodeType": "YulTypedName",
                    "src": "2353:5:9",
                    "type": ""
                  }
                ],
                "src": "2265:432:9"
              },
              {
                "body": {
                  "nativeSrc": "2788:281:9",
                  "nodeType": "YulBlock",
                  "src": "2788:281:9",
                  "statements": [
                    {
                      "body": {
                        "nativeSrc": "2837:83:9",
                        "nodeType": "YulBlock",
                        "src": "2837:83:9",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [],
                              "functionName": {
                                "name": "revert_error_1b9f4a0a5773e33b91aa01db23bf8c55fce1411167c872835e7fa00a4f17d46d",
                                "nativeSrc": "2839:77:9",
                                "nodeType": "YulIdentifier",
                                "src": "2839:77:9"
                              },
                              "nativeSrc": "2839:79:9",
                              "nodeType": "YulFunctionCall",
                              "src": "2839:79:9"
                            },
                            "nativeSrc": "2839:79:9",
                            "nodeType": "YulExpressionStatement",
                            "src": "2839:79:9"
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
                                    "nativeSrc": "2816:6:9",
                                    "nodeType": "YulIdentifier",
                                    "src": "2816:6:9"
                                  },
                                  {
                                    "kind": "number",
                                    "nativeSrc": "2824:4:9",
                                    "nodeType": "YulLiteral",
                                    "src": "2824:4:9",
                                    "type": "",
                                    "value": "0x1f"
                                  }
                                ],
                                "functionName": {
                                  "name": "add",
                                  "nativeSrc": "2812:3:9",
                                  "nodeType": "YulIdentifier",
                                  "src": "2812:3:9"
                                },
                                "nativeSrc": "2812:17:9",
                                "nodeType": "YulFunctionCall",
                                "src": "2812:17:9"
                              },
                              {
                                "name": "end",
                                "nativeSrc": "2831:3:9",
                                "nodeType": "YulIdentifier",
                                "src": "2831:3:9"
                              }
                            ],
                            "functionName": {
                              "name": "slt",
                              "nativeSrc": "2808:3:9",
                              "nodeType": "YulIdentifier",
                              "src": "2808:3:9"
                            },
                            "nativeSrc": "2808:27:9",
                            "nodeType": "YulFunctionCall",
                            "src": "2808:27:9"
                          }
                        ],
                        "functionName": {
                          "name": "iszero",
                          "nativeSrc": "2801:6:9",
                          "nodeType": "YulIdentifier",
                          "src": "2801:6:9"
                        },
                        "nativeSrc": "2801:35:9",
                        "nodeType": "YulFunctionCall",
                        "src": "2801:35:9"
                      },
                      "nativeSrc": "2798:122:9",
                      "nodeType": "YulIf",
                      "src": "2798:122:9"
                    },
                    {
                      "nativeSrc": "2929:27:9",
                      "nodeType": "YulVariableDeclaration",
                      "src": "2929:27:9",
                      "value": {
                        "arguments": [
                          {
                            "name": "offset",
                            "nativeSrc": "2949:6:9",
                            "nodeType": "YulIdentifier",
                            "src": "2949:6:9"
                          }
                        ],
                        "functionName": {
                          "name": "mload",
                          "nativeSrc": "2943:5:9",
                          "nodeType": "YulIdentifier",
                          "src": "2943:5:9"
                        },
                        "nativeSrc": "2943:13:9",
                        "nodeType": "YulFunctionCall",
                        "src": "2943:13:9"
                      },
                      "variables": [
                        {
                          "name": "length",
                          "nativeSrc": "2933:6:9",
                          "nodeType": "YulTypedName",
                          "src": "2933:6:9",
                          "type": ""
                        }
                      ]
                    },
                    {
                      "nativeSrc": "2965:98:9",
                      "nodeType": "YulAssignment",
                      "src": "2965:98:9",
                      "value": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "offset",
                                "nativeSrc": "3036:6:9",
                                "nodeType": "YulIdentifier",
                                "src": "3036:6:9"
                              },
                              {
                                "kind": "number",
                                "nativeSrc": "3044:4:9",
                                "nodeType": "YulLiteral",
                                "src": "3044:4:9",
                                "type": "",
                                "value": "0x20"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nativeSrc": "3032:3:9",
                              "nodeType": "YulIdentifier",
                              "src": "3032:3:9"
                            },
                            "nativeSrc": "3032:17:9",
                            "nodeType": "YulFunctionCall",
                            "src": "3032:17:9"
                          },
                          {
                            "name": "length",
                            "nativeSrc": "3051:6:9",
                            "nodeType": "YulIdentifier",
                            "src": "3051:6:9"
                          },
                          {
                            "name": "end",
                            "nativeSrc": "3059:3:9",
                            "nodeType": "YulIdentifier",
                            "src": "3059:3:9"
                          }
                        ],
                        "functionName": {
                          "name": "abi_decode_available_length_t_bytes_memory_ptr_fromMemory",
                          "nativeSrc": "2974:57:9",
                          "nodeType": "YulIdentifier",
                          "src": "2974:57:9"
                        },
                        "nativeSrc": "2974:89:9",
                        "nodeType": "YulFunctionCall",
                        "src": "2974:89:9"
                      },
                      "variableNames": [
                        {
                          "name": "array",
                          "nativeSrc": "2965:5:9",
                          "nodeType": "YulIdentifier",
                          "src": "2965:5:9"
                        }
                      ]
                    }
                  ]
                },
                "name": "abi_decode_t_bytes_memory_ptr_fromMemory",
                "nativeSrc": "2716:353:9",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "offset",
                    "nativeSrc": "2766:6:9",
                    "nodeType": "YulTypedName",
                    "src": "2766:6:9",
                    "type": ""
                  },
                  {
                    "name": "end",
                    "nativeSrc": "2774:3:9",
                    "nodeType": "YulTypedName",
                    "src": "2774:3:9",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "array",
                    "nativeSrc": "2782:5:9",
                    "nodeType": "YulTypedName",
                    "src": "2782:5:9",
                    "type": ""
                  }
                ],
                "src": "2716:353:9"
              },
              {
                "body": {
                  "nativeSrc": "3178:575:9",
                  "nodeType": "YulBlock",
                  "src": "3178:575:9",
                  "statements": [
                    {
                      "body": {
                        "nativeSrc": "3224:83:9",
                        "nodeType": "YulBlock",
                        "src": "3224:83:9",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [],
                              "functionName": {
                                "name": "revert_error_dbdddcbe895c83990c08b3492a0e83918d802a52331272ac6fdb6a7c4aea3b1b",
                                "nativeSrc": "3226:77:9",
                                "nodeType": "YulIdentifier",
                                "src": "3226:77:9"
                              },
                              "nativeSrc": "3226:79:9",
                              "nodeType": "YulFunctionCall",
                              "src": "3226:79:9"
                            },
                            "nativeSrc": "3226:79:9",
                            "nodeType": "YulExpressionStatement",
                            "src": "3226:79:9"
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "dataEnd",
                                "nativeSrc": "3199:7:9",
                                "nodeType": "YulIdentifier",
                                "src": "3199:7:9"
                              },
                              {
                                "name": "headStart",
                                "nativeSrc": "3208:9:9",
                                "nodeType": "YulIdentifier",
                                "src": "3208:9:9"
                              }
                            ],
                            "functionName": {
                              "name": "sub",
                              "nativeSrc": "3195:3:9",
                              "nodeType": "YulIdentifier",
                              "src": "3195:3:9"
                            },
                            "nativeSrc": "3195:23:9",
                            "nodeType": "YulFunctionCall",
                            "src": "3195:23:9"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "3220:2:9",
                            "nodeType": "YulLiteral",
                            "src": "3220:2:9",
                            "type": "",
                            "value": "64"
                          }
                        ],
                        "functionName": {
                          "name": "slt",
                          "nativeSrc": "3191:3:9",
                          "nodeType": "YulIdentifier",
                          "src": "3191:3:9"
                        },
                        "nativeSrc": "3191:32:9",
                        "nodeType": "YulFunctionCall",
                        "src": "3191:32:9"
                      },
                      "nativeSrc": "3188:119:9",
                      "nodeType": "YulIf",
                      "src": "3188:119:9"
                    },
                    {
                      "nativeSrc": "3317:128:9",
                      "nodeType": "YulBlock",
                      "src": "3317:128:9",
                      "statements": [
                        {
                          "nativeSrc": "3332:15:9",
                          "nodeType": "YulVariableDeclaration",
                          "src": "3332:15:9",
                          "value": {
                            "kind": "number",
                            "nativeSrc": "3346:1:9",
                            "nodeType": "YulLiteral",
                            "src": "3346:1:9",
                            "type": "",
                            "value": "0"
                          },
                          "variables": [
                            {
                              "name": "offset",
                              "nativeSrc": "3336:6:9",
                              "nodeType": "YulTypedName",
                              "src": "3336:6:9",
                              "type": ""
                            }
                          ]
                        },
                        {
                          "nativeSrc": "3361:74:9",
                          "nodeType": "YulAssignment",
                          "src": "3361:74:9",
                          "value": {
                            "arguments": [
                              {
                                "arguments": [
                                  {
                                    "name": "headStart",
                                    "nativeSrc": "3407:9:9",
                                    "nodeType": "YulIdentifier",
                                    "src": "3407:9:9"
                                  },
                                  {
                                    "name": "offset",
                                    "nativeSrc": "3418:6:9",
                                    "nodeType": "YulIdentifier",
                                    "src": "3418:6:9"
                                  }
                                ],
                                "functionName": {
                                  "name": "add",
                                  "nativeSrc": "3403:3:9",
                                  "nodeType": "YulIdentifier",
                                  "src": "3403:3:9"
                                },
                                "nativeSrc": "3403:22:9",
                                "nodeType": "YulFunctionCall",
                                "src": "3403:22:9"
                              },
                              {
                                "name": "dataEnd",
                                "nativeSrc": "3427:7:9",
                                "nodeType": "YulIdentifier",
                                "src": "3427:7:9"
                              }
                            ],
                            "functionName": {
                              "name": "abi_decode_t_address_fromMemory",
                              "nativeSrc": "3371:31:9",
                              "nodeType": "YulIdentifier",
                              "src": "3371:31:9"
                            },
                            "nativeSrc": "3371:64:9",
                            "nodeType": "YulFunctionCall",
                            "src": "3371:64:9"
                          },
                          "variableNames": [
                            {
                              "name": "value0",
                              "nativeSrc": "3361:6:9",
                              "nodeType": "YulIdentifier",
                              "src": "3361:6:9"
                            }
                          ]
                        }
                      ]
                    },
                    {
                      "nativeSrc": "3455:291:9",
                      "nodeType": "YulBlock",
                      "src": "3455:291:9",
                      "statements": [
                        {
                          "nativeSrc": "3470:39:9",
                          "nodeType": "YulVariableDeclaration",
                          "src": "3470:39:9",
                          "value": {
                            "arguments": [
                              {
                                "arguments": [
                                  {
                                    "name": "headStart",
                                    "nativeSrc": "3494:9:9",
                                    "nodeType": "YulIdentifier",
                                    "src": "3494:9:9"
                                  },
                                  {
                                    "kind": "number",
                                    "nativeSrc": "3505:2:9",
                                    "nodeType": "YulLiteral",
                                    "src": "3505:2:9",
                                    "type": "",
                                    "value": "32"
                                  }
                                ],
                                "functionName": {
                                  "name": "add",
                                  "nativeSrc": "3490:3:9",
                                  "nodeType": "YulIdentifier",
                                  "src": "3490:3:9"
                                },
                                "nativeSrc": "3490:18:9",
                                "nodeType": "YulFunctionCall",
                                "src": "3490:18:9"
                              }
                            ],
                            "functionName": {
                              "name": "mload",
                              "nativeSrc": "3484:5:9",
                              "nodeType": "YulIdentifier",
                              "src": "3484:5:9"
                            },
                            "nativeSrc": "3484:25:9",
                            "nodeType": "YulFunctionCall",
                            "src": "3484:25:9"
                          },
                          "variables": [
                            {
                              "name": "offset",
                              "nativeSrc": "3474:6:9",
                              "nodeType": "YulTypedName",
                              "src": "3474:6:9",
                              "type": ""
                            }
                          ]
                        },
                        {
                          "body": {
                            "nativeSrc": "3556:83:9",
                            "nodeType": "YulBlock",
                            "src": "3556:83:9",
                            "statements": [
                              {
                                "expression": {
                                  "arguments": [],
                                  "functionName": {
                                    "name": "revert_error_c1322bf8034eace5e0b5c7295db60986aa89aae5e0ea0873e4689e076861a5db",
                                    "nativeSrc": "3558:77:9",
                                    "nodeType": "YulIdentifier",
                                    "src": "3558:77:9"
                                  },
                                  "nativeSrc": "3558:79:9",
                                  "nodeType": "YulFunctionCall",
                                  "src": "3558:79:9"
                                },
                                "nativeSrc": "3558:79:9",
                                "nodeType": "YulExpressionStatement",
                                "src": "3558:79:9"
                              }
                            ]
                          },
                          "condition": {
                            "arguments": [
                              {
                                "name": "offset",
                                "nativeSrc": "3528:6:9",
                                "nodeType": "YulIdentifier",
                                "src": "3528:6:9"
                              },
                              {
                                "kind": "number",
                                "nativeSrc": "3536:18:9",
                                "nodeType": "YulLiteral",
                                "src": "3536:18:9",
                                "type": "",
                                "value": "0xffffffffffffffff"
                              }
                            ],
                            "functionName": {
                              "name": "gt",
                              "nativeSrc": "3525:2:9",
                              "nodeType": "YulIdentifier",
                              "src": "3525:2:9"
                            },
                            "nativeSrc": "3525:30:9",
                            "nodeType": "YulFunctionCall",
                            "src": "3525:30:9"
                          },
                          "nativeSrc": "3522:117:9",
                          "nodeType": "YulIf",
                          "src": "3522:117:9"
                        },
                        {
                          "nativeSrc": "3653:83:9",
                          "nodeType": "YulAssignment",
                          "src": "3653:83:9",
                          "value": {
                            "arguments": [
                              {
                                "arguments": [
                                  {
                                    "name": "headStart",
                                    "nativeSrc": "3708:9:9",
                                    "nodeType": "YulIdentifier",
                                    "src": "3708:9:9"
                                  },
                                  {
                                    "name": "offset",
                                    "nativeSrc": "3719:6:9",
                                    "nodeType": "YulIdentifier",
                                    "src": "3719:6:9"
                                  }
                                ],
                                "functionName": {
                                  "name": "add",
                                  "nativeSrc": "3704:3:9",
                                  "nodeType": "YulIdentifier",
                                  "src": "3704:3:9"
                                },
                                "nativeSrc": "3704:22:9",
                                "nodeType": "YulFunctionCall",
                                "src": "3704:22:9"
                              },
                              {
                                "name": "dataEnd",
                                "nativeSrc": "3728:7:9",
                                "nodeType": "YulIdentifier",
                                "src": "3728:7:9"
                              }
                            ],
                            "functionName": {
                              "name": "abi_decode_t_bytes_memory_ptr_fromMemory",
                              "nativeSrc": "3663:40:9",
                              "nodeType": "YulIdentifier",
                              "src": "3663:40:9"
                            },
                            "nativeSrc": "3663:73:9",
                            "nodeType": "YulFunctionCall",
                            "src": "3663:73:9"
                          },
                          "variableNames": [
                            {
                              "name": "value1",
                              "nativeSrc": "3653:6:9",
                              "nodeType": "YulIdentifier",
                              "src": "3653:6:9"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                },
                "name": "abi_decode_tuple_t_addresst_bytes_memory_ptr_fromMemory",
                "nativeSrc": "3075:678:9",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "headStart",
                    "nativeSrc": "3140:9:9",
                    "nodeType": "YulTypedName",
                    "src": "3140:9:9",
                    "type": ""
                  },
                  {
                    "name": "dataEnd",
                    "nativeSrc": "3151:7:9",
                    "nodeType": "YulTypedName",
                    "src": "3151:7:9",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "value0",
                    "nativeSrc": "3163:6:9",
                    "nodeType": "YulTypedName",
                    "src": "3163:6:9",
                    "type": ""
                  },
                  {
                    "name": "value1",
                    "nativeSrc": "3171:6:9",
                    "nodeType": "YulTypedName",
                    "src": "3171:6:9",
                    "type": ""
                  }
                ],
                "src": "3075:678:9"
              },
              {
                "body": {
                  "nativeSrc": "3824:53:9",
                  "nodeType": "YulBlock",
                  "src": "3824:53:9",
                  "statements": [
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "pos",
                            "nativeSrc": "3841:3:9",
                            "nodeType": "YulIdentifier",
                            "src": "3841:3:9"
                          },
                          {
                            "arguments": [
                              {
                                "name": "value",
                                "nativeSrc": "3864:5:9",
                                "nodeType": "YulIdentifier",
                                "src": "3864:5:9"
                              }
                            ],
                            "functionName": {
                              "name": "cleanup_t_address",
                              "nativeSrc": "3846:17:9",
                              "nodeType": "YulIdentifier",
                              "src": "3846:17:9"
                            },
                            "nativeSrc": "3846:24:9",
                            "nodeType": "YulFunctionCall",
                            "src": "3846:24:9"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nativeSrc": "3834:6:9",
                          "nodeType": "YulIdentifier",
                          "src": "3834:6:9"
                        },
                        "nativeSrc": "3834:37:9",
                        "nodeType": "YulFunctionCall",
                        "src": "3834:37:9"
                      },
                      "nativeSrc": "3834:37:9",
                      "nodeType": "YulExpressionStatement",
                      "src": "3834:37:9"
                    }
                  ]
                },
                "name": "abi_encode_t_address_to_t_address_fromStack",
                "nativeSrc": "3759:118:9",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "value",
                    "nativeSrc": "3812:5:9",
                    "nodeType": "YulTypedName",
                    "src": "3812:5:9",
                    "type": ""
                  },
                  {
                    "name": "pos",
                    "nativeSrc": "3819:3:9",
                    "nodeType": "YulTypedName",
                    "src": "3819:3:9",
                    "type": ""
                  }
                ],
                "src": "3759:118:9"
              },
              {
                "body": {
                  "nativeSrc": "3981:124:9",
                  "nodeType": "YulBlock",
                  "src": "3981:124:9",
                  "statements": [
                    {
                      "nativeSrc": "3991:26:9",
                      "nodeType": "YulAssignment",
                      "src": "3991:26:9",
                      "value": {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nativeSrc": "4003:9:9",
                            "nodeType": "YulIdentifier",
                            "src": "4003:9:9"
                          },
                          {
                            "kind": "number",
                            "nativeSrc": "4014:2:9",
                            "nodeType": "YulLiteral",
                            "src": "4014:2:9",
                            "type": "",
                            "value": "32"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nativeSrc": "3999:3:9",
                          "nodeType": "YulIdentifier",
                          "src": "3999:3:9"
                        },
                        "nativeSrc": "3999:18:9",
                        "nodeType": "YulFunctionCall",
                        "src": "3999:18:9"
                      },
                      "variableNames": [
                        {
                          "name": "tail",
                          "nativeSrc": "3991:4:9",
                          "nodeType": "YulIdentifier",
                          "src": "3991:4:9"
                        }
                      ]
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "value0",
                            "nativeSrc": "4071:6:9",
                            "nodeType": "YulIdentifier",
                            "src": "4071:6:9"
                          },
                          {
                            "arguments": [
                              {
                                "name": "headStart",
                                "nativeSrc": "4084:9:9",
                                "nodeType": "YulIdentifier",
                                "src": "4084:9:9"
                              },
                              {
                                "kind": "number",
                                "nativeSrc": "4095:1:9",
                                "nodeType": "YulLiteral",
                                "src": "4095:1:9",
                                "type": "",
                                "value": "0"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nativeSrc": "4080:3:9",
                              "nodeType": "YulIdentifier",
                              "src": "4080:3:9"
                            },
                            "nativeSrc": "4080:17:9",
                            "nodeType": "YulFunctionCall",
                            "src": "4080:17:9"
                          }
                        ],
                        "functionName": {
                          "name": "abi_encode_t_address_to_t_address_fromStack",
                          "nativeSrc": "4027:43:9",
                          "nodeType": "YulIdentifier",
                          "src": "4027:43:9"
                        },
                        "nativeSrc": "4027:71:9",
                        "nodeType": "YulFunctionCall",
                        "src": "4027:71:9"
                      },
                      "nativeSrc": "4027:71:9",
                      "nodeType": "YulExpressionStatement",
                      "src": "4027:71:9"
                    }
                  ]
                },
                "name": "abi_encode_tuple_t_address__to_t_address__fromStack_reversed",
                "nativeSrc": "3883:222:9",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "headStart",
                    "nativeSrc": "3953:9:9",
                    "nodeType": "YulTypedName",
                    "src": "3953:9:9",
                    "type": ""
                  },
                  {
                    "name": "value0",
                    "nativeSrc": "3965:6:9",
                    "nodeType": "YulTypedName",
                    "src": "3965:6:9",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "tail",
                    "nativeSrc": "3976:4:9",
                    "nodeType": "YulTypedName",
                    "src": "3976:4:9",
                    "type": ""
                  }
                ],
                "src": "3883:222:9"
              }
            ]
          },
          "contents": "{\n\n    function allocate_unbounded() -> memPtr {\n        memPtr := mload(64)\n    }\n\n    function revert_error_dbdddcbe895c83990c08b3492a0e83918d802a52331272ac6fdb6a7c4aea3b1b() {\n        revert(0, 0)\n    }\n\n    function revert_error_c1322bf8034eace5e0b5c7295db60986aa89aae5e0ea0873e4689e076861a5db() {\n        revert(0, 0)\n    }\n\n    function cleanup_t_uint160(value) -> cleaned {\n        cleaned := and(value, 0xffffffffffffffffffffffffffffffffffffffff)\n    }\n\n    function cleanup_t_address(value) -> cleaned {\n        cleaned := cleanup_t_uint160(value)\n    }\n\n    function validator_revert_t_address(value) {\n        if iszero(eq(value, cleanup_t_address(value))) { revert(0, 0) }\n    }\n\n    function abi_decode_t_address_fromMemory(offset, end) -> value {\n        value := mload(offset)\n        validator_revert_t_address(value)\n    }\n\n    function revert_error_1b9f4a0a5773e33b91aa01db23bf8c55fce1411167c872835e7fa00a4f17d46d() {\n        revert(0, 0)\n    }\n\n    function revert_error_987264b3b1d58a9c7f8255e93e81c77d86d6299019c33110a076957a3e06e2ae() {\n        revert(0, 0)\n    }\n\n    function round_up_to_mul_of_32(value) -> result {\n        result := and(add(value, 31), not(31))\n    }\n\n    function panic_error_0x41() {\n        mstore(0, 35408467139433450592217433187231851964531694900788300625387963629091585785856)\n        mstore(4, 0x41)\n        revert(0, 0x24)\n    }\n\n    function finalize_allocation(memPtr, size) {\n        let newFreePtr := add(memPtr, round_up_to_mul_of_32(size))\n        // protect against overflow\n        if or(gt(newFreePtr, 0xffffffffffffffff), lt(newFreePtr, memPtr)) { panic_error_0x41() }\n        mstore(64, newFreePtr)\n    }\n\n    function allocate_memory(size) -> memPtr {\n        memPtr := allocate_unbounded()\n        finalize_allocation(memPtr, size)\n    }\n\n    function array_allocation_size_t_bytes_memory_ptr(length) -> size {\n        // Make sure we can allocate memory without overflow\n        if gt(length, 0xffffffffffffffff) { panic_error_0x41() }\n\n        size := round_up_to_mul_of_32(length)\n\n        // add length slot\n        size := add(size, 0x20)\n\n    }\n\n    function copy_memory_to_memory_with_cleanup(src, dst, length) {\n\n        mcopy(dst, src, length)\n        mstore(add(dst, length), 0)\n\n    }\n\n    function abi_decode_available_length_t_bytes_memory_ptr_fromMemory(src, length, end) -> array {\n        array := allocate_memory(array_allocation_size_t_bytes_memory_ptr(length))\n        mstore(array, length)\n        let dst := add(array, 0x20)\n        if gt(add(src, length), end) { revert_error_987264b3b1d58a9c7f8255e93e81c77d86d6299019c33110a076957a3e06e2ae() }\n        copy_memory_to_memory_with_cleanup(src, dst, length)\n    }\n\n    // bytes\n    function abi_decode_t_bytes_memory_ptr_fromMemory(offset, end) -> array {\n        if iszero(slt(add(offset, 0x1f), end)) { revert_error_1b9f4a0a5773e33b91aa01db23bf8c55fce1411167c872835e7fa00a4f17d46d() }\n        let length := mload(offset)\n        array := abi_decode_available_length_t_bytes_memory_ptr_fromMemory(add(offset, 0x20), length, end)\n    }\n\n    function abi_decode_tuple_t_addresst_bytes_memory_ptr_fromMemory(headStart, dataEnd) -> value0, value1 {\n        if slt(sub(dataEnd, headStart), 64) { revert_error_dbdddcbe895c83990c08b3492a0e83918d802a52331272ac6fdb6a7c4aea3b1b() }\n\n        {\n\n            let offset := 0\n\n            value0 := abi_decode_t_address_fromMemory(add(headStart, offset), dataEnd)\n        }\n\n        {\n\n            let offset := mload(add(headStart, 32))\n            if gt(offset, 0xffffffffffffffff) { revert_error_c1322bf8034eace5e0b5c7295db60986aa89aae5e0ea0873e4689e076861a5db() }\n\n            value1 := abi_decode_t_bytes_memory_ptr_fromMemory(add(headStart, offset), dataEnd)\n        }\n\n    }\n\n    function abi_encode_t_address_to_t_address_fromStack(value, pos) {\n        mstore(pos, cleanup_t_address(value))\n    }\n\n    function abi_encode_tuple_t_address__to_t_address__fromStack_reversed(headStart , value0) -> tail {\n        tail := add(headStart, 32)\n\n        abi_encode_t_address_to_t_address_fromStack(value0,  add(headStart, 0))\n\n    }\n\n}\n",
          "id": 9,
          "language": "Yul",
          "name": "#utility.yul"
        }
      ],
      "linkReferences": {},
      "object": "608060405260405161062f38038061062f833981810160405281019061002591906104cd565b610035828261003c60201b60201c565b505061054f565b61004b826100c060201b60201c565b8173ffffffffffffffffffffffffffffffffffffffff167fbc7cd75a20ee27fd9adebab32041f755214dbc6bffa90cc0225b39da2e5c2d3b60405160405180910390a25f815111156100ad576100a7828261018f60201b60201c565b506100bc565b6100bb61029e60201b60201c565b5b5050565b5f8173ffffffffffffffffffffffffffffffffffffffff163b0361011b57806040517f4c9c8ce30000000000000000000000000000000000000000000000000000000081526004016101129190610536565b60405180910390fd5b8061014d7f360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc5f1b6102da60201b60201c565b5f015f6101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff16021790555050565b60605f6101a284846102e360201b60201c565b90508080156101de57505f6101bb6102f760201b60201c565b11806101dd57505f8473ffffffffffffffffffffffffffffffffffffffff163b115b5b156101f9576101f16102fe60201b60201c565b915050610298565b801561023c57836040517f9996b3150000000000000000000000000000000000000000000000000000000081526004016102339190610536565b60405180910390fd5b5f61024b6102f760201b60201c565b11156102645761025f61031b60201b60201c565b610296565b6040517fd6bda27500000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b505b92915050565b5f3411156102d8576040517fb398979f00000000000000000000000000000000000000000000000000000000815260040160405180910390fd5b565b5f819050919050565b5f5f5f835160208501865af4905092915050565b5f3d905090565b606060405190503d81523d5f602083013e3d602001810160405290565b6040513d5f823e3d81fd5b5f604051905090565b5f5ffd5b5f5ffd5b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f61036082610337565b9050919050565b61037081610356565b811461037a575f5ffd5b50565b5f8151905061038b81610367565b92915050565b5f5ffd5b5f5ffd5b5f601f19601f8301169050919050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52604160045260245ffd5b6103df82610399565b810181811067ffffffffffffffff821117156103fe576103fd6103a9565b5b80604052505050565b5f610410610326565b905061041c82826103d6565b919050565b5f67ffffffffffffffff82111561043b5761043a6103a9565b5b61044482610399565b9050602081019050919050565b8281835e5f83830152505050565b5f61047161046c84610421565b610407565b90508281526020810184848401111561048d5761048c610395565b5b610498848285610451565b509392505050565b5f82601f8301126104b4576104b3610391565b5b81516104c484826020860161045f565b91505092915050565b5f5f604083850312156104e3576104e261032f565b5b5f6104f08582860161037d565b925050602083015167ffffffffffffffff81111561051157610510610333565b5b61051d858286016104a0565b9150509250929050565b61053081610356565b82525050565b5f6020820190506105495f830184610527565b92915050565b60d48061055b5f395ff3fe6080604052600a600c565b005b60186014601a565b6026565b565b5f60216044565b905090565b365f5f375f5f365f845af43d5f5f3e805f81146040573d5ff35b3d5ffd5b5f606e7f360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc5f1b6095565b5f015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff16905090565b5f81905091905056fea26469706673582212208de6373c99e9ec49aa56a5eedfa2fa01d085b8417fd1bb5754ac3f695593519764736f6c634300081e0033",
      "opcodes": "PUSH1 0x80 PUSH1 0x40 MSTORE PUSH1 0x40 MLOAD PUSH2 0x62F CODESIZE SUB DUP1 PUSH2 0x62F DUP4 CODECOPY DUP2 DUP2 ADD PUSH1 0x40 MSTORE DUP2 ADD SWAP1 PUSH2 0x25 SWAP2 SWAP1 PUSH2 0x4CD JUMP JUMPDEST PUSH2 0x35 DUP3 DUP3 PUSH2 0x3C PUSH1 0x20 SHL PUSH1 0x20 SHR JUMP JUMPDEST POP POP PUSH2 0x54F JUMP JUMPDEST PUSH2 0x4B DUP3 PUSH2 0xC0 PUSH1 0x20 SHL PUSH1 0x20 SHR JUMP JUMPDEST DUP2 PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND PUSH32 0xBC7CD75A20EE27FD9ADEBAB32041F755214DBC6BFFA90CC0225B39DA2E5C2D3B PUSH1 0x40 MLOAD PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 LOG2 PUSH0 DUP2 MLOAD GT ISZERO PUSH2 0xAD JUMPI PUSH2 0xA7 DUP3 DUP3 PUSH2 0x18F PUSH1 0x20 SHL PUSH1 0x20 SHR JUMP JUMPDEST POP PUSH2 0xBC JUMP JUMPDEST PUSH2 0xBB PUSH2 0x29E PUSH1 0x20 SHL PUSH1 0x20 SHR JUMP JUMPDEST JUMPDEST POP POP JUMP JUMPDEST PUSH0 DUP2 PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND EXTCODESIZE SUB PUSH2 0x11B JUMPI DUP1 PUSH1 0x40 MLOAD PUSH32 0x4C9C8CE300000000000000000000000000000000000000000000000000000000 DUP2 MSTORE PUSH1 0x4 ADD PUSH2 0x112 SWAP2 SWAP1 PUSH2 0x536 JUMP JUMPDEST PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 REVERT JUMPDEST DUP1 PUSH2 0x14D PUSH32 0x360894A13BA1A3210667C828492DB98DCA3E2076CC3735A920A3CA505D382BBC PUSH0 SHL PUSH2 0x2DA PUSH1 0x20 SHL PUSH1 0x20 SHR JUMP JUMPDEST PUSH0 ADD PUSH0 PUSH2 0x100 EXP DUP2 SLOAD DUP2 PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF MUL NOT AND SWAP1 DUP4 PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND MUL OR SWAP1 SSTORE POP POP JUMP JUMPDEST PUSH1 0x60 PUSH0 PUSH2 0x1A2 DUP5 DUP5 PUSH2 0x2E3 PUSH1 0x20 SHL PUSH1 0x20 SHR JUMP JUMPDEST SWAP1 POP DUP1 DUP1 ISZERO PUSH2 0x1DE JUMPI POP PUSH0 PUSH2 0x1BB PUSH2 0x2F7 PUSH1 0x20 SHL PUSH1 0x20 SHR JUMP JUMPDEST GT DUP1 PUSH2 0x1DD JUMPI POP PUSH0 DUP5 PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND EXTCODESIZE GT JUMPDEST JUMPDEST ISZERO PUSH2 0x1F9 JUMPI PUSH2 0x1F1 PUSH2 0x2FE PUSH1 0x20 SHL PUSH1 0x20 SHR JUMP JUMPDEST SWAP2 POP POP PUSH2 0x298 JUMP JUMPDEST DUP1 ISZERO PUSH2 0x23C JUMPI DUP4 PUSH1 0x40 MLOAD PUSH32 0x9996B31500000000000000000000000000000000000000000000000000000000 DUP2 MSTORE PUSH1 0x4 ADD PUSH2 0x233 SWAP2 SWAP1 PUSH2 0x536 JUMP JUMPDEST PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 REVERT JUMPDEST PUSH0 PUSH2 0x24B PUSH2 0x2F7 PUSH1 0x20 SHL PUSH1 0x20 SHR JUMP JUMPDEST GT ISZERO PUSH2 0x264 JUMPI PUSH2 0x25F PUSH2 0x31B PUSH1 0x20 SHL PUSH1 0x20 SHR JUMP JUMPDEST PUSH2 0x296 JUMP JUMPDEST PUSH1 0x40 MLOAD PUSH32 0xD6BDA27500000000000000000000000000000000000000000000000000000000 DUP2 MSTORE PUSH1 0x4 ADD PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 REVERT JUMPDEST POP JUMPDEST SWAP3 SWAP2 POP POP JUMP JUMPDEST PUSH0 CALLVALUE GT ISZERO PUSH2 0x2D8 JUMPI PUSH1 0x40 MLOAD PUSH32 0xB398979F00000000000000000000000000000000000000000000000000000000 DUP2 MSTORE PUSH1 0x4 ADD PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 REVERT JUMPDEST JUMP JUMPDEST PUSH0 DUP2 SWAP1 POP SWAP2 SWAP1 POP JUMP JUMPDEST PUSH0 PUSH0 PUSH0 DUP4 MLOAD PUSH1 0x20 DUP6 ADD DUP7 GAS DELEGATECALL SWAP1 POP SWAP3 SWAP2 POP POP JUMP JUMPDEST PUSH0 RETURNDATASIZE SWAP1 POP SWAP1 JUMP JUMPDEST PUSH1 0x60 PUSH1 0x40 MLOAD SWAP1 POP RETURNDATASIZE DUP2 MSTORE RETURNDATASIZE PUSH0 PUSH1 0x20 DUP4 ADD RETURNDATACOPY RETURNDATASIZE PUSH1 0x20 ADD DUP2 ADD PUSH1 0x40 MSTORE SWAP1 JUMP JUMPDEST PUSH1 0x40 MLOAD RETURNDATASIZE PUSH0 DUP3 RETURNDATACOPY RETURNDATASIZE DUP2 REVERT JUMPDEST PUSH0 PUSH1 0x40 MLOAD SWAP1 POP SWAP1 JUMP JUMPDEST PUSH0 PUSH0 REVERT JUMPDEST PUSH0 PUSH0 REVERT JUMPDEST PUSH0 PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF DUP3 AND SWAP1 POP SWAP2 SWAP1 POP JUMP JUMPDEST PUSH0 PUSH2 0x360 DUP3 PUSH2 0x337 JUMP JUMPDEST SWAP1 POP SWAP2 SWAP1 POP JUMP JUMPDEST PUSH2 0x370 DUP2 PUSH2 0x356 JUMP JUMPDEST DUP2 EQ PUSH2 0x37A JUMPI PUSH0 PUSH0 REVERT JUMPDEST POP JUMP JUMPDEST PUSH0 DUP2 MLOAD SWAP1 POP PUSH2 0x38B DUP2 PUSH2 0x367 JUMP JUMPDEST SWAP3 SWAP2 POP POP JUMP JUMPDEST PUSH0 PUSH0 REVERT JUMPDEST PUSH0 PUSH0 REVERT JUMPDEST PUSH0 PUSH1 0x1F NOT PUSH1 0x1F DUP4 ADD AND SWAP1 POP SWAP2 SWAP1 POP JUMP JUMPDEST PUSH32 0x4E487B7100000000000000000000000000000000000000000000000000000000 PUSH0 MSTORE PUSH1 0x41 PUSH1 0x4 MSTORE PUSH1 0x24 PUSH0 REVERT JUMPDEST PUSH2 0x3DF DUP3 PUSH2 0x399 JUMP JUMPDEST DUP2 ADD DUP2 DUP2 LT PUSH8 0xFFFFFFFFFFFFFFFF DUP3 GT OR ISZERO PUSH2 0x3FE JUMPI PUSH2 0x3FD PUSH2 0x3A9 JUMP JUMPDEST JUMPDEST DUP1 PUSH1 0x40 MSTORE POP POP POP JUMP JUMPDEST PUSH0 PUSH2 0x410 PUSH2 0x326 JUMP JUMPDEST SWAP1 POP PUSH2 0x41C DUP3 DUP3 PUSH2 0x3D6 JUMP JUMPDEST SWAP2 SWAP1 POP JUMP JUMPDEST PUSH0 PUSH8 0xFFFFFFFFFFFFFFFF DUP3 GT ISZERO PUSH2 0x43B JUMPI PUSH2 0x43A PUSH2 0x3A9 JUMP JUMPDEST JUMPDEST PUSH2 0x444 DUP3 PUSH2 0x399 JUMP JUMPDEST SWAP1 POP PUSH1 0x20 DUP2 ADD SWAP1 POP SWAP2 SWAP1 POP JUMP JUMPDEST DUP3 DUP2 DUP4 MCOPY PUSH0 DUP4 DUP4 ADD MSTORE POP POP POP JUMP JUMPDEST PUSH0 PUSH2 0x471 PUSH2 0x46C DUP5 PUSH2 0x421 JUMP JUMPDEST PUSH2 0x407 JUMP JUMPDEST SWAP1 POP DUP3 DUP2 MSTORE PUSH1 0x20 DUP2 ADD DUP5 DUP5 DUP5 ADD GT ISZERO PUSH2 0x48D JUMPI PUSH2 0x48C PUSH2 0x395 JUMP JUMPDEST JUMPDEST PUSH2 0x498 DUP5 DUP3 DUP6 PUSH2 0x451 JUMP JUMPDEST POP SWAP4 SWAP3 POP POP POP JUMP JUMPDEST PUSH0 DUP3 PUSH1 0x1F DUP4 ADD SLT PUSH2 0x4B4 JUMPI PUSH2 0x4B3 PUSH2 0x391 JUMP JUMPDEST JUMPDEST DUP2 MLOAD PUSH2 0x4C4 DUP5 DUP3 PUSH1 0x20 DUP7 ADD PUSH2 0x45F JUMP JUMPDEST SWAP2 POP POP SWAP3 SWAP2 POP POP JUMP JUMPDEST PUSH0 PUSH0 PUSH1 0x40 DUP4 DUP6 SUB SLT ISZERO PUSH2 0x4E3 JUMPI PUSH2 0x4E2 PUSH2 0x32F JUMP JUMPDEST JUMPDEST PUSH0 PUSH2 0x4F0 DUP6 DUP3 DUP7 ADD PUSH2 0x37D JUMP JUMPDEST SWAP3 POP POP PUSH1 0x20 DUP4 ADD MLOAD PUSH8 0xFFFFFFFFFFFFFFFF DUP2 GT ISZERO PUSH2 0x511 JUMPI PUSH2 0x510 PUSH2 0x333 JUMP JUMPDEST JUMPDEST PUSH2 0x51D DUP6 DUP3 DUP7 ADD PUSH2 0x4A0 JUMP JUMPDEST SWAP2 POP POP SWAP3 POP SWAP3 SWAP1 POP JUMP JUMPDEST PUSH2 0x530 DUP2 PUSH2 0x356 JUMP JUMPDEST DUP3 MSTORE POP POP JUMP JUMPDEST PUSH0 PUSH1 0x20 DUP3 ADD SWAP1 POP PUSH2 0x549 PUSH0 DUP4 ADD DUP5 PUSH2 0x527 JUMP JUMPDEST SWAP3 SWAP2 POP POP JUMP JUMPDEST PUSH1 0xD4 DUP1 PUSH2 0x55B PUSH0 CODECOPY PUSH0 RETURN INVALID PUSH1 0x80 PUSH1 0x40 MSTORE PUSH1 0xA PUSH1 0xC JUMP JUMPDEST STOP JUMPDEST PUSH1 0x18 PUSH1 0x14 PUSH1 0x1A JUMP JUMPDEST PUSH1 0x26 JUMP JUMPDEST JUMP JUMPDEST PUSH0 PUSH1 0x21 PUSH1 0x44 JUMP JUMPDEST SWAP1 POP SWAP1 JUMP JUMPDEST CALLDATASIZE PUSH0 PUSH0 CALLDATACOPY PUSH0 PUSH0 CALLDATASIZE PUSH0 DUP5 GAS DELEGATECALL RETURNDATASIZE PUSH0 PUSH0 RETURNDATACOPY DUP1 PUSH0 DUP2 EQ PUSH1 0x40 JUMPI RETURNDATASIZE PUSH0 RETURN JUMPDEST RETURNDATASIZE PUSH0 REVERT JUMPDEST PUSH0 PUSH1 0x6E PUSH32 0x360894A13BA1A3210667C828492DB98DCA3E2076CC3735A920A3CA505D382BBC PUSH0 SHL PUSH1 0x95 JUMP JUMPDEST PUSH0 ADD PUSH0 SWAP1 SLOAD SWAP1 PUSH2 0x100 EXP SWAP1 DIV PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND SWAP1 POP SWAP1 JUMP JUMPDEST PUSH0 DUP2 SWAP1 POP SWAP2 SWAP1 POP JUMP INVALID LOG2 PUSH5 0x6970667358 0x22 SLT KECCAK256 DUP14 DUPN 0x37 EXTCODECOPY SWAP10 0xE9 EOFCREATE 0x49 0xAA JUMP 0xA5 RETURNCONTRACT 0xDF LOG2 STATICCALL ADD 0xD0 DUP6 0xB8 COINBASE PUSH32 0xD1BB5754AC3F695593519764736F6C634300081E003300000000000000000000 ",
      "sourceMap": "600:1117:1:-:0;;;1081:133;;;;;;;;;;;;;;;;;;;;;:::i;:::-;1155:52;1185:14;1201:5;1155:29;;;:52;;:::i;:::-;1081:133;;600:1117;;2264:344:2;2355:37;2374:17;2355:18;;;:37;;:::i;:::-;2425:17;2407:36;;;;;;;;;;;;2472:1;2458:4;:11;:15;2454:148;;;2489:53;2518:17;2537:4;2489:28;;;:53;;:::i;:::-;;2454:148;;;2573:18;:16;;;:18;;:::i;:::-;2454:148;2264:344;;:::o;1671:281::-;1781:1;1748:17;:29;;;:34;1744:119;;1834:17;1805:47;;;;;;;;;;;:::i;:::-;;;;;;;;1744:119;1928:17;1872:47;811:66;1899:19;;1872:26;;;:47;;:::i;:::-;:53;;;:73;;;;;;;;;;;;;;;;;;1671:281;:::o;4691:549:5:-;4774:12;4798;4813:47;4847:6;4855:4;4813:33;;;:47;;:::i;:::-;4798:62;;4874:7;:72;;;;;4918:1;4886:29;:27;;;:29;;:::i;:::-;:33;:59;;;;4944:1;4923:6;:18;;;:22;4886:59;4874:72;4870:364;;;4969:25;:23;;;:25;;:::i;:::-;4962:32;;;;;4870:364;5015:7;5011:223;;;5062:6;5045:24;;;;;;;;;;;:::i;:::-;;;;;;;;5011:223;5122:1;5090:29;:27;;;:29;;:::i;:::-;:33;5086:148;;;5139:27;:25;;;:27;;:::i;:::-;5086:148;;;5204:19;;;;;;;;;;;;;;5086:148;4788:452;4691:549;;;;;:::o;6113:122:2:-;6175:1;6163:9;:13;6159:70;;;6199:19;;;;;;;;;;;;;;6159:70;6113:122::o;1899:163:8:-;1960:21;2042:4;2032:14;;1899:163;;;:::o;3383:242:7:-;3466:12;3604:4;3598;3591;3585:11;3578:4;3572;3568:15;3560:6;3553:5;3540:69;3529:80;;3383:242;;;;:::o;4463:152::-;4512:12;4583:16;4575:24;;4463:152;:::o;4698:334::-;4743:19;4829:4;4823:11;4813:21;;4862:16;4854:6;4847:32;4932:16;4926:4;4919;4911:6;4907:17;4892:57;4997:16;4991:4;4987:27;4979:6;4975:40;4969:4;4962:54;4698:334;:::o;5099:223::-;5203:4;5197:11;5247:16;5241:4;5236:3;5221:43;5289:16;5284:3;5277:29;7:75:9;40:6;73:2;67:9;57:19;;7:75;:::o;88:117::-;197:1;194;187:12;211:117;320:1;317;310:12;334:126;371:7;411:42;404:5;400:54;389:65;;334:126;;;:::o;466:96::-;503:7;532:24;550:5;532:24;:::i;:::-;521:35;;466:96;;;:::o;568:122::-;641:24;659:5;641:24;:::i;:::-;634:5;631:35;621:63;;680:1;677;670:12;621:63;568:122;:::o;696:143::-;753:5;784:6;778:13;769:22;;800:33;827:5;800:33;:::i;:::-;696:143;;;;:::o;845:117::-;954:1;951;944:12;968:117;1077:1;1074;1067:12;1091:102;1132:6;1183:2;1179:7;1174:2;1167:5;1163:14;1159:28;1149:38;;1091:102;;;:::o;1199:180::-;1247:77;1244:1;1237:88;1344:4;1341:1;1334:15;1368:4;1365:1;1358:15;1385:281;1468:27;1490:4;1468:27;:::i;:::-;1460:6;1456:40;1598:6;1586:10;1583:22;1562:18;1550:10;1547:34;1544:62;1541:88;;;1609:18;;:::i;:::-;1541:88;1649:10;1645:2;1638:22;1428:238;1385:281;;:::o;1672:129::-;1706:6;1733:20;;:::i;:::-;1723:30;;1762:33;1790:4;1782:6;1762:33;:::i;:::-;1672:129;;;:::o;1807:307::-;1868:4;1958:18;1950:6;1947:30;1944:56;;;1980:18;;:::i;:::-;1944:56;2018:29;2040:6;2018:29;:::i;:::-;2010:37;;2102:4;2096;2092:15;2084:23;;1807:307;;;:::o;2120:139::-;2209:6;2204:3;2199;2193:23;2250:1;2241:6;2236:3;2232:16;2225:27;2120:139;;;:::o;2265:432::-;2353:5;2378:65;2394:48;2435:6;2394:48;:::i;:::-;2378:65;:::i;:::-;2369:74;;2466:6;2459:5;2452:21;2504:4;2497:5;2493:16;2542:3;2533:6;2528:3;2524:16;2521:25;2518:112;;;2549:79;;:::i;:::-;2518:112;2639:52;2684:6;2679:3;2674;2639:52;:::i;:::-;2359:338;2265:432;;;;;:::o;2716:353::-;2782:5;2831:3;2824:4;2816:6;2812:17;2808:27;2798:122;;2839:79;;:::i;:::-;2798:122;2949:6;2943:13;2974:89;3059:3;3051:6;3044:4;3036:6;3032:17;2974:89;:::i;:::-;2965:98;;2788:281;2716:353;;;;:::o;3075:678::-;3163:6;3171;3220:2;3208:9;3199:7;3195:23;3191:32;3188:119;;;3226:79;;:::i;:::-;3188:119;3346:1;3371:64;3427:7;3418:6;3407:9;3403:22;3371:64;:::i;:::-;3361:74;;3317:128;3505:2;3494:9;3490:18;3484:25;3536:18;3528:6;3525:30;3522:117;;;3558:79;;:::i;:::-;3522:117;3663:73;3728:7;3719:6;3708:9;3704:22;3663:73;:::i;:::-;3653:83;;3455:291;3075:678;;;;;:::o;3759:118::-;3846:24;3864:5;3846:24;:::i;:::-;3841:3;3834:37;3759:118;;:::o;3883:222::-;3976:4;4014:2;4003:9;3999:18;3991:26;;4027:71;4095:1;4084:9;4080:17;4071:6;4027:71;:::i;:::-;3883:222;;;;:::o;600:1117:1:-;;;;;;;"
    },
    "deployedBytecode": {
      "functionDebugData": {
        "@_387": {
          "entryPoint": null,
          "id": 387,
          "parameterSlots": 0,
          "returnSlots": 0
        },
        "@_delegate_363": {
          "entryPoint": 38,
          "id": 363,
          "parameterSlots": 1,
          "returnSlots": 0
        },
        "@_fallback_379": {
          "entryPoint": 12,
          "id": 379,
          "parameterSlots": 0,
          "returnSlots": 0
        },
        "@_implementation_57": {
          "entryPoint": 26,
          "id": 57,
          "parameterSlots": 0,
          "returnSlots": 1
        },
        "@getAddressSlot_1004": {
          "entryPoint": 149,
          "id": 1004,
          "parameterSlots": 1,
          "returnSlots": 1
        },
        "@getImplementation_104": {
          "entryPoint": 68,
          "id": 104,
          "parameterSlots": 0,
          "returnSlots": 1
        }
      },
      "generatedSources": [],
      "immutableReferences": {},
      "linkReferences": {},
      "object": "6080604052600a600c565b005b60186014601a565b6026565b565b5f60216044565b905090565b365f5f375f5f365f845af43d5f5f3e805f81146040573d5ff35b3d5ffd5b5f606e7f360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc5f1b6095565b5f015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff16905090565b5f81905091905056fea26469706673582212208de6373c99e9ec49aa56a5eedfa2fa01d085b8417fd1bb5754ac3f695593519764736f6c634300081e0033",
      "opcodes": "PUSH1 0x80 PUSH1 0x40 MSTORE PUSH1 0xA PUSH1 0xC JUMP JUMPDEST STOP JUMPDEST PUSH1 0x18 PUSH1 0x14 PUSH1 0x1A JUMP JUMPDEST PUSH1 0x26 JUMP JUMPDEST JUMP JUMPDEST PUSH0 PUSH1 0x21 PUSH1 0x44 JUMP JUMPDEST SWAP1 POP SWAP1 JUMP JUMPDEST CALLDATASIZE PUSH0 PUSH0 CALLDATACOPY PUSH0 PUSH0 CALLDATASIZE PUSH0 DUP5 GAS DELEGATECALL RETURNDATASIZE PUSH0 PUSH0 RETURNDATACOPY DUP1 PUSH0 DUP2 EQ PUSH1 0x40 JUMPI RETURNDATASIZE PUSH0 RETURN JUMPDEST RETURNDATASIZE PUSH0 REVERT JUMPDEST PUSH0 PUSH1 0x6E PUSH32 0x360894A13BA1A3210667C828492DB98DCA3E2076CC3735A920A3CA505D382BBC PUSH0 SHL PUSH1 0x95 JUMP JUMPDEST PUSH0 ADD PUSH0 SWAP1 SLOAD SWAP1 PUSH2 0x100 EXP SWAP1 DIV PUSH20 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF AND SWAP1 POP SWAP1 JUMP JUMPDEST PUSH0 DUP2 SWAP1 POP SWAP2 SWAP1 POP JUMP INVALID LOG2 PUSH5 0x6970667358 0x22 SLT KECCAK256 DUP14 DUPN 0x37 EXTCODECOPY SWAP10 0xE9 EOFCREATE 0x49 0xAA JUMP 0xA5 RETURNCONTRACT 0xDF LOG2 STATICCALL ADD 0xD0 DUP6 0xB8 COINBASE PUSH32 0xD1BB5754AC3F695593519764736F6C634300081E003300000000000000000000 ",
      "sourceMap": "600:1117:1:-:0;;;2676:11:3;:9;:11::i;:::-;600:1117:1;2350:83:3;2398:28;2408:17;:15;:17::i;:::-;2398:9;:28::i;:::-;2350:83::o;1583:132:1:-;1650:7;1676:32;:30;:32::i;:::-;1669:39;;1583:132;:::o;949:922:3:-;1293:14;1287:4;1281;1268:40;1513:4;1507;1491:14;1485:4;1469:14;1462:5;1449:69;1598:16;1592:4;1586;1571:44;1636:6;1708:1;1703:69;;;;1824:16;1818:4;1811:30;1703:69;1741:16;1735:4;1728:30;1441:138:2;1493:7;1519:47;811:66;1546:19;;1519:26;:47::i;:::-;:53;;;;;;;;;;;;1512:60;;1441:138;:::o;1899:163:8:-;1960:21;2042:4;2032:14;;1899:163;;;:::o"
    },
    "gasEstimates": {
      "creation": {
        "codeDepositCost": "42400",
        "executionCost": "infinite",
        "totalCost": "infinite"
      },
      "external": {
        "": "infinite"
      },
      "internal": {
        "_implementation()": "2243"
      }
    },
    "methodIdentifiers": {}
  },
  "metadata": "{\"compiler\":{\"version\":\"0.8.30+commit.73712a01\"},\"language\":\"Solidity\",\"output\":{\"abi\":[{\"inputs\":[{\"internalType\":\"address\",\"name\":\"implementation\",\"type\":\"address\"},{\"internalType\":\"bytes\",\"name\":\"_data\",\"type\":\"bytes\"}],\"stateMutability\":\"payable\",\"type\":\"constructor\"},{\"inputs\":[{\"internalType\":\"address\",\"name\":\"target\",\"type\":\"address\"}],\"name\":\"AddressEmptyCode\",\"type\":\"error\"},{\"inputs\":[{\"internalType\":\"address\",\"name\":\"implementation\",\"type\":\"address\"}],\"name\":\"ERC1967InvalidImplementation\",\"type\":\"error\"},{\"inputs\":[],\"name\":\"ERC1967NonPayable\",\"type\":\"error\"},{\"inputs\":[],\"name\":\"FailedCall\",\"type\":\"error\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"address\",\"name\":\"implementation\",\"type\":\"address\"}],\"name\":\"Upgraded\",\"type\":\"event\"},{\"stateMutability\":\"payable\",\"type\":\"fallback\"}],\"devdoc\":{\"details\":\"This contract implements an upgradeable proxy. It is upgradeable because calls are delegated to an implementation address that can be changed. This address is stored in storage in the location specified by https://eips.ethereum.org/EIPS/eip-1967[ERC-1967], so that it doesn't conflict with the storage layout of the implementation behind the proxy.\",\"errors\":{\"AddressEmptyCode(address)\":[{\"details\":\"There's no code at `target` (it is not a contract).\"}],\"ERC1967InvalidImplementation(address)\":[{\"details\":\"The `implementation` of the proxy is invalid.\"}],\"ERC1967NonPayable()\":[{\"details\":\"An upgrade function sees `msg.value > 0` that may be lost.\"}],\"FailedCall()\":[{\"details\":\"A call to an address target failed. The target may have reverted.\"}]},\"events\":{\"Upgraded(address)\":{\"details\":\"Emitted when the implementation is upgraded.\"}},\"kind\":\"dev\",\"methods\":{\"constructor\":{\"details\":\"Initializes the upgradeable proxy with an initial implementation specified by `implementation`. If `_data` is nonempty, it's used as data in a delegate call to `implementation`. This will typically be an encoded function call, and allows initializing the storage of the proxy like a Solidity constructor. Requirements: - If `data` is empty, `msg.value` must be zero.\"}},\"version\":1},\"userdoc\":{\"kind\":\"user\",\"methods\":{},\"version\":1}},\"settings\":{\"compilationTarget\":{\"npm/@openzeppelin/contracts@5.5.0/proxy/ERC1967/ERC1967Proxy.sol\":\"ERC1967Proxy\"},\"evmVersion\":\"prague\",\"libraries\":{},\"metadata\":{\"bytecodeHash\":\"ipfs\",\"useLiteralContent\":true},\"optimizer\":{\"enabled\":false,\"runs\":200},\"remappings\":[]},\"sources\":{\"npm/@openzeppelin/contracts@5.5.0/interfaces/IERC1967.sol\":{\"content\":\"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.4.0) (interfaces/IERC1967.sol)\\n\\npragma solidity >=0.4.11;\\n\\n/**\\n * @dev ERC-1967: Proxy Storage Slots. This interface contains the events defined in the ERC.\\n */\\ninterface IERC1967 {\\n    /**\\n     * @dev Emitted when the implementation is upgraded.\\n     */\\n    event Upgraded(address indexed implementation);\\n\\n    /**\\n     * @dev Emitted when the admin account has changed.\\n     */\\n    event AdminChanged(address previousAdmin, address newAdmin);\\n\\n    /**\\n     * @dev Emitted when the beacon is changed.\\n     */\\n    event BeaconUpgraded(address indexed beacon);\\n}\\n\",\"keccak256\":\"0xbf2aefe54b76d7f7bcd4f6da1080b7b1662611937d870b880db584d09cea56b5\",\"license\":\"MIT\"},\"npm/@openzeppelin/contracts@5.5.0/proxy/ERC1967/ERC1967Proxy.sol\":{\"content\":\"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.2.0) (proxy/ERC1967/ERC1967Proxy.sol)\\n\\npragma solidity ^0.8.22;\\n\\nimport {Proxy} from \\\"../Proxy.sol\\\";\\nimport {ERC1967Utils} from \\\"./ERC1967Utils.sol\\\";\\n\\n/**\\n * @dev This contract implements an upgradeable proxy. It is upgradeable because calls are delegated to an\\n * implementation address that can be changed. This address is stored in storage in the location specified by\\n * https://eips.ethereum.org/EIPS/eip-1967[ERC-1967], so that it doesn't conflict with the storage layout of the\\n * implementation behind the proxy.\\n */\\ncontract ERC1967Proxy is Proxy {\\n    /**\\n     * @dev Initializes the upgradeable proxy with an initial implementation specified by `implementation`.\\n     *\\n     * If `_data` is nonempty, it's used as data in a delegate call to `implementation`. This will typically be an\\n     * encoded function call, and allows initializing the storage of the proxy like a Solidity constructor.\\n     *\\n     * Requirements:\\n     *\\n     * - If `data` is empty, `msg.value` must be zero.\\n     */\\n    constructor(address implementation, bytes memory _data) payable {\\n        ERC1967Utils.upgradeToAndCall(implementation, _data);\\n    }\\n\\n    /**\\n     * @dev Returns the current implementation address.\\n     *\\n     * TIP: To get this value clients can read directly from the storage slot shown below (specified by ERC-1967) using\\n     * the https://eth.wiki/json-rpc/API#eth_getstorageat[`eth_getStorageAt`] RPC call.\\n     * `0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc`\\n     */\\n    function _implementation() internal view virtual override returns (address) {\\n        return ERC1967Utils.getImplementation();\\n    }\\n}\\n\",\"keccak256\":\"0xa3066ff86b94128a9d3956a63a0511fa1aae41bd455772ab587b32ff322acb2e\",\"license\":\"MIT\"},\"npm/@openzeppelin/contracts@5.5.0/proxy/ERC1967/ERC1967Utils.sol\":{\"content\":\"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.4.0) (proxy/ERC1967/ERC1967Utils.sol)\\n\\npragma solidity ^0.8.21;\\n\\nimport {IBeacon} from \\\"../beacon/IBeacon.sol\\\";\\nimport {IERC1967} from \\\"../../interfaces/IERC1967.sol\\\";\\nimport {Address} from \\\"../../utils/Address.sol\\\";\\nimport {StorageSlot} from \\\"../../utils/StorageSlot.sol\\\";\\n\\n/**\\n * @dev This library provides getters and event emitting update functions for\\n * https://eips.ethereum.org/EIPS/eip-1967[ERC-1967] slots.\\n */\\nlibrary ERC1967Utils {\\n    /**\\n     * @dev Storage slot with the address of the current implementation.\\n     * This is the keccak-256 hash of \\\"eip1967.proxy.implementation\\\" subtracted by 1.\\n     */\\n    // solhint-disable-next-line private-vars-leading-underscore\\n    bytes32 internal constant IMPLEMENTATION_SLOT = 0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc;\\n\\n    /**\\n     * @dev The `implementation` of the proxy is invalid.\\n     */\\n    error ERC1967InvalidImplementation(address implementation);\\n\\n    /**\\n     * @dev The `admin` of the proxy is invalid.\\n     */\\n    error ERC1967InvalidAdmin(address admin);\\n\\n    /**\\n     * @dev The `beacon` of the proxy is invalid.\\n     */\\n    error ERC1967InvalidBeacon(address beacon);\\n\\n    /**\\n     * @dev An upgrade function sees `msg.value > 0` that may be lost.\\n     */\\n    error ERC1967NonPayable();\\n\\n    /**\\n     * @dev Returns the current implementation address.\\n     */\\n    function getImplementation() internal view returns (address) {\\n        return StorageSlot.getAddressSlot(IMPLEMENTATION_SLOT).value;\\n    }\\n\\n    /**\\n     * @dev Stores a new address in the ERC-1967 implementation slot.\\n     */\\n    function _setImplementation(address newImplementation) private {\\n        if (newImplementation.code.length == 0) {\\n            revert ERC1967InvalidImplementation(newImplementation);\\n        }\\n        StorageSlot.getAddressSlot(IMPLEMENTATION_SLOT).value = newImplementation;\\n    }\\n\\n    /**\\n     * @dev Performs implementation upgrade with additional setup call if data is nonempty.\\n     * This function is payable only if the setup call is performed, otherwise `msg.value` is rejected\\n     * to avoid stuck value in the contract.\\n     *\\n     * Emits an {IERC1967-Upgraded} event.\\n     */\\n    function upgradeToAndCall(address newImplementation, bytes memory data) internal {\\n        _setImplementation(newImplementation);\\n        emit IERC1967.Upgraded(newImplementation);\\n\\n        if (data.length > 0) {\\n            Address.functionDelegateCall(newImplementation, data);\\n        } else {\\n            _checkNonPayable();\\n        }\\n    }\\n\\n    /**\\n     * @dev Storage slot with the admin of the contract.\\n     * This is the keccak-256 hash of \\\"eip1967.proxy.admin\\\" subtracted by 1.\\n     */\\n    // solhint-disable-next-line private-vars-leading-underscore\\n    bytes32 internal constant ADMIN_SLOT = 0xb53127684a568b3173ae13b9f8a6016e243e63b6e8ee1178d6a717850b5d6103;\\n\\n    /**\\n     * @dev Returns the current admin.\\n     *\\n     * TIP: To get this value clients can read directly from the storage slot shown below (specified by ERC-1967) using\\n     * the https://eth.wiki/json-rpc/API#eth_getstorageat[`eth_getStorageAt`] RPC call.\\n     * `0xb53127684a568b3173ae13b9f8a6016e243e63b6e8ee1178d6a717850b5d6103`\\n     */\\n    function getAdmin() internal view returns (address) {\\n        return StorageSlot.getAddressSlot(ADMIN_SLOT).value;\\n    }\\n\\n    /**\\n     * @dev Stores a new address in the ERC-1967 admin slot.\\n     */\\n    function _setAdmin(address newAdmin) private {\\n        if (newAdmin == address(0)) {\\n            revert ERC1967InvalidAdmin(address(0));\\n        }\\n        StorageSlot.getAddressSlot(ADMIN_SLOT).value = newAdmin;\\n    }\\n\\n    /**\\n     * @dev Changes the admin of the proxy.\\n     *\\n     * Emits an {IERC1967-AdminChanged} event.\\n     */\\n    function changeAdmin(address newAdmin) internal {\\n        emit IERC1967.AdminChanged(getAdmin(), newAdmin);\\n        _setAdmin(newAdmin);\\n    }\\n\\n    /**\\n     * @dev The storage slot of the UpgradeableBeacon contract which defines the implementation for this proxy.\\n     * This is the keccak-256 hash of \\\"eip1967.proxy.beacon\\\" subtracted by 1.\\n     */\\n    // solhint-disable-next-line private-vars-leading-underscore\\n    bytes32 internal constant BEACON_SLOT = 0xa3f0ad74e5423aebfd80d3ef4346578335a9a72aeaee59ff6cb3582b35133d50;\\n\\n    /**\\n     * @dev Returns the current beacon.\\n     */\\n    function getBeacon() internal view returns (address) {\\n        return StorageSlot.getAddressSlot(BEACON_SLOT).value;\\n    }\\n\\n    /**\\n     * @dev Stores a new beacon in the ERC-1967 beacon slot.\\n     */\\n    function _setBeacon(address newBeacon) private {\\n        if (newBeacon.code.length == 0) {\\n            revert ERC1967InvalidBeacon(newBeacon);\\n        }\\n\\n        StorageSlot.getAddressSlot(BEACON_SLOT).value = newBeacon;\\n\\n        address beaconImplementation = IBeacon(newBeacon).implementation();\\n        if (beaconImplementation.code.length == 0) {\\n            revert ERC1967InvalidImplementation(beaconImplementation);\\n        }\\n    }\\n\\n    /**\\n     * @dev Change the beacon and trigger a setup call if data is nonempty.\\n     * This function is payable only if the setup call is performed, otherwise `msg.value` is rejected\\n     * to avoid stuck value in the contract.\\n     *\\n     * Emits an {IERC1967-BeaconUpgraded} event.\\n     *\\n     * CAUTION: Invoking this function has no effect on an instance of {BeaconProxy} since v5, since\\n     * it uses an immutable beacon without looking at the value of the ERC-1967 beacon slot for\\n     * efficiency.\\n     */\\n    function upgradeBeaconToAndCall(address newBeacon, bytes memory data) internal {\\n        _setBeacon(newBeacon);\\n        emit IERC1967.BeaconUpgraded(newBeacon);\\n\\n        if (data.length > 0) {\\n            Address.functionDelegateCall(IBeacon(newBeacon).implementation(), data);\\n        } else {\\n            _checkNonPayable();\\n        }\\n    }\\n\\n    /**\\n     * @dev Reverts if `msg.value` is not zero. It can be used to avoid `msg.value` stuck in the contract\\n     * if an upgrade doesn't perform an initialization call.\\n     */\\n    function _checkNonPayable() private {\\n        if (msg.value > 0) {\\n            revert ERC1967NonPayable();\\n        }\\n    }\\n}\\n\",\"keccak256\":\"0xa1ad192cd45317c788618bef5cb1fb3ca4ce8b230f6433ac68cc1d850fb81618\",\"license\":\"MIT\"},\"npm/@openzeppelin/contracts@5.5.0/proxy/Proxy.sol\":{\"content\":\"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.5.0) (proxy/Proxy.sol)\\n\\npragma solidity ^0.8.20;\\n\\n/**\\n * @dev This abstract contract provides a fallback function that delegates all calls to another contract using the EVM\\n * instruction `delegatecall`. We refer to the second contract as the _implementation_ behind the proxy, and it has to\\n * be specified by overriding the virtual {_implementation} function.\\n *\\n * Additionally, delegation to the implementation can be triggered manually through the {_fallback} function, or to a\\n * different contract through the {_delegate} function.\\n *\\n * The success and return data of the delegated call will be returned back to the caller of the proxy.\\n */\\nabstract contract Proxy {\\n    /**\\n     * @dev Delegates the current call to `implementation`.\\n     *\\n     * This function does not return to its internal call site, it will return directly to the external caller.\\n     */\\n    function _delegate(address implementation) internal virtual {\\n        assembly {\\n            // Copy msg.data. We take full control of memory in this inline assembly\\n            // block because it will not return to Solidity code. We overwrite the\\n            // Solidity scratch pad at memory position 0.\\n            calldatacopy(0x00, 0x00, calldatasize())\\n\\n            // Call the implementation.\\n            // out and outsize are 0 because we don't know the size yet.\\n            let result := delegatecall(gas(), implementation, 0x00, calldatasize(), 0x00, 0x00)\\n\\n            // Copy the returned data.\\n            returndatacopy(0x00, 0x00, returndatasize())\\n\\n            switch result\\n            // delegatecall returns 0 on error.\\n            case 0 {\\n                revert(0x00, returndatasize())\\n            }\\n            default {\\n                return(0x00, returndatasize())\\n            }\\n        }\\n    }\\n\\n    /**\\n     * @dev This is a virtual function that should be overridden so it returns the address to which the fallback\\n     * function and {_fallback} should delegate.\\n     */\\n    function _implementation() internal view virtual returns (address);\\n\\n    /**\\n     * @dev Delegates the current call to the address returned by `_implementation()`.\\n     *\\n     * This function does not return to its internal call site, it will return directly to the external caller.\\n     */\\n    function _fallback() internal virtual {\\n        _delegate(_implementation());\\n    }\\n\\n    /**\\n     * @dev Fallback function that delegates calls to the address returned by `_implementation()`. Will run if no other\\n     * function in the contract matches the call data.\\n     */\\n    fallback() external payable virtual {\\n        _fallback();\\n    }\\n}\\n\",\"keccak256\":\"0x80935e4fae2c414f4e7789e13a820d06901182a5733ab006f8d68b5b09db993f\",\"license\":\"MIT\"},\"npm/@openzeppelin/contracts@5.5.0/proxy/beacon/IBeacon.sol\":{\"content\":\"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.4.0) (proxy/beacon/IBeacon.sol)\\n\\npragma solidity >=0.4.16;\\n\\n/**\\n * @dev This is the interface that {BeaconProxy} expects of its beacon.\\n */\\ninterface IBeacon {\\n    /**\\n     * @dev Must return an address that can be used as a delegate call target.\\n     *\\n     * {UpgradeableBeacon} will check that this address is a contract.\\n     */\\n    function implementation() external view returns (address);\\n}\\n\",\"keccak256\":\"0x20462ddb2665e9521372c76b001d0ce196e59dbbd989de9af5576cad0bd5628b\",\"license\":\"MIT\"},\"npm/@openzeppelin/contracts@5.5.0/utils/Address.sol\":{\"content\":\"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.5.0) (utils/Address.sol)\\n\\npragma solidity ^0.8.20;\\n\\nimport {Errors} from \\\"./Errors.sol\\\";\\nimport {LowLevelCall} from \\\"./LowLevelCall.sol\\\";\\n\\n/**\\n * @dev Collection of functions related to the address type\\n */\\nlibrary Address {\\n    /**\\n     * @dev There's no code at `target` (it is not a contract).\\n     */\\n    error AddressEmptyCode(address target);\\n\\n    /**\\n     * @dev Replacement for Solidity's `transfer`: sends `amount` wei to\\n     * `recipient`, forwarding all available gas and reverting on errors.\\n     *\\n     * https://eips.ethereum.org/EIPS/eip-1884[EIP1884] increases the gas cost\\n     * of certain opcodes, possibly making contracts go over the 2300 gas limit\\n     * imposed by `transfer`, making them unable to receive funds via\\n     * `transfer`. {sendValue} removes this limitation.\\n     *\\n     * https://consensys.net/diligence/blog/2019/09/stop-using-soliditys-transfer-now/[Learn more].\\n     *\\n     * IMPORTANT: because control is transferred to `recipient`, care must be\\n     * taken to not create reentrancy vulnerabilities. Consider using\\n     * {ReentrancyGuard} or the\\n     * https://solidity.readthedocs.io/en/v0.8.20/security-considerations.html#use-the-checks-effects-interactions-pattern[checks-effects-interactions pattern].\\n     */\\n    function sendValue(address payable recipient, uint256 amount) internal {\\n        if (address(this).balance < amount) {\\n            revert Errors.InsufficientBalance(address(this).balance, amount);\\n        }\\n        if (LowLevelCall.callNoReturn(recipient, amount, \\\"\\\")) {\\n            // call successful, nothing to do\\n            return;\\n        } else if (LowLevelCall.returnDataSize() > 0) {\\n            LowLevelCall.bubbleRevert();\\n        } else {\\n            revert Errors.FailedCall();\\n        }\\n    }\\n\\n    /**\\n     * @dev Performs a Solidity function call using a low level `call`. A\\n     * plain `call` is an unsafe replacement for a function call: use this\\n     * function instead.\\n     *\\n     * If `target` reverts with a revert reason or custom error, it is bubbled\\n     * up by this function (like regular Solidity function calls). However, if\\n     * the call reverted with no returned reason, this function reverts with a\\n     * {Errors.FailedCall} error.\\n     *\\n     * Returns the raw returned data. To convert to the expected return value,\\n     * use https://solidity.readthedocs.io/en/latest/units-and-global-variables.html?highlight=abi.decode#abi-encoding-and-decoding-functions[`abi.decode`].\\n     *\\n     * Requirements:\\n     *\\n     * - `target` must be a contract.\\n     * - calling `target` with `data` must not revert.\\n     */\\n    function functionCall(address target, bytes memory data) internal returns (bytes memory) {\\n        return functionCallWithValue(target, data, 0);\\n    }\\n\\n    /**\\n     * @dev Same as {xref-Address-functionCall-address-bytes-}[`functionCall`],\\n     * but also transferring `value` wei to `target`.\\n     *\\n     * Requirements:\\n     *\\n     * - the calling contract must have an ETH balance of at least `value`.\\n     * - the called Solidity function must be `payable`.\\n     */\\n    function functionCallWithValue(address target, bytes memory data, uint256 value) internal returns (bytes memory) {\\n        if (address(this).balance < value) {\\n            revert Errors.InsufficientBalance(address(this).balance, value);\\n        }\\n        bool success = LowLevelCall.callNoReturn(target, value, data);\\n        if (success && (LowLevelCall.returnDataSize() > 0 || target.code.length > 0)) {\\n            return LowLevelCall.returnData();\\n        } else if (success) {\\n            revert AddressEmptyCode(target);\\n        } else if (LowLevelCall.returnDataSize() > 0) {\\n            LowLevelCall.bubbleRevert();\\n        } else {\\n            revert Errors.FailedCall();\\n        }\\n    }\\n\\n    /**\\n     * @dev Same as {xref-Address-functionCall-address-bytes-}[`functionCall`],\\n     * but performing a static call.\\n     */\\n    function functionStaticCall(address target, bytes memory data) internal view returns (bytes memory) {\\n        bool success = LowLevelCall.staticcallNoReturn(target, data);\\n        if (success && (LowLevelCall.returnDataSize() > 0 || target.code.length > 0)) {\\n            return LowLevelCall.returnData();\\n        } else if (success) {\\n            revert AddressEmptyCode(target);\\n        } else if (LowLevelCall.returnDataSize() > 0) {\\n            LowLevelCall.bubbleRevert();\\n        } else {\\n            revert Errors.FailedCall();\\n        }\\n    }\\n\\n    /**\\n     * @dev Same as {xref-Address-functionCall-address-bytes-}[`functionCall`],\\n     * but performing a delegate call.\\n     */\\n    function functionDelegateCall(address target, bytes memory data) internal returns (bytes memory) {\\n        bool success = LowLevelCall.delegatecallNoReturn(target, data);\\n        if (success && (LowLevelCall.returnDataSize() > 0 || target.code.length > 0)) {\\n            return LowLevelCall.returnData();\\n        } else if (success) {\\n            revert AddressEmptyCode(target);\\n        } else if (LowLevelCall.returnDataSize() > 0) {\\n            LowLevelCall.bubbleRevert();\\n        } else {\\n            revert Errors.FailedCall();\\n        }\\n    }\\n\\n    /**\\n     * @dev Tool to verify that a low level call to smart-contract was successful, and reverts if the target\\n     * was not a contract or bubbling up the revert reason (falling back to {Errors.FailedCall}) in case\\n     * of an unsuccessful call.\\n     *\\n     * NOTE: This function is DEPRECATED and may be removed in the next major release.\\n     */\\n    function verifyCallResultFromTarget(\\n        address target,\\n        bool success,\\n        bytes memory returndata\\n    ) internal view returns (bytes memory) {\\n        // only check if target is a contract if the call was successful and the return data is empty\\n        // otherwise we already know that it was a contract\\n        if (success && (returndata.length > 0 || target.code.length > 0)) {\\n            return returndata;\\n        } else if (success) {\\n            revert AddressEmptyCode(target);\\n        } else if (returndata.length > 0) {\\n            LowLevelCall.bubbleRevert(returndata);\\n        } else {\\n            revert Errors.FailedCall();\\n        }\\n    }\\n\\n    /**\\n     * @dev Tool to verify that a low level call was successful, and reverts if it wasn't, either by bubbling the\\n     * revert reason or with a default {Errors.FailedCall} error.\\n     */\\n    function verifyCallResult(bool success, bytes memory returndata) internal pure returns (bytes memory) {\\n        if (success) {\\n            return returndata;\\n        } else if (returndata.length > 0) {\\n            LowLevelCall.bubbleRevert(returndata);\\n        } else {\\n            revert Errors.FailedCall();\\n        }\\n    }\\n}\\n\",\"keccak256\":\"0x0fa9e0d3a859900b5a46f70a03c73adf259603d5e05027a37fe0b45529d85346\",\"license\":\"MIT\"},\"npm/@openzeppelin/contracts@5.5.0/utils/Errors.sol\":{\"content\":\"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.1.0) (utils/Errors.sol)\\n\\npragma solidity ^0.8.20;\\n\\n/**\\n * @dev Collection of common custom errors used in multiple contracts\\n *\\n * IMPORTANT: Backwards compatibility is not guaranteed in future versions of the library.\\n * It is recommended to avoid relying on the error API for critical functionality.\\n *\\n * _Available since v5.1._\\n */\\nlibrary Errors {\\n    /**\\n     * @dev The ETH balance of the account is not enough to perform the operation.\\n     */\\n    error InsufficientBalance(uint256 balance, uint256 needed);\\n\\n    /**\\n     * @dev A call to an address target failed. The target may have reverted.\\n     */\\n    error FailedCall();\\n\\n    /**\\n     * @dev The deployment failed.\\n     */\\n    error FailedDeployment();\\n\\n    /**\\n     * @dev A necessary precompile is missing.\\n     */\\n    error MissingPrecompile(address);\\n}\\n\",\"keccak256\":\"0x6afa713bfd42cf0f7656efa91201007ac465e42049d7de1d50753a373648c123\",\"license\":\"MIT\"},\"npm/@openzeppelin/contracts@5.5.0/utils/LowLevelCall.sol\":{\"content\":\"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.5.0) (utils/LowLevelCall.sol)\\n\\npragma solidity ^0.8.20;\\n\\n/**\\n * @dev Library of low level call functions that implement different calling strategies to deal with the return data.\\n *\\n * WARNING: Using this library requires an advanced understanding of Solidity and how the EVM works. It is recommended\\n * to use the {Address} library instead.\\n */\\nlibrary LowLevelCall {\\n    /// @dev Performs a Solidity function call using a low level `call` and ignoring the return data.\\n    function callNoReturn(address target, bytes memory data) internal returns (bool success) {\\n        return callNoReturn(target, 0, data);\\n    }\\n\\n    /// @dev Same as {callNoReturn}, but allows to specify the value to be sent in the call.\\n    function callNoReturn(address target, uint256 value, bytes memory data) internal returns (bool success) {\\n        assembly (\\\"memory-safe\\\") {\\n            success := call(gas(), target, value, add(data, 0x20), mload(data), 0x00, 0x00)\\n        }\\n    }\\n\\n    /// @dev Performs a Solidity function call using a low level `call` and returns the first 64 bytes of the result\\n    /// in the scratch space of memory. Useful for functions that return a tuple of single-word values.\\n    ///\\n    /// WARNING: Do not assume that the results are zero if `success` is false. Memory can be already allocated\\n    /// and this function doesn't zero it out.\\n    function callReturn64Bytes(\\n        address target,\\n        bytes memory data\\n    ) internal returns (bool success, bytes32 result1, bytes32 result2) {\\n        return callReturn64Bytes(target, 0, data);\\n    }\\n\\n    /// @dev Same as {callReturnBytes32Pair}, but allows to specify the value to be sent in the call.\\n    function callReturn64Bytes(\\n        address target,\\n        uint256 value,\\n        bytes memory data\\n    ) internal returns (bool success, bytes32 result1, bytes32 result2) {\\n        assembly (\\\"memory-safe\\\") {\\n            success := call(gas(), target, value, add(data, 0x20), mload(data), 0x00, 0x40)\\n            result1 := mload(0x00)\\n            result2 := mload(0x20)\\n        }\\n    }\\n\\n    /// @dev Performs a Solidity function call using a low level `staticcall` and ignoring the return data.\\n    function staticcallNoReturn(address target, bytes memory data) internal view returns (bool success) {\\n        assembly (\\\"memory-safe\\\") {\\n            success := staticcall(gas(), target, add(data, 0x20), mload(data), 0x00, 0x00)\\n        }\\n    }\\n\\n    /// @dev Performs a Solidity function call using a low level `staticcall` and returns the first 64 bytes of the result\\n    /// in the scratch space of memory. Useful for functions that return a tuple of single-word values.\\n    ///\\n    /// WARNING: Do not assume that the results are zero if `success` is false. Memory can be already allocated\\n    /// and this function doesn't zero it out.\\n    function staticcallReturn64Bytes(\\n        address target,\\n        bytes memory data\\n    ) internal view returns (bool success, bytes32 result1, bytes32 result2) {\\n        assembly (\\\"memory-safe\\\") {\\n            success := staticcall(gas(), target, add(data, 0x20), mload(data), 0x00, 0x40)\\n            result1 := mload(0x00)\\n            result2 := mload(0x20)\\n        }\\n    }\\n\\n    /// @dev Performs a Solidity function call using a low level `delegatecall` and ignoring the return data.\\n    function delegatecallNoReturn(address target, bytes memory data) internal returns (bool success) {\\n        assembly (\\\"memory-safe\\\") {\\n            success := delegatecall(gas(), target, add(data, 0x20), mload(data), 0x00, 0x00)\\n        }\\n    }\\n\\n    /// @dev Performs a Solidity function call using a low level `delegatecall` and returns the first 64 bytes of the result\\n    /// in the scratch space of memory. Useful for functions that return a tuple of single-word values.\\n    ///\\n    /// WARNING: Do not assume that the results are zero if `success` is false. Memory can be already allocated\\n    /// and this function doesn't zero it out.\\n    function delegatecallReturn64Bytes(\\n        address target,\\n        bytes memory data\\n    ) internal returns (bool success, bytes32 result1, bytes32 result2) {\\n        assembly (\\\"memory-safe\\\") {\\n            success := delegatecall(gas(), target, add(data, 0x20), mload(data), 0x00, 0x40)\\n            result1 := mload(0x00)\\n            result2 := mload(0x20)\\n        }\\n    }\\n\\n    /// @dev Returns the size of the return data buffer.\\n    function returnDataSize() internal pure returns (uint256 size) {\\n        assembly (\\\"memory-safe\\\") {\\n            size := returndatasize()\\n        }\\n    }\\n\\n    /// @dev Returns a buffer containing the return data from the last call.\\n    function returnData() internal pure returns (bytes memory result) {\\n        assembly (\\\"memory-safe\\\") {\\n            result := mload(0x40)\\n            mstore(result, returndatasize())\\n            returndatacopy(add(result, 0x20), 0x00, returndatasize())\\n            mstore(0x40, add(result, add(0x20, returndatasize())))\\n        }\\n    }\\n\\n    /// @dev Revert with the return data from the last call.\\n    function bubbleRevert() internal pure {\\n        assembly (\\\"memory-safe\\\") {\\n            let fmp := mload(0x40)\\n            returndatacopy(fmp, 0x00, returndatasize())\\n            revert(fmp, returndatasize())\\n        }\\n    }\\n\\n    function bubbleRevert(bytes memory returndata) internal pure {\\n        assembly (\\\"memory-safe\\\") {\\n            revert(add(returndata, 0x20), mload(returndata))\\n        }\\n    }\\n}\\n\",\"keccak256\":\"0x5b4802a4352474792df3107e961d1cc593e47b820c14f69d3505cb28f5a6a583\",\"license\":\"MIT\"},\"npm/@openzeppelin/contracts@5.5.0/utils/StorageSlot.sol\":{\"content\":\"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.1.0) (utils/StorageSlot.sol)\\n// This file was procedurally generated from scripts/generate/templates/StorageSlot.js.\\n\\npragma solidity ^0.8.20;\\n\\n/**\\n * @dev Library for reading and writing primitive types to specific storage slots.\\n *\\n * Storage slots are often used to avoid storage conflict when dealing with upgradeable contracts.\\n * This library helps with reading and writing to such slots without the need for inline assembly.\\n *\\n * The functions in this library return Slot structs that contain a `value` member that can be used to read or write.\\n *\\n * Example usage to set ERC-1967 implementation slot:\\n * ```solidity\\n * contract ERC1967 {\\n *     // Define the slot. Alternatively, use the SlotDerivation library to derive the slot.\\n *     bytes32 internal constant _IMPLEMENTATION_SLOT = 0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc;\\n *\\n *     function _getImplementation() internal view returns (address) {\\n *         return StorageSlot.getAddressSlot(_IMPLEMENTATION_SLOT).value;\\n *     }\\n *\\n *     function _setImplementation(address newImplementation) internal {\\n *         require(newImplementation.code.length > 0);\\n *         StorageSlot.getAddressSlot(_IMPLEMENTATION_SLOT).value = newImplementation;\\n *     }\\n * }\\n * ```\\n *\\n * TIP: Consider using this library along with {SlotDerivation}.\\n */\\nlibrary StorageSlot {\\n    struct AddressSlot {\\n        address value;\\n    }\\n\\n    struct BooleanSlot {\\n        bool value;\\n    }\\n\\n    struct Bytes32Slot {\\n        bytes32 value;\\n    }\\n\\n    struct Uint256Slot {\\n        uint256 value;\\n    }\\n\\n    struct Int256Slot {\\n        int256 value;\\n    }\\n\\n    struct StringSlot {\\n        string value;\\n    }\\n\\n    struct BytesSlot {\\n        bytes value;\\n    }\\n\\n    /**\\n     * @dev Returns an `AddressSlot` with member `value` located at `slot`.\\n     */\\n    function getAddressSlot(bytes32 slot) internal pure returns (AddressSlot storage r) {\\n        assembly (\\\"memory-safe\\\") {\\n            r.slot := slot\\n        }\\n    }\\n\\n    /**\\n     * @dev Returns a `BooleanSlot` with member `value` located at `slot`.\\n     */\\n    function getBooleanSlot(bytes32 slot) internal pure returns (BooleanSlot storage r) {\\n        assembly (\\\"memory-safe\\\") {\\n            r.slot := slot\\n        }\\n    }\\n\\n    /**\\n     * @dev Returns a `Bytes32Slot` with member `value` located at `slot`.\\n     */\\n    function getBytes32Slot(bytes32 slot) internal pure returns (Bytes32Slot storage r) {\\n        assembly (\\\"memory-safe\\\") {\\n            r.slot := slot\\n        }\\n    }\\n\\n    /**\\n     * @dev Returns a `Uint256Slot` with member `value` located at `slot`.\\n     */\\n    function getUint256Slot(bytes32 slot) internal pure returns (Uint256Slot storage r) {\\n        assembly (\\\"memory-safe\\\") {\\n            r.slot := slot\\n        }\\n    }\\n\\n    /**\\n     * @dev Returns a `Int256Slot` with member `value` located at `slot`.\\n     */\\n    function getInt256Slot(bytes32 slot) internal pure returns (Int256Slot storage r) {\\n        assembly (\\\"memory-safe\\\") {\\n            r.slot := slot\\n        }\\n    }\\n\\n    /**\\n     * @dev Returns a `StringSlot` with member `value` located at `slot`.\\n     */\\n    function getStringSlot(bytes32 slot) internal pure returns (StringSlot storage r) {\\n        assembly (\\\"memory-safe\\\") {\\n            r.slot := slot\\n        }\\n    }\\n\\n    /**\\n     * @dev Returns an `StringSlot` representation of the string storage pointer `store`.\\n     */\\n    function getStringSlot(string storage store) internal pure returns (StringSlot storage r) {\\n        assembly (\\\"memory-safe\\\") {\\n            r.slot := store.slot\\n        }\\n    }\\n\\n    /**\\n     * @dev Returns a `BytesSlot` with member `value` located at `slot`.\\n     */\\n    function getBytesSlot(bytes32 slot) internal pure returns (BytesSlot storage r) {\\n        assembly (\\\"memory-safe\\\") {\\n            r.slot := slot\\n        }\\n    }\\n\\n    /**\\n     * @dev Returns an `BytesSlot` representation of the bytes storage pointer `store`.\\n     */\\n    function getBytesSlot(bytes storage store) internal pure returns (BytesSlot storage r) {\\n        assembly (\\\"memory-safe\\\") {\\n            r.slot := store.slot\\n        }\\n    }\\n}\\n\",\"keccak256\":\"0xcf74f855663ce2ae00ed8352666b7935f6cddea2932fdf2c3ecd30a9b1cd0e97\",\"license\":\"MIT\"}},\"version\":1}",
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