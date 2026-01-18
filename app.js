// NexGen Earn - Secure Backend Logic

// Firebase SDK scripts ko HTML me lazmi shamil karein pehle
const firebaseConfig = {
  apiKey: "YOUR_API_KEY", 
  databaseURL: "https://nexgen-earn-default-rtdb.firebaseio.com",
  projectId: "nexgen-earn",
};

// Database Initializing
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
} else {
    firebase.app(); // Pehle se initialized hai to usay use karein
}
const database = firebase.database();

// --- NexGen Advance Functions ---

// 1. Balance Save/Update karna
function saveBalance(userId, newBalance) {
  return database.ref('users/' + userId).update({
    balance: newBalance,
    lastUpdated: new Date().toISOString() // ISO format behtar hai data sorting ke liye
  }).then(() => {
      console.log("NexGen Wallet Updated!");
  }).catch((error) => {
      console.error("Update failed: ", error);
  });
}

// 2. Task Complete hone ka Alert
function startTask(reward) {
    const balanceElement = document.getElementById('user-balance');
    
    // UI Feedback: Button ko disable ya loading show karein
    console.log("Task Started... Please wait 10 seconds.");
    
    // 10 seconds ka wait
    setTimeout(() => {
        let currentBalance = 0;
        
        if (balanceElement) {
            currentBalance = parseFloat(balanceElement.innerText) || 0;
            let finalBalance = currentBalance + reward;
            
            // Screen update karein
            balanceElement.innerText = finalBalance.toFixed(2);
            
            // Database mein save karein
            saveBalance("Zaryab_User_1", finalBalance);
            
            alert("Mubarak ho Zaryab! $" + reward + " aapke NexGen Wallet mein add ho gaye hain.");
        } else {
            console.error("Error: 'user-balance' element nahi mila!");
        }
    }, 10000); 
}

