import { idev_shipping_icp_backend } from "../../declarations/idev_shipping_icp_backend";

document.querySelector("form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const button = e.target.querySelector("button");

  const name = document.getElementById("name").value.toString();

  button.setAttribute("disabled", true);

  // Interact with foo actor, calling the greet method
  const greeting = await idev_shipping_icp_backend.greet(name);

  button.removeAttribute("disabled");

  document.getElementById("greeting").innerText = greeting;

  return false;
});
// Global variables
let currentView = 'welcome';
let sidebarOpen = false;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Add event listeners
    setupEventListeners();
    
    // Start with welcome screen
    showWelcome();
    
    // Add some interactive effects
    addInteractiveEffects();
}

function setupEventListeners() {
    // Navigation buttons
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
        btn.addEventListener('click', handleNavigation);
    });
    
    // Sidebar buttons
    const sidebarButtons = document.querySelectorAll('.sidebar-btn');
    sidebarButtons.forEach(btn => {
        btn.addEventListener('click', handleSidebarNavigation);
    });
    
    // Quick action buttons
    const quickActions = document.querySelectorAll('.quick-action');
    quickActions.forEach(action => {
        action.addEventListener('click', handleQuickAction);
    });
    
    // Feature items
    const featureItems = document.querySelectorAll('.feature-item');
    featureItems.forEach(item => {
        item.addEventListener('click', handleFeatureClick);
    });
    
    // Settings and wallet buttons
    document.querySelector('.settings-btn')?.addEventListener('click', handleSettings);
    document.querySelector('.wallet-btn')?.addEventListener('click', handleWallet);
    
    // Close sidebar when clicking outside
    document.addEventListener('click', function(e) {
        if (sidebarOpen && !e.target.closest('.sidebar') && !e.target.closest('.nav-btn')) {
            closeSidebar();
        }
    });
}

function skipWelcome() {
    const welcomeScreen = document.getElementById('welcomeScreen');
    const dashboard = document.getElementById('dashboard');
    
    // Add exit animation to welcome screen
    welcomeScreen.style.animation = 'fadeOut 0.5s ease-out forwards';
    
    setTimeout(() => {
        welcomeScreen.style.display = 'none';
        dashboard.style.display = 'block';
        dashboard.style.animation = 'fadeIn 0.5s ease-out';
        currentView = 'dashboard';
        
        // Show sidebar
        setTimeout(() => {
            openSidebar();
        }, 500);
    }, 500);
}

function showWelcome() {
    const welcomeScreen = document.getElementById('welcomeScreen');
    const dashboard = document.getElementById('dashboard');
    
    dashboard.style.display = 'none';
    welcomeScreen.style.display = 'flex';
    welcomeScreen.style.animation = 'fadeIn 0.5s ease-out';
    currentView = 'welcome';
    
    closeSidebar();
}

function openSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.add('active');
    sidebarOpen = true;
}

function closeSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.remove('active');
    sidebarOpen = false;
}

function toggleSidebar() {
    if (sidebarOpen) {
        closeSidebar();
    } else {
        openSidebar();
    }
}

function handleNavigation(e) {
    const button = e.target;
    const buttonClass = button.className;
    
    // Remove active class from all nav buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Add active class to clicked button
    button.classList.add('active');
    
    // Handle different navigation options
    if (buttonClass.includes('home-btn')) {
        if (currentView === 'welcome') {
            skipWelcome();
        } else {
            showDashboard();
        }
    } else if (buttonClass.includes('store-btn')) {
        showStoreDashboard();
    } else if (buttonClass.includes('driver-btn')) {
        showDriverDashboard();
    } else if (buttonClass.includes('track-btn')) {
        showTrackingPage();
    }
    
    // Toggle sidebar on mobile
    if (window.innerWidth <= 768) {
        toggleSidebar();
    }
}

