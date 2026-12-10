export function showalert(message, type = "success") {
  return new Promise((resolve) => {
    // Remove old alert if exists
    let oldAlert = document.getElementById("customAlert");
    if (oldAlert) oldAlert.remove();

    // Create alert box
    const alertBox = document.createElement("div");
    alertBox.id = "customAlert";
    alertBox.className = type;

    alertBox.innerHTML = `
      <div class="alert-content">
        <span class="alert-icon"></span>
        <span class="alert-message"></span>
      </div>

      <button class="alert-ok" type="button">
        OK
      </button>
    `;

    // Add styles
    if (!document.getElementById("alertStyles")) {
      const style = document.createElement("style");
      style.id = "alertStyles";

      style.textContent = `
        #customAlert {
          position: fixed;
          top: 20px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 99999;
          width: min(420px, calc(100% - 32px));
          padding: 14px 16px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          font-family: Arial, sans-serif;
          box-shadow: 0 5px 20px #0002;
          animation: alertShow 0.3s ease;
        }

        .alert-content {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 14px;
          font-weight: 600;
        }

        .alert-icon {
          font-size: 20px;
          font-weight: bold;
        }

        .alert-ok {
          border: none;
          padding: 8px 16px;
          border-radius: 7px;
          color: white;
          cursor: pointer;
          font-weight: bold;
        }

        #customAlert.success {
          background: #e7f8f3;
          color: #239880;
          border: 1px solid #bdeee2;
        }

        #customAlert.success .alert-icon {
          color: #239880;
        }

        #customAlert.success .alert-ok {
          background: #2bb69a;
        }

        #customAlert.error {
          background: #fdeaea;
          color: #dc3545;
          border: 1px solid #f5c2c7;
        }

        #customAlert.error .alert-icon {
          color: #dc3545;
        }

        #customAlert.error .alert-ok {
          background: #dc3545;
        }

        @keyframes alertShow {
          from {
            opacity: 0;
            transform: translate(-50%, -15px);
          }
          to {
            opacity: 1;
            transform: translate(-50%, 0);
          }
        }
      `;

      document.head.appendChild(style);
    }

    // Set icon
    const icon = type === "success" ? "✓" : "✕";

    alertBox.querySelector(".alert-icon").textContent = icon;

    // Set message safely
    alertBox.querySelector(".alert-message").textContent = message;

    // Append to body
    document.body.appendChild(alertBox);

    // OK button click
    alertBox.querySelector(".alert-ok").onclick = () => {
      alertBox.remove();
      resolve();
    };
  });
}
