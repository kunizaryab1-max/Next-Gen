// NexGen VIP & Protection System
const userLevel = "Free"; // Silver, Gold, NexGen-VIP

// 1. VIP Multiplier (Earning Boost)
function calculateReward(baseReward) {
    const multipliers = {
        "Free": 1,
        "Silver": 1.5,
        "Gold": 2,
        "NexGen-VIP": 3
    };
    
    let finalReward = baseReward * (multipliers[userLevel] || 1);
    console.log(`NexGen Node: Level ${userLevel} detected. Reward: $${finalReward}`);
    return finalReward;
}

// 2. NexGen Shield (Anti-Inspect & Anti-Steal)
document.addEventListener('contextmenu', event => {
    event.preventDefault();
    alert("NexGen Shield: Right-click is disabled for security.");
}); 

document.onkeydown = function(e) {
    // Blocking F12, Ctrl+Shift+I, J, C and Ctrl+U
    if(e.keyCode == 123 || 
      (e.ctrlKey && e.shiftKey && ['I','J','C'].includes(String.fromCharCode(e.keyCode))) || 
      (e.ctrlKey && e.keyCode == 'U'.charCodeAt(0))) {
        alert("NexGen Security: Source code access is restricted!");
        return false;
    }
}

// 3. Anti-Console Debugging (Elite Security)
setInterval(() => {
    const start = Date.now();
    debugger; // Agar console khula hoga to ye code yahan ruk jayega
    const end = Date.now();
    if (end - start > 100) {
        document.body.innerHTML = "<h1 style='color:red; text-align:center; margin-top:20%;'>NexGen Security: Developer Tools Detected! Please close them to continue.</h1>";
    }
}, 1000);

