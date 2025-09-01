const hre = require("hardhat");
const ethers = hre.ethers;

async function main() {
  let feetoSetter = "0xfEceA7b046b4DaFACE340c7A2fe924cf41b6d274";

  const UniswapV2Pair = await ethers.getContractFactory("UniswapV2Pair");
  const uniswapv2pair = await UniswapV2Pair.deploy({ gasLimit: 5000000 });
  await uniswapv2pair.deployed();
  console.log("UniswapV2Pair deployed to:", uniswapv2pair.address);

  const UniswapV2Factory = await ethers.getContractFactory("UniswapV2Factory");
  const uniswapV2Factory = await UniswapV2Factory.deploy(feetoSetter);
  await uniswapV2Factory.deployed();
  console.log("UniswapV2Factory deployed to:", uniswapV2Factory.address);

  const UniswapV2ERC20 = await ethers.getContractFactory("UniswapV2ERC20");
  const uniswapv2erc20 = await UniswapV2ERC20.deploy({ gasLimit: 5000000 });
  await uniswapv2erc20.deployed();
  console.log("UniswapV2ERC20 deployed to:", uniswapv2erc20.address);

  const WETH = await ethers.getContractFactory("WETH9");
  const weth = await WETH.deploy({ gasLimit: 5000000 });
  await weth.deployed();
  console.log("WETH deployed to:", weth.address);

  const UniswapV2Router01 = await ethers.getContractFactory(
    "UniswapV2Router01"
  );
  const uniswapv2router01 = await UniswapV2Router01.deploy(
    uniswapV2Factory.address,
    weth.address
  );
  await uniswapv2router01.deployed();
  console.log("UniswapV2Router01 deployed to:", uniswapv2router01.address);

  const UniswapV2Migrator = await ethers.getContractFactory(
    "UniswapV2Migrator"
  );
  const uniswapv2migrator = await UniswapV2Migrator.deploy(
    uniswapV2Factory.address,
    uniswapv2router01.address
  );
  await uniswapv2migrator.deployed();
  console.log("UniswapV2Migrator deployed to:", uniswapv2migrator.address);

  const UniswapV2Router02 = await ethers.getContractFactory(
    "UniswapV2Router02"
  );
  const uniswapv2Router02 = await UniswapV2Router02.deploy(
    uniswapV2Factory.address,
    weth.address
  );
  await uniswapv2Router02.deployed();
  console.log("UniswapV2Router02 deployed to:", uniswapv2Router02.address);

  return {
    uniswapV2Factory: uniswapV2Factory,
    uniswapv2Router02: uniswapv2Router02,
    uniswapv2router01: uniswapv2router01,
    uniswapv2pair: uniswapv2pair,
  };
}

// main().catch((error) => {
//   console.error(error);
//   process.exitCode = 1;
// });

module.exports = {
  main,
};
