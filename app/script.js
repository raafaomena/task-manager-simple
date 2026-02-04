// Task Manager Notification System
document.addEventListener('DOMContentLoaded', function() {
    const completeBtn = document.getElementById('completeBtn');
    const notificationArea = document.getElementById('notificationArea');
    
    if (completeBtn) {
        completeBtn.addEventListener('click', function() {
            // Show browser alert
            alert("Task completed! Notification sent.");
            
            // Also show notification on page
            const notification = document.createElement('div');
            notification.innerHTML = `
                <div style="
                    background: #4CAF50;
                    color: white;
                    padding: 15px;
                    margin: 10px 0;
                    border-radius: 5px;
                ">
                    ✅ Task marked as complete! Notification sent successfully.
                </div>
            `;
            
            // Add to notification area
            notificationArea.appendChild(notification);
            
            // Clear after 5 seconds
            setTimeout(() => {
                notification.remove();
            }, 5000);
        });
    }
});