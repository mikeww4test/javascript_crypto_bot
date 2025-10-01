require("dotenv").config();
const ethers_1 = require("ethers");
const Big = require("big.js");
const ITrader = require("./artifacts/contracts/Trader.sol/Trader.json");
const { log } = require("winston");

// -- ADDRESSES -- //
const talker = process.env.ARB_CONTRACT;
const weth = "0x4200000000000000000000000000000000000006";
const token = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913"; //USDC
const router1 = "0x4752ba5DBc23f44D87826276BF6Fd6b1C372aD24";
const router2 = "0xFB7eF66a7e61224DD6FcD0D7d9C3be5C8B049b9f";

const ETH = "0x4200000000000000000000000000000000000006";
const fee1 = 500; //WETH/USDC POOL FEES
const fee2 = 1000;
const flat = 0;

const startonV2 = true;
const version0 = 2;
const version1 = 3;
const deadline = Math.floor(Date.now() / 1000) + 60 * 5;

const alc_key = process.env.ALCHEMY_API_KEY;
const RPC_WS = process.env.RPC_WS ?? "";
const provider = new ethers_1.ethers.WebSocketProvider(
 RPC_WS
);
//https://1rpc.io/zszHAFDKCGpeasDf/base

// Create Signer
const account = new ethers_1.ethers.Wallet(
  process.env.PRIVATE_KEY_OR_SEEDPHRASE,
  provider
);

async function main() {
  const swap = new ethers_1.ethers.Contract(talker, ITrader.abi, provider);
  

  //const tx2 = await swap.connect(account)._getBalance(weth);
  //const nValue = tx2;
  //const amountCoins = Number(ethers.utils.formatUnits(tx1, "ether"));

  

  //const tx3 = await swap.connect(account)._getStatus();

  const tx4 = await swap.connect(account)._getBalance(weth);

  //console.log(`Swap Complete! ${tx1[1]}`);

  //console.log(Number(tx2));
  //console.log(Number(tx3));
  console.log(Number(tx4));
  process.exit()

  //console.log(convertedBigNumber);

  // console.log(`Your total token balance is ${amountCoins}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
