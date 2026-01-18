// NexGen Earn - Secure Mining Engine
let balance = 0.00;
let totalTasks = 0;
let timer;
let timeLeft = 10; 

// 1. UI Update
function updateDisplay() {
    const balanceElement = document.getElementById('balance');
    const userBalanceElement = document.getElementById('user-balance');
    
    let displayValue = balance.toFixed(2);
    
    if(balanceElement) balanceElement.innerText = displayValue;
    if(userBalanceElement) userBalanceElement.innerText = displayValue;
}

// 2. NexGen Anti-Cheat System
function startTask(reward, btnElement) {
    // Agar pehle se timer chal raha ho to doobara start na ho
    if (btnElement.disabled) return;

    btnElement.disabled = true;
    btnElement.style.opacity = "0.7";
    btnElement.style.cursor = "not-allowed";
    
    timer = setInterval(() => {
        // Anti-Tab Switching Logic
        if (document.hidden) { 
            clearInterval(timer);
            alert("NexGen Security: Task paused! Please stay on this tab to mine rewards.");
            btnElement.disabled = false;
            btnElement.style.opacity = "1";
            btnElement.style.cursor = "pointer";
            btnElement.innerText = "Resume Mining";
            timeLeft = 10; // Reset timer for security
            return;
        }

        timeLeft--;
        btnElement.innerText = `Mining... ${timeLeft}s`;

        if (timeLeft <= 0) {
            clearInterval(timer);
            balance += reward;
            totalTasks++;
            
            // Success Effect
            alert(`Success! $${reward} credited to your NexGen Vault.`);
            updateDisplay();
            
            btnElement.innerText = "Mission Accomplished";
            btnElement.style.background = "#bc13fe"; 
            btnElement.style.color = "white";
            timeLeft = 10; // Reset for next task
            
            // Firebase Update (Optional): saveBalance("Zaryab_User_1", balance);
        }
    }, 1000);
}

// 3. Withdraw Request (Secure)
function requestWithdraw() {
    const inputField = document.getElementById('withdraw-amount');
    if(!inputField) return;

    let amount = parseFloat(inputField.value);
    if(isNaN(amount) || amount <= 0) {
        alert("Please enter a valid amount!");
    } else if(amount > balance) {
        alert("Insufficient credits in NexGen Vault!");
    } else {
        balance -= amount; // Deduct balance
        updateDisplay();
        alert(`Withdrawal request for $${amount} is in queue. Verified by NexGen Admin.`);
    }
}

// Initialize on Load
window.onload = updateDisplay;

