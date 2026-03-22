// app.js

// === IN-MEMORY DATABASE ===
const DB = {
    schoolInfo: {
        name: "Evergreen International Academy",
        about: "Fostering excellence, curiosity, and compassion since 1995. Evergreen Academy is a dedicated community building future leaders. We believe in nurturing the whole child—academically, socially, and emotionally. Our state-of-the-art facilities and experienced faculty ensure every student reaches their full potential.",
        contact: { 
            email: "admissions@evergreen.edu", 
            phone: "+1 (555) 123-4567",
            address: "123 Education Lane, Learning City, ED 90210"
        },
        events: [
            { id: 1, title: "Science & Innovation Fair 2026", date: "2026-04-15", time: "10:00 AM", location: "Main Hall", desc: "Students present their term projects focusing on sustainable technology." },
            { id: 2, title: "Parent-Teacher Conferences", date: "2026-04-20", time: "02:00 PM", location: "Classrooms", desc: "A great opportunity to discuss student progress." },
            { id: 3, title: "Spring Sports Tournament", date: "2026-05-05", time: "09:00 AM", location: "Sports Ground", desc: "Inter-house athletics competition." }
        ],
        notices: [
            { id: 1, title: "Admissions Open for Fall 2026", content: "We are now accepting applications for Kindergarten to Grade 12. Early bird discounts apply until May 1st." },
            { id: 2, title: "Transport Update: Route 4", content: "Bus route 4 for the northern district has been updated for this semester due to roadworks. Please check the portal." },
            { id: 3, title: "New Cafeteria Menu", content: "We have partnered with 'Green Bites' to bring healthier, organic lunch options for all grades starting next Monday." }
        ]
    },
    parentPortal: {
        user: { name: "Parent Doe", initials: "PD" },
        messages: [
            { id: 1, from: "Mrs. Smith (Math)", to: "Parent", subject: "Math Exam Results", content: "Johnny scored an A in his recent algebra exam. He showed great improvement in problem-solving. Keep it up!", date: "2026-03-21" },
            { id: 2, from: "School Admin", to: "Parent", subject: "Term 2 Fee Reminder", content: "This is a friendly reminder that the term 2 fees are due next week on Friday. You can pay securely via the portal.", date: "2026-03-18" }
        ]
    }
};

// === APPLICATION STATE ===
const state = {
    currentRoute: 'home'
};

// === CORE FUNCTIONS ===
function init() {
    // Inject footer contact info
    const contactDiv = document.getElementById('footer-contact');
    contactDiv.innerHTML = `
        <p>Email: <a href="mailto:${DB.schoolInfo.contact.email}">${DB.schoolInfo.contact.email}</a></p>
        <p>Phone: ${DB.schoolInfo.contact.phone}</p>
        <p>Address: ${DB.schoolInfo.contact.address}</p>
    `;

    // Setup navigation listeners
    document.querySelectorAll('[data-route]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const route = e.currentTarget.getAttribute('data-route');
            navigate(route);
        });
    });

    // Handle initial route
    const hash = window.location.hash.substring(1);
    if (['home', 'info', 'portal'].includes(hash)) {
        navigate(hash);
    } else {
        navigate('home');
    }
}

