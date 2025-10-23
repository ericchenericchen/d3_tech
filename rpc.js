import { ethers } from "ethers";
import fetch from "node-fetch";

// --- API KEYS ---
GRAPH_API_KEY = ""
METAMASK_KEY = ""

// --- Setup Provider ---
const provider = new ethers.JsonRpcProvider(`https://mainnet.infura.io/v3/${METAMASK_KEY}`);

// --- Addresses ---
const UNISWAP_V2_FACTORY = "0x5C69bEe701ef814a2B6a3EDD4B1652CB9cc5aA6f";
const USDC = "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48";
const WETH = "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2";

// --- Router ABI ---
const routerAbi = [
  "function getPair(address tokenA, address tokenB) external view returns (address pair)"
];

async function main() {
  // Create router contract instance
  const router = new ethers.Contract(UNISWAP_V2_FACTORY, routerAbi, provider);

  const pairAddress = await router.getPair(USDC, WETH);

  console.log("Uniswap V2 Factory:", UNISWAP_V2_FACTORY);
  console.log("USDC/WETH Pair Address:", pairAddress);

  const query = `
  {
    pair(id: "${pairAddress.toLowerCase()}") {
      id
      token0 {
        id
        symbol
        name
        derivedETH
      }
      token1 {
        id
        symbol
        name
        derivedETH
      }
      reserve0
      reserve1
      reserveUSD
      trackedReserveETH
      token0Price
      token1Price
      volumeUSD
      txCount
    }
  }`

  const GRAPH_API_url = `https://gateway.thegraph.com/api/${GRAPH_API_KEY}/subgraphs/id/A3Np3RQbaBA6oKJgiwDJeo5T3zrYfGHPWFYayMwtNDum`
  
  const response = await fetch(GRAPH_API_url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query }),
  });

  const res = await response.json();
  console.log("GraphQL response:\n", res);
}

main().catch(console.error);

// shay@d3.com