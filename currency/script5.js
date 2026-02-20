// ===== Currency Converter JS =====

//handled by Sun, 22

/* 1. In HTML, elements are given IDs so JavaScript can access them.
document.getElementById() lets JavaScript get a reference to that element, not the value itself.
The value is read later using .value when the user interacts with the page.
*/

const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const convertBtn = document.getElementById("convertBtn");
const result = document.getElementById("result");

// 2. Static exchange rate
const STATIC_RATE = 83; // 1 USD = 90 INR

// Function to get exchange rate (API + fallback)
    async function getExchangeRate() {
  try {
    const response = await fetch(
      "https://api.exchangerate-api.com/v4/latest/USD"
    );
    const data = await response.json();
    return data.rates.INR;
  } catch (error) {
    console.log("API failed. Using static rate.");
    return STATIC_RATE;
  }
}

// 3. Button click event
convertBtn.addEventListener("click", async () => {

  // 4. Read and validate input
  const amount = parseFloat(amountInput.value);

  // Invalidating input
  if (isNaN(amount) || amount <= 0) {
    result.textContent = "Please enter a valid amount.";
    return;
  }

  const rate = await getExchangeRate();
  let convertedAmount;

  // 5. Conversion logic
  if (fromCurrency.value === "USD" && toCurrency.value === "INR") {
    convertedAmount = amount * rate;
  } else if (fromCurrency.value === "INR" && toCurrency.value === "USD") {
    convertedAmount = amount / rate;
  } else {
    convertedAmount = amount;
  }

  // 6. Display result
  result.textContent =
    `Converted Amount: ${convertedAmount.toFixed(2)} ${toCurrency.value}`;
});