function navigate(route) {
    state.currentRoute = route;
    window.location.hash = route;
    
    // Update nav classes
    document.querySelectorAll('.nav-links a').forEach(link => {
        if (link.getAttribute('data-route') === route) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Render content
    const appContent = document.getElementById('app-content');
    const template = document.getElementById(`tpl-${route}`);
    
    // Clear and clone template
    appContent.innerHTML = '';
    appContent.appendChild(template.content.cloneNode(true));
    
    // Initialize specific route logic
    if (route === 'home') initHome();
    if (route === 'info') initInfo();
    if (route === 'portal') initPortal();
    
    window.scrollTo(0, 0);
}

// === ROUTE INIT FUNCTIONS ===

function initHome() {
    const noticesContainer = document.getElementById('home-notices');
    const recentNotices = DB.schoolInfo.notices.slice(0, 3); // Top 3
    
    let html = '';
    recentNotices.forEach(notice => {
        html += `
            <div class="notice-card" onclick="window.navigate('info')" style="cursor:pointer;">
                <h3>${notice.title}</h3>
                <p>${notice.content.substring(0, 80)}...</p>
                <div style="margin-top: 1rem; color: var(--primary); font-size: 0.875rem; font-weight: 500;">Read More &rarr;</div>
            </div>
        `;
    });
    noticesContainer.innerHTML = html;
}

function initInfo() {
    // Populate About
    document.getElementById('about-text').textContent = DB.schoolInfo.about;
    
    // Populate Events
    const eventsContainer = document.getElementById('events-list');
    let eventsHtml = '';
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    
    DB.schoolInfo.events.forEach(event => {
        const d = new Date(event.date);
        eventsHtml += `
            <div class="event-item">
                <div class="event-date">
                    <span class="day">${d.getDate().toString().padStart(2, '0')}</span>
                    <span class="month">${months[d.getMonth()]}</span>
                </div>
                <div class="event-details">
                    <h4>${event.title}</h4>
                    <p class="msg-content">${event.desc}</p>
                    <div class="event-meta">
                        <span>🕒 ${event.time}</span>
                        <span>📍 ${event.location}</span>
                    </div>
                </div>
            </div>
        `;
    });
    eventsContainer.innerHTML = eventsHtml;
    
    // Populate Sidebar Notices
    const noticesContainer = document.getElementById('sidebar-notices');
    let noticesHtml = '';
    DB.schoolInfo.notices.forEach(notice => {
        noticesHtml += `
            <li>
                <h4>${notice.title}</h4>
                <p style="font-size: 0.875rem; color: var(--text-muted); margin-top: 0.25rem;">${notice.content}</p>
            </li>
        `;
    });
    noticesContainer.innerHTML = noticesHtml;
}

function initPortal() {
    renderMessages();
}

// === PORTAL SPECIFIC Logic ===
function renderMessages() {
    const messagesContainer = document.getElementById('messages-list');
    const sortedMessages = [...DB.parentPortal.messages].sort((a, b) => new Date(b.date) - new Date(a.date));
    
    let html = '';
    if (sortedMessages.length === 0) {
        html = '<div style="text-align:center; padding: 2rem; color: var(--text-muted);">No messages found.</div>';
    } else {
        sortedMessages.forEach(msg => {
            const iconChar = msg.from === 'Parent' ? 'Me' : msg.from.charAt(0);
            html += `
                <div class="message-card">
                    <div class="msg-icon">${iconChar}</div>
                    <div class="msg-body">
                        <div class="msg-header">
                            <h4 class="msg-subject">${msg.subject}</h4>
                            <span class="msg-date">${new Date(msg.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric'})}</span>
                        </div>
                        <div class="msg-sender">${msg.from === 'Parent' ? 'Sent to: ' + msg.to : 'From: ' + msg.from}</div>
                        <div class="msg-content">${msg.content}</div>
                    </div>
                </div>
            `;
        });
    }
    messagesContainer.innerHTML = html;
}

function toggleNewMessage() {
    const form = document.getElementById('new-message-form');
    form.classList.toggle('hidden');
    if (!form.classList.contains('hidden')) {
        document.getElementById('msg-subject').focus();
    }
}

function sendMessage(e) {
    e.preventDefault();
    const to = document.getElementById('msg-to').value;
    const subject = document.getElementById('msg-subject').value;
    const content = document.getElementById('msg-content').value;
    
    const newMsg = {
        id: Date.now(),
        from: 'Parent',
        to: to,
        subject: subject,
        content: content,
        date: new Date().toISOString()
    };
    
    // Update DB
    DB.parentPortal.messages.push(newMsg);
    
    // Reset Form
    e.target.reset();
    toggleNewMessage();
    
    // Re-render
    renderMessages();
    
    // Show quick alert (simple toast replacement)
    alert("Message sent successfully!");
}

// Expose minimal API to global scope for inline event handlers and global navigation
window.navigate = navigate;
window.app = {
    toggleNewMessage,
    sendMessage
};

// Bootstrap application once DOM is ready
document.addEventListener('DOMContentLoaded', init);
