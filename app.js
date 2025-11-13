// ===== app.js =====

// Your deployed HelloArchitect contract address
const contractAddress = "0x4e9B4339A3a5120719Bb43e08A43e00b047D6144";

// Contract ABI
const abi = [
  {
    "inputs": [],
    "stateMutability": "nonpayable",
    "type": "constructor"
  },
  {
    "inputs": [],
    "name": "getGreeting",
    "outputs": [{"internalType": "string","name":"","type":"string"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "string","name":"newGreeting","type":"string"}],
    "name": "setGreeting",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  }
];

let provider;
let signer;
let contract;

// ===== Connect Wallet =====
async function connectWallet() {
  if (!window.ethereum) {
    alert("Please install a wallet extension like Rabby!");
    return;
  }

  try {
    await window.ethereum.request({ method: "eth_requestAccounts" });
    provider = new ethers.BrowserProvider(window.ethereum);
    signer = await provider.getSigner();
    contract = new ethers.Contract(contractAddress, abi, signer);
    console.log("Wallet connected:", await signer.getAddress());
    alert("Wallet connected successfully!");

    // Load current greeting after wallet connection
    getGreeting();
  } catch (err) {
    console.error("Wallet connection failed:", err);
    alert("Failed to connect wallet. Check console.");
  }
}

// ===== Set Greeting =====
async function setGreeting() {
  const newGreeting = document.getElementById("newGreeting").value;
  if (!newGreeting) {
    alert("Please enter a greeting!");
    return;
  }

  try {
    const tx = await contract.setGreeting(newGreeting);
    await tx.wait();
    console.log("Greeting set:", newGreeting);
    alert("Greeting updated on the blockchain!");
    getGreeting(); // refresh displayed greeting
  } catch (err) {
    console.error("Error setting greeting:", err);
    alert("Failed to set greeting. Check console.");
  }
}

// ===== Get Greeting =====
async function getGreeting() {
  try {
    if (!contract) return;
    const greeting = await contract.getGreeting();
    document.getElementById("currentGreeting").innerText = greeting;
    console.log("Current greeting:", greeting);
  } catch (err) {
    console.error("Error fetching greeting:", err);
    document.getElementById("currentGreeting").innerText = "Error";
  }
}

// ===== Wire Buttons =====
window.addEventListener("DOMContentLoaded", () => {
  document.getElementById("connectWalletButton").addEventListener("click", connectWallet);
  document.getElementById("setGreetingButton").addEventListener("click", setGreeting);
});

