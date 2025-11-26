// we import what we need from the #rocketh alias, see ../rocketh.ts
import {artifacts, deployScript} from "#rocketh";
import {zeroAddress} from "viem";

export default deployScript(
  async ({deployViaProxy, namedAccounts}) => {
    const {deployer} = namedAccounts;

    await deployViaProxy("Grate", {
      account: deployer,
      artifact: artifacts.EmptyUpgradeable,
      args: [],
    }, {
      owner: deployer,
      proxyContract: "UUPS",
      execute: false
    });

    await deployViaProxy("Grate", {
      account: deployer,
      artifact: artifacts.Grate,
      args: [],
    }, {
      owner: deployer,
      proxyContract: "UUPS",
      execute: {
        methodName: "initialize",
        args: [zeroAddress, 100],
      },
    });
  },
  // finally you can pass tags and dependencies
  {tags: ["Counter", "Counter_deploy"]}
);