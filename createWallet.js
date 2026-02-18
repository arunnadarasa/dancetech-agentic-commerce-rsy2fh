require('dotenv').config();
const fetch = require('node-fetch');

async function createPrivyWallet() {
  const appId = process.env.PRIVY_APP_ID;
  const appSecret = process.env.PRIVY_APP_SECRET;

  if (!appId || !appSecret) {
    console.error('Missing PRIVY_APP_ID or PRIVY_APP_SECRET in environment variables');
    process.exit(1);
  }

  try {
    const response = await fetch('https://api.privy.io/v1/wallets', {
      method: 'POST',
      headers: {
        'Authorization': 'Basic ' + Buffer.from(appId + ':' + appSecret).toString('base64'),
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        chain_type: 'ethereum',
        policy: {
          method: 'eth_sendTransaction',
          limit: '0.1',
          currency: 'ETH'
        }
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    console.log('Created wallet:', data.address);
  } catch (error) {
    console.error('Error creating wallet:', error.message);
  }
}

createPrivyWallet();