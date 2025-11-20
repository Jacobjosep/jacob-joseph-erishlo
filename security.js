// Enhanced Security Features for Portfolio Website
(function() {
    'use strict';
    
    // Basic protection that doesn't interfere with user experience
    const initUserFriendlySecurity = () => {
        // Gentle right-click protection with user feedback
        document.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            showUserMessage('🛡️ Content protection enabled');
            return false;
        });
        
        // Basic dev tools protection
        document.addEventListener('keydown', (e) => {
            if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && e.key === 'I')) {
                e.preventDefault();
                showUserMessage('🔒 Developer tools are restricted');
                return false;
            }
        });
        
        // External link security (unobtrusive)
        document.addEventListener('click', function(e) {
            const link = e.target.closest('a[href^="http"]');
            if (link && link.hostname !== window.location.hostname) {
                link.setAttribute('rel', 'noopener noreferrer');
            }
        });
        
        // Clickjacking protection
        if (window !== window.top) {
            window.top.location = window.location;
        }
    };
    
    // Show user-friendly messages
    function showUserMessage(message) {
        // Remove existing message
        const existingMsg = document.querySelector('.user-message');
        if (existingMsg) existingMsg.remove();
        
        const messageEl = document.createElement('div');
        messageEl.className = 'user-message';
        messageEl.innerHTML = `
            <div class="message-content">
                <span>${message}</span>
                <button class="message-close">&times;</button>
            </div>
        `;
        
        document.body.appendChild(messageEl);
        
        // Auto-remove after 3 seconds
        setTimeout(() => {
            if (messageEl.parentNode) {
                messageEl.classList.add('fade-out');
                setTimeout(() => messageEl.remove(), 300);
            }
        }, 3000);
        
        // Close button
        messageEl.querySelector('.message-close').addEventListener('click', () => {
            messageEl.classList.add('fade-out');
            setTimeout(() => messageEl.remove(), 300);
        });
    }
    
    // Add styles for user messages
    const messageStyles = document.createElement('style');
    messageStyles.textContent = `
        .user-message {
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--primary-color);
            color: var(--secondary-color);
            padding: 12px 16px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 10000;
            animation: slideInRight 0.3s ease;
            font-family: 'Poppins', sans-serif;
            font-size: 14px;
            max-width: 300px;
        }
        
        .message-content {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .message-close {
            background: none;
            border: none;
            color: inherit;
            cursor: pointer;
            font-size: 18px;
            padding: 0;
            width: 20px;
            height: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-left: auto;
        }
        
        .user-message.fade-out {
            animation: slideOutRight 0.3s ease forwards;
        }
        
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(messageStyles);
    
    // Initialize security when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initUserFriendlySecurity);
    } else {
        initUserFriendlySecurity();
    }
})();