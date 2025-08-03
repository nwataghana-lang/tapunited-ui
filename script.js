let username = "";

function onTelegramAuth(user) {
  username = user.username;
  document.getElementById("username").innerText = username;
  document.querySelector("#game").style.display = "block";
  loadBalance();
}

function loadBalance() {
  fetch(`https://nwataghana.pythonanywhere.com/api/user/${username}`)
    .then(res => res.json())
    .then(data => {
      document.getElementById("balance").innerText = data.balance;
    });
}

function tap() {
  fetch(`https://nwataghana.pythonanywhere.com/api/tap/${username}`, { method: "POST" })
    .then(res => res.json())
    .then(data => {
      document.getElementById("balance").innerText = data.balance;
    });
}

function withdraw() {
  const account = document.getElementById("account").value;
  const amount = document.getElementById("balance").innerText;

  fetch("https://nwataghana.pythonanywhere.com/api/withdraw", {
    method: "POST",
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username,
      amount,
      method: "manual",
      account
    })
  }).then(() => {
    alert("Withdrawal submitted!");
  });
}
