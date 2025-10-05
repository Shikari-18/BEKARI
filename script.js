// --- Fake Payment Alert System ---
const showPaymentAlert = (amount) => {
  // Create overlay
  const overlay = document.createElement("div");
  overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.7);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
        backdrop-filter: blur(5px);
    `;

  // Create alert box
  const alertBox = document.createElement("div");
  alertBox.style.cssText = `
        background: white;
        padding: 30px;
        border-radius: 12px;
        text-align: center;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        max-width: 400px;
        width: 90%;
        animation: popIn 0.3s ease-out;
    `;

  // Add CSS animation
  const style = document.createElement("style");
  style.textContent = `
        @keyframes popIn {
            from { transform: scale(0.8); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
        }
    `;
  document.head.appendChild(style);

  alertBox.innerHTML = `
        <div style="margin-bottom: 20px;">
            <div style="font-size: 48px; color: #4CAF50; margin-bottom: 10px;">✓</div>
            <h2 style="color: #4CAF50; margin-bottom: 10px;">Payment Processing</h2>
            <p style="color: #666; margin-bottom: 20px;">Your payment is being processed...</p>
        </div>
        <div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
            <p style="margin: 5px 0; color: #333;">Amount Debited:</p>
            <p style="font-size: 24px; font-weight: bold; color: #ff6600; margin: 10px 0;">$${amount}</p>
            <p style="font-size: 12px; color: #888; margin: 5px 0;">BEKARI Airlines</p>
        </div>
        <button onclick="closePaymentAlert()" style="
            background: #ff6600;
            color: white;
            border: none;
            padding: 12px 30px;
            border-radius: 6px;
            font-size: 16px;
            cursor: pointer;
            font-weight: bold;
            transition: background 0.3s;
        ">Continue</button>
    `;

  overlay.appendChild(alertBox);
  document.body.appendChild(overlay);

  // Prevent scrolling when alert is open
  document.body.style.overflow = "hidden";
};

const closePaymentAlert = () => {
  const overlay = document.querySelector(
    'div[style*="background: rgba(0, 0, 0, 0.7)"]'
  );
  if (overlay) {
    document.body.removeChild(overlay);
  }
  document.body.style.overflow = "auto";

  // Show the complete booking section after payment alert
  const completeSection = $("#completeBookingSection");
  if (completeSection) {
    completeSection.style.display = "block";
  }
};

// --- Payment Validation and Processing ---
const validatePaymentForm = () => {
  const cardNumber = $("#card-number").value.trim();
  const cardExpiry = $("#card-expiry").value.trim();
  const cardCVV = $("#card-cvv").value.trim();

  // Basic validation
  if (!cardNumber || !cardExpiry || !cardCVV) {
    alert("Please fill in all payment details");
    return false;
  }

  // Simulate card number validation (just check if it looks like a card number)
  const cardNumberClean = cardNumber.replace(/\s/g, "");
  if (cardNumberClean.length < 15 || cardNumberClean.length > 16) {
    alert("Please enter a valid card number (15-16 digits)");
    return false;
  }

  // Simulate expiry date validation
  if (!/^\d{2}\/\d{2}$/.test(cardExpiry)) {
    alert("Please enter expiry date in MM/YY format");
    return false;
  }

  // Simulate CVV validation
  if (cardCVV.length < 3 || cardCVV.length > 4) {
    alert("Please enter a valid CVV (3-4 digits)");
    return false;
  }

  return true;
};

// --- Event Listeners ---
document.addEventListener("DOMContentLoaded", function () {
  // Initialize Firebase (if needed for your app)
  initializeFirebase();

  // Payment button event listener
  const confirmPayBtn = $("#confirmPayBtn");
  if (confirmPayBtn) {
    confirmPayBtn.addEventListener("click", function (e) {
      e.preventDefault();

      if (validatePaymentForm()) {
        // Get the total price from the summary
        const totalPriceElement = document.querySelector(
          ".total-price span:last-child"
        );
        let amount = "858"; // Default fallback

        if (totalPriceElement) {
          const priceText = totalPriceElement.textContent.trim();
          amount = priceText.replace("$", "").trim();
        }

        // Show the fake payment alert
        showPaymentAlert(amount);
      }
    });
  }

  // Complete booking button event listener
  const completeBookingBtn = $("#completeBookingBtn");
  if (completeBookingBtn) {
    completeBookingBtn.addEventListener("click", function () {
      // Show the notification banner
      const notification = $("#paymentNotification");
      if (notification) {
        notification.style.display = "flex";
        isNotificationVisible = true;

        // Scroll to top to show notification
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }
});

// --- Existing Notification Function ---
const hideNotification = () => {
  const notification = $("#paymentNotification");
  if (notification) {
    notification.style.display = "none";
    isNotificationVisible = false;
  }
};
