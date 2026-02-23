let accounts = {};
let currentAccount = null;
let pinVisible = false;

/* ---------- Language ---------- */
const text = {
    en: { title: "ATM Machine" },
    te: { title: "ఏటీఎం యంత్రం" },
    hi: { title: "एटीएम मशीन" }
};

function changeLanguage() {
    let lang = document.getElementById("language").value;
    document.getElementById("title").innerText = text[lang].title;
}

/* ---------- UI Helpers ---------- */
function hideAllSections() {
    document.querySelectorAll(".section").forEach(s => s.style.display = "none");
}

function showSection(id) {
    if (!currentAccount && id !== "create" && id !== "login") {
        result.innerText = "❌ Please login first";
        return;
    }
    hideAllSections();
    document.getElementById(id).style.display = "block";
}

/* ---------- Create Account ---------- */
function createAccount() {
    let acc = newAcc.value.trim();
    let pin = newPin.value.trim();
    let bal = Number(initialBalance.value);

    if (!acc || !pin || bal < 0) {
        createMsg.innerText = "❌ Invalid details";
        return;
    }

    if (accounts[acc]) {
        createMsg.innerText = "❌ Account already exists";
        return;
    }

    accounts[acc] = {
        pin,
        balance: bal,
        history: [`Account created with ₹${bal}`]
    };

    createMsg.innerText = "✅ Account created successfully";
}

/* ---------- Login ---------- */
function login() {
    let acc = account.value.trim();
    let pinVal = pin.value.trim();

    if (accounts[acc] && accounts[acc].pin === pinVal) {
        currentAccount = acc;
        pinVisible = false;
        loginMsg.innerText = "";
        result.innerText = "✅ Login successful";
        hideAllSections();
    } else {
        loginMsg.innerText = "❌ Invalid account or PIN";
    }
}

/* ---------- Balance ---------- */
function showBalance() {
    if (!currentAccount) {
        result.innerText = "❌ Please login first";
        return;
    }
    result.innerText = `💰 Balance: ₹${accounts[currentAccount].balance}`;
}

/* ---------- Deposit ---------- */
function deposit() {
    if (!currentAccount) {
        result.innerText = "❌ Please login first";
        return;
    }

    let amt = Number(depositAmount.value);
    if (amt <= 0) {
        result.innerText = "❌ Enter valid amount";
        return;
    }

    accounts[currentAccount].balance += amt;
    accounts[currentAccount].history.push(`Deposited ₹${amt}`);

    result.innerText = `✅ Deposited ₹${amt}\nBalance: ₹${accounts[currentAccount].balance}`;
}

/* ---------- Withdraw ---------- */
function withdraw() {
    if (!currentAccount) {
        result.innerText = "❌ Please login first";
        return;
    }

    let amt = Number(withdrawAmount.value);
    if (amt <= 0) {
        result.innerText = "❌ Enter valid amount";
        return;
    }

    if (amt > accounts[currentAccount].balance) {
        result.innerText = "❌ Insufficient balance";
        return;
    }

    accounts[currentAccount].balance -= amt;
    accounts[currentAccount].history.push(`Withdrawn ₹${amt}`);

    result.innerText = `✅ Withdrawn ₹${amt}\nBalance: ₹${accounts[currentAccount].balance}`;
}

/* ---------- History ---------- */
function showHistory() {
    if (!currentAccount) {
        result.innerText = "❌ Please login first";
        return;
    }

    let history = accounts[currentAccount].history;
    result.innerText = "📜 Transaction History\n\n" + history.join("\n");
}

/* ---------- Show / Hide PIN ---------- */
function togglePin() {
    if (!currentAccount) {
        result.innerText = "❌ Please login first";
        return;
    }

    if (!pinVisible) {
        result.innerText = `🔐 Your PIN is: ${accounts[currentAccount].pin}`;
        pinVisible = true;
    } else {
        result.innerText = "🔐 PIN hidden";
        pinVisible = false;
    }
}

/* ---------- Logout ---------- */
function logout() {
    if (!currentAccount) {
        result.innerText = "❌ No user logged in";
        return;
    }

    currentAccount = null;
    pinVisible = false;
    hideAllSections();
    result.innerText = "✅ Logged out successfully";
}
