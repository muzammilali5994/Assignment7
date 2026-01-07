// COUNTER
let count = 0;

function increase() {
  count++;
  document.getElementById("count").innerText = count;
}

function decrease() {
  count--;
  document.getElementById("count").innerText = count;
}

function reset() {
  count = 0;
  document.getElementById("count").innerText = count;
}

// SHOW PASSWORD
function togglePassword() {
  let pass = document.getElementById("password");
  pass.type = pass.type === "password" ? "text" : "password";
}

// ODD EVEN PRIME
function checkNumber() {
  let n = Number(document.getElementById("num").value);
  let result = document.getElementById("result");

  if (!n) {
    result.innerText = "Please enter a number";
    return;
  }

  let text = n % 2 === 0 ? "Even" : "Odd";

  if (isPrime(n)) {
    text += " and Prime";
  } else {
    text += " and Not Prime";
  }

  result.innerText = text;
}

function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i < num; i++) {
    if (num % i === 0) return false;
  }
  return true;
}
