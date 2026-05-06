document.addEventListener('alpine:init', () => {
    Alpine.data('storeStatus', () => ({
        isOpen: false,
        init() {
            this.checkStatus();
            setInterval(() => this.checkStatus(), 60000); // Check every minute
        },
        checkStatus() {
            const now = new Date();
            const day = now.getDay(); // 0 (Dom) to 6 (Sab)
            const hour = now.getHours();
            const minute = now.getMinutes();
            const currentTime = hour * 60 + minute;
            
            const openTime = 18 * 60 + 30; // 18:30
            const closeTime = 23 * 60 + 10; // 23:10
            
            // Terça-feira (2) é fechado
            if (day === 2) {
                this.isOpen = false;
                return;
            }
            
            // Outros dias
            if (currentTime >= openTime && currentTime <= closeTime) {
                this.isOpen = true;
            } else {
                this.isOpen = false;
            }
        }
    }));
});

// Initialize Lucide icons
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
});