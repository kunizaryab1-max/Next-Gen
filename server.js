// NexGen Earn - High Performance Backend Engine
const express = require('express');
const admin = require('firebase-admin'); // firebase-admin use karein backend par
const app = express();

// 1. Firebase Admin Setup
// Yahan aapko apni serviceAccountKey.json file lagani hogi
const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://nexgen-earn-default-rtdb.firebaseio.com"
});

const database = admin.database();
app.use(express.json());

// 2. NexGen Security Gateway (IP Tracking)
app.use((req, res, next) => {
    console.log(`[SECURE ACCESS] Node: ${req.ip} | Time: ${new Date().toLocaleTimeString()}`);
    next();
});

// 3. Mission Completion Logic (Automated)
app.post('/complete-task', async (req, res) => {
    const { userId, taskId } = req.body;
    
    if (!userId) {
        return res.status(400).send({ status: "Error", message: "User ID missing!" });
    }

    let reward = 0.50; 
    
    try {
        // Atomically increment balance
        await database.ref('users/' + userId).update({
            balance: admin.database.ServerValue.increment(reward),
            lastActivity: new Date().toISOString(),
            status: "Verified Miner"
        });

        res.send({ 
            status: "Confirmed", 
            message: "NexGen Assets Dispatched to Wallet",
            added: reward 
        });
    } catch (error) {
        res.status(500).send({ status: "Failed", message: error.message });
    }
});

// 4. System Initialization
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`\n>>> NexGen Backend Core is ONLINE on Port ${PORT}`);
    console.log(`>>> Ready to process global mining requests...\n`);
});

