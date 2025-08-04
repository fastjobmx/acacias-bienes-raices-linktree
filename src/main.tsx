import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Register service worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then((registration) => {
        console.log('✅ Service Worker registrado exitosamente:', registration);
        
        // Check for updates
        registration.addEventListener('updatefound', () => {
          const newWorker = registration.installing;
          if (newWorker) {
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                // New content available, show update notification
                if (confirm('🔄 Nueva versión disponible. ¿Actualizar ahora?')) {
                  window.location.reload();
                }
              }
            });
          }
        });
      })
      .catch((error) => {
        console.log('❌ Error al registrar Service Worker:', error);
      });
  });
}

// PWA Install prompt enhancement
let deferredPrompt: any;
let installButton: HTMLElement | null = null;

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  showInstallButton();
});

function showInstallButton() {
  if (installButton) return; // Already showing
  
  installButton = document.createElement('div');
  installButton.innerHTML = `
    <div style="
      position: fixed;
      bottom: 20px;
      right: 20px;
      z-index: 10000;
      background: linear-gradient(135deg, #f59e0b, #d97706);
      color: white;
      padding: 15px 20px;
      border-radius: 15px;
      box-shadow: 0 8px 25px rgba(245, 158, 11, 0.4);
      cursor: pointer;
      font-family: system-ui, -apple-system, sans-serif;
      font-weight: 600;
      font-size: 14px;
      display: flex;
      align-items: center;
      gap: 10px;
      transition: all 0.3s ease;
      border: 2px solid rgba(255, 255, 255, 0.2);
      backdrop-filter: blur(10px);
      animation: slideInUp 0.5s ease-out, pulse 2s infinite;
    " onmouseover="this.style.transform='translateY(-3px) scale(1.05)'" 
       onmouseout="this.style.transform='translateY(0) scale(1)'">
      <span style="font-size: 18px;">📱</span>
      <span>Instalar App</span>
      <span style="
        position: absolute;
        top: -5px;
        right: -5px;
        background: #22c55e;
        color: white;
        border-radius: 50%;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 12px;
        font-weight: bold;
      ">!</span>
    </div>
  `;
  
  // Add animations
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideInUp {
      from {
        transform: translateY(100px);
        opacity: 0;
      }
      to {
        transform: translateY(0);
        opacity: 1;
      }
    }
    @keyframes pulse {
      0%, 100% { box-shadow: 0 8px 25px rgba(245, 158, 11, 0.4); }
      50% { box-shadow: 0 8px 35px rgba(245, 158, 11, 0.6); }
    }
  `;
  document.head.appendChild(style);
  
  installButton.addEventListener('click', async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      
      if (outcome === 'accepted') {
        console.log('✅ Usuario aceptó instalar la PWA');
        hideInstallButton();
      } else {
        console.log('❌ Usuario rechazó instalar la PWA');
      }
      deferredPrompt = null;
    }
  });
  
  document.body.appendChild(installButton);
  
  // Auto-hide after 15 seconds
  setTimeout(() => {
    hideInstallButton();
  }, 15000);
}

function hideInstallButton() {
  if (installButton) {
    installButton.style.opacity = '0';
    installButton.style.transform = 'translateY(100px)';
    setTimeout(() => {
      if (installButton && installButton.parentNode) {
        installButton.parentNode.removeChild(installButton);
        installButton = null;
      }
    }, 300);
  }
}

// Handle app installation
window.addEventListener('appinstalled', () => {
  console.log('✅ PWA instalada exitosamente');
  hideInstallButton();
  
  // Show success message
  const successMsg = document.createElement('div');
  successMsg.innerHTML = `
    <div style="
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 10000;
      background: linear-gradient(135deg, #22c55e, #16a34a);
      color: white;
      padding: 15px 20px;
      border-radius: 10px;
      box-shadow: 0 5px 15px rgba(34, 197, 94, 0.4);
      font-family: system-ui, -apple-system, sans-serif;
      font-weight: 600;
      animation: slideInDown 0.5s ease-out;
    ">
      ✅ ¡App instalada exitosamente!
    </div>
  `;
  
  document.body.appendChild(successMsg);
  setTimeout(() => {
    successMsg.style.opacity = '0';
    setTimeout(() => successMsg.remove(), 300);
  }, 3000);
});

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
