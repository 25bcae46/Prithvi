// Prithvika.B - Backend Database
let contacts = JSON.parse(localStorage.getItem('prithvikaContacts')) || [];

// Initialize app when page loads
document.addEventListener('DOMContentLoaded', function() {
    updateStats();
    displayContacts();
    
    // Form submission handler
    document.getElementById('contactForm').addEventListener('submit', handleSubmit);
    
    // Smooth scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('nav');
        if (window.scrollY > 50) {
            nav.style.background = 'rgba(255, 255, 255, 0.98)';
            nav.style.boxShadow = '0 10px 40px rgba(245, 158, 11, 0.25)';
        } else {
            nav.style.background = 'rgba(255, 255, 255, 0.95)';
            nav.style.boxShadow = '0 8px 32px rgba(245, 158, 11, 0.2)';
        }
    });
});

function handleSubmit(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const age = document.getElementById('age').value;
    const email = document.getElementById('email').value.trim();
    
    // Basic validation
    if (!name || !age || !email) {
        showStatus('❌ Please fill all fields!', 'error');
        return;
    }
    
    if (age < 13 || age > 100) {
        showStatus('❌ Age must be between 13-100!', 'error');
        return;
    }
    
    const contact = {
        id: Date.now(),
        name: name,
        age: parseInt(age),
        email: email,
        date: new Date().toLocaleDateString('en-IN'),
        time: new Date().toLocaleTimeString('en-IN', {hour: '2-digit', minute: '2-digit'})
    };
    
    // Add to top of array (newest first)
    contacts.unshift(contact);
    localStorage.setItem('prithvikaContacts', JSON.stringify(contacts));
    
    // Reset form
    e.target.reset();
    
    // Update UI
    updateStats();
    displayContacts();
    showStatus('✅ Contact saved to database successfully!', 'success');
}

function displayContacts() {
    const container = document.getElementById('contactsDisplay');
    const liveCount = document.getElementById('liveCount');
    
    liveCount.textContent = contacts.length;
    
    if (contacts.length === 0) {
        container.innerHTML = `
            <div class="contact-card" style="text-align: center; color: #92400e;">
                <i class="fas fa-inbox" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.7;"></i>
                <p>No contacts yet. Be the first to connect with Prithvika!</p>
            </div>
        `;
        return;
    }
    
    // Show max 10 recent contacts
    const recentContacts = contacts.slice(0, 10);
    container.innerHTML = recentContacts.map(contact => `
        <div class="contact-card">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                <h5>${contact.name}</h5>
                <span style="background: linear-gradient(135deg, #fef3c7, #fde68a); padding: 0.25rem 0.75rem; border-radius: 15px; font-size: 0.85rem; font-weight: 600; color: #92400e;">${contact.age} yrs</span>
            </div>
            <p style="color: #92400e; font-weight: 500; margin: 0.25rem 0;">${contact.email}</p>
            <p style="color: #a78bfa; font-size: 0.9rem; margin: 0.5rem 0 0 0;">
                <i class="fas fa-clock"></i> ${contact.date} ${contact.time}
            </p>
        </div>
    `).join('');
}

function updateStats() {
    document.getElementById('totalContacts').textContent = contacts.length.toLocaleString();
    
    // Count today's contacts
    const today = new Date().toLocaleDateString('en-IN');
    const todayCount = contacts.filter(c => c.date === today).length;
    document.getElementById('todayContacts').textContent = todayCount;
}

function showStatus(message, type) {
    const status = document.getElementById('formStatus');
    status.innerHTML = message;
    status.className = `status ${type}`;
    
    // Clear status after 4 seconds
    setTimeout(() => {
        status.className = 'status';
        status.innerHTML = '';
    }, 4000);
}

// Clear all data function (for demo/testing)
function clearDatabase() {
    if (confirm('Delete ALL contacts? This cannot be undone!')) {
        contacts = [];
        localStorage.removeItem('prithvikaContacts');
        updateStats();
        displayContacts();
        showStatus('🗑️ Database cleared!', 'error');
    }
}

// Export data function (bonus feature)
function exportContacts() {
    if (contacts.length === 0) {
        alert('No contacts to export!');
        return;
    }
    
    const dataStr = JSON.stringify(contacts, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `prithvika-contacts-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    showStatus('📥 Contacts exported successfully!', 'success');
}
