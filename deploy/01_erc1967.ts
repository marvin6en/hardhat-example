// we import what we need from the #rocketh alias, see ../rocketh.ts
import {artifacts, deployScript} from "#rocketh";

export default deployScript(
  async ({deployViaProxy, namedAccounts}) => {
    const {deployer} = namedAccounts;

    await deployViaProxy("Grate1", {
      account: deployer,
      artifact: artifacts.EmptyUpgradeable,
      args: [],
    }, {
      owner: deployer,
      // proxyContract: "UUPS",
      proxyContract: {
        type: "custom",
        artifact: artifacts.ERC1967Proxy,
        args: ["{implementation}", "{data}"],
      },
      checkProxyAdmin: false,
    });


    await deployViaProxy("Grate1", {
      account: deployer,
      artifact: artifacts.Grate,
      args: [],
    }, {
      owner: deployer,
      // proxyContract: "UUPS",
      proxyContract: {
        type: "custom",
        artifact: artifacts.ERC1967Proxy,
        args: ["{implementation}", "{data}"],
      },
      checkProxyAdmin: false,
    });
  },
  // finally you can pass tags and dependencies
  {tags: ["Counter", "Counter_deploy"]}
);