function handleSidebarNavigation(e) {
    const button = e.target;
    const buttonClass = button.className;
    
    // Remove active class from all sidebar buttons
    document.querySelectorAll('.sidebar-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Add active class to clicked button
    button.classList.add('active');
    
    // Handle different sidebar options
    if (buttonClass.includes('home-sidebar')) {
        showDashboard();
    } else if (buttonClass.includes('store-sidebar')) {
        showStoreDashboard();
    } else if (buttonClass.includes('driver-sidebar')) {
        showDriverDashboard();
    } else if (buttonClass.includes('track-sidebar')) {
        showTrackingPage();
    } else if (buttonClass.includes('returns-sidebar')) {
        showReturnsManagement();
    } else if (buttonClass.includes('shipping-sidebar')) {
        showShippingCoordination();
    } else if (buttonClass.includes('settings-sidebar')) {
        showSettings();
    }
    
    // Close sidebar after selection on mobile
    if (window.innerWidth <= 768) {
        closeSidebar();
    }
}

function handleQuickAction(e) {
    const action = e.currentTarget;
    const actionText = action.querySelector('h4').textContent;
    
    // Add click animation
    action.style.transform = 'scale(0.95)';
    setTimeout(() => {
        action.style.transform = '';
    }, 150);
    
    // Handle different quick actions
    if (actionText.includes('Driver Dashboard')) {
        showDriverDashboard();
    } else if (actionText.includes('Track Package')) {
        showTrackingPage();
    } else if (actionText.includes('Create Shipment')) {
        showCreateShipment();
    }
}

function handleFeatureClick(e) {
    const feature = e.currentTarget;
    const featureTitle = feature.querySelector('h4').textContent;
    
    // Add click animation
    feature.style.transform = 'scale(0.98)';
    setTimeout(() => {
        feature.style.transform = '';
    }, 150);
    
    // Show feature details
    showNotification(`تم النقر على: ${featureTitle}`, 'info');
}

function handleSettings() {
    showNotification('فتح إعدادات النظام...', 'info');
    // Here you would typically open a settings modal or page
}

function handleWallet() {
    showNotification('جاري الاتصال بالمحفظة...', 'info');
    // Here you would typically connect to a Web3 wallet
}

// Page navigation functions
function showDashboard() {
    showNotification('عرض لوحة التحكم الرئيسية', 'success');
    // Dashboard is already shown, just update active states
}

function showStoreDashboard() {
    showNotification('عرض لوحة تحكم المتجر', 'info');
    // Here you would show the store dashboard
}

function showDriverDashboard() {
    showNotification('عرض لوحة تحكم السائق', 'info');
    // Here you would show the driver dashboard
}

function showTrackingPage() {
    showNotification('عرض صفحة تتبع الشحنات', 'info');
    // Here you would show the tracking page
}

function showReturnsManagement() {
    showNotification('عرض إدارة المرتجعات', 'info');
    // Here you would show returns management
}

function showShippingCoordination() {
    showNotification('عرض تنسيق الشحن', 'info');
    // Here you would show shipping coordination
}

function showSettings() {
    showNotification('عرض الإعدادات', 'info');
    // Here you would show settings page
}

function showCreateShipment() {
    showNotification('إنشاء شحنة جديدة', 'info');
    // Here you would show create shipment form
}

// Utility functions
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '80px',
        right: '20px',
        background: type === 'success' ? '#00ff88' : type === 'error' ? '#ff6b6b' : '#00d4ff',
        color: '#1a1a2e',
        padding: '12px 20px',
        borderRadius: '8px',
        fontSize: '14px',
        fontWeight: 'bold',
        zIndex: '10000',
        transform: 'translateX(100%)',
        transition: 'transform 0.3s ease',
        backdropFilter: 'blur(10px)',
        boxShadow: '0 10px 20px rgba(0, 0, 0, 0.2)'
    });
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function addInteractiveEffects() {
    // Add hover effects to stat cards
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add click effects to buttons
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Add parallax effect to background
    document.addEventListener('mousemove', function(e) {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        document.body.style.background = `
            linear-gradient(
                ${135 + mouseX * 10}deg, 
                hsl(${240 + mouseX * 20}, 70%, ${15 + mouseY * 5}%) 0%, 
                hsl(${220 + mouseX * 15}, 60%, ${20 + mouseY * 5}%) 50%, 
                hsl(${200 + mouseX * 10}, 80%, ${25 + mouseY * 5}%) 100%
            )
        `;
    });
}

// Add CSS for ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
    
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-30px);
        }
    }
    
    .notification {
        user-select: none;
        cursor: default;
    }
`;
document.head.appendChild(style);

// Handle window resize
window.addEventListener('resize', function() {
    if (window.innerWidth > 768 && sidebarOpen) {
        // Keep sidebar open on desktop
    } else if (window.innerWidth <= 768) {
        // Close sidebar on mobile
        closeSidebar();
    }
});

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // ESC to close sidebar
    if (e.key === 'Escape' && sidebarOpen) {
        closeSidebar();
    }
    
    // Space to skip welcome screen
    if (e.key === ' ' && currentView === 'welcome') {
        e.preventDefault();
        skipWelcome();
    }
    
    // Enter to toggle sidebar
    if (e.key === 'Enter' && e.ctrlKey) {
        e.preventDefault();
        toggleSidebar();
    }
});

// Auto-skip welcome screen after 10 seconds
setTimeout(() => {
    if (currentView === 'welcome') {
        skipWelcome();
    }
}, 10000);
