// we import what we need from the #rocketh alias, see ../rocketh.ts
import {artifacts, deployScript} from "#rocketh";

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
    });

    await deployViaProxy("Grate", {
      account: deployer,
      artifact: artifacts.Grate,
      args: [],
    }, {
      owner: deployer,
      proxyContract: "UUPS",
    });
  },
  // finally you can pass tags and dependencies
  {tags: ["Counter", "Counter_deploy"]}
);