document.addEventListener('DOMContentLoaded', () => {


    const sidePanel = document.getElementById('side-panel');
    const mainContent = document.getElementById('main-content');
    const openBtn = document.getElementById('open-btn');
    const closeBtn = document.getElementById('close-btn');

    // Define the width of the open panel
    const panelWidth = '280px'; 
    
    // Function to open the side panel
    function openNav() {
        sidePanel.style.width = panelWidth;
        // Push the main content to the right
        mainContent.style.marginLeft = panelWidth;
    }

    // Function to close the side panel
    function closeNav() {
        sidePanel.style.width = '0';
        // Reset the main content margin
        mainContent.style.marginLeft = '0';
    }

    // Event listeners
    openBtn.addEventListener('click', openNav);
    closeBtn.addEventListener('click', closeNav);
    
    // Optional: Close the panel if the user clicks anywhere outside it
    document.addEventListener('click', (event) => {
        // Check if the click is outside the panel and not on the open button
        if (!sidePanel.contains(event.target) && !openBtn.contains(event.target) && sidePanel.style.width === panelWidth) {
            closeNav();
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    const themeToggle = document.getElementById('theme-toggle');

    // --- A. Load Theme Preference ---
    // Check if a theme preference is saved in local storage, default to 'light-mode'
    const savedTheme = localStorage.getItem('theme') || 'light-mode';
    body.className = savedTheme;
    updateToggleIcon(savedTheme);

    // --- B. Theme Toggle Function ---
    function toggleTheme() {
        // 1. Toggle the 'dark-mode' class on the body
        const isDarkMode = body.classList.toggle('dark-mode');
        
        // Determine the new theme name
        const newTheme = isDarkMode ? 'dark-mode' : 'light-mode';

        // 2. Ensure only the current theme class is active
        body.classList.remove(isDarkMode ? 'light-mode' : 'dark-mode');
        body.classList.add(newTheme);
        
        // 3. Save the preference to local storage
        localStorage.setItem('theme', newTheme);
        
        // 4. Update the icon
        updateToggleIcon(newTheme);
    }
    
    // --- C. Update Icon Function ---
    function updateToggleIcon(theme) {
        // Change the icon based on the active theme
        if (theme === 'dark-mode') {
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        } else {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }
    }

    // --- D. Event Listener ---
    themeToggle.addEventListener('click', toggleTheme);

    // --- 1. Image Slider Functionality ---
    const slider = document.querySelector('.slider');
    const slides = document.querySelectorAll('.slide');
    const totalSlides = slides.length;
    let currentSlide = 0;
    
    function slide() {
        currentSlide++;
        if (currentSlide >= totalSlides) {
            currentSlide = 0;
        }
        const offset = currentSlide * (-100 / totalSlides); 
        slider.style.transform = `translateX(${offset}%)`;
    }
    
    // Start the automatic slider
    setInterval(slide, 4000);


    // --- 2. On-Scroll Card Animation (Intersection Observer) ---
    const cards = document.querySelectorAll('.card.fade-in');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2 
    };

    function observerCallback(entries, observer) {
        entries.forEach((entry) => {
            const allCards = Array.from(document.querySelectorAll('.card.fade-in'));
            const cardIndex = allCards.indexOf(entry.target);

            if (entry.isIntersecting) {
                // Staggered delay for card animation
                entry.target.style.animationDelay = `${cardIndex * 0.15}s`;
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); 
            }
        });
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    cards.forEach(card => {
        observer.observe(card);
    });
    
    
    // --- 3. Chatbot Logic ---
    const toggleButton = document.getElementById('chatbot-toggle');
    const closeButton = document.getElementById('chatbot-close');
    const chatWindow = document.getElementById('chatbot-window');
    const chatMessages = document.getElementById('chatbot-messages');
    const userInput = document.getElementById('user-input');
    const sendButton = document.getElementById('send-btn');

    // Toggle Chatbot Window
    toggleButton.addEventListener('click', () => {
        chatWindow.style.display = chatWindow.style.display === 'flex' ? 'none' : 'flex';
        if (chatWindow.style.display === 'flex') {
            chatMessages.scrollTop = chatMessages.scrollHeight;
            userInput.focus();
        }
    });
    
    closeButton.addEventListener('click', () => {
        chatWindow.style.display = 'none';
    });

    // Handle Sending Messages
    function sendMessage() {
        const text = userInput.value.trim();
        if (text === '') return;

        // 1. Display User Message
        const userMessageDiv = document.createElement('div');
        userMessageDiv.className = 'message user-message';
        userMessageDiv.textContent = text;
        chatMessages.appendChild(userMessageDiv);
        
        userInput.value = '';
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // 2. Get Bot Response (Simple Static Responses)
        setTimeout(() => {
            const botResponse = getBotResponse(text.toLowerCase());
            const botMessageDiv = document.createElement('div');
            botMessageDiv.className = 'message bot-message';
            botMessageDiv.textContent = botResponse;
            chatMessages.appendChild(botMessageDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 800);
    }
    
    function getBotResponse(input) {
        if (input.includes('hello') || input.includes('hi')) {
            return "Welcome to AuraFlow. I can guide you on our 'services', 'contact', and 'location'.";
        } else if (input.includes('contact') || input.includes('support')) {
            return "Please reach out to hello@auraflow.com or call +1 (555) 555-FLOW for assistance.";
        } else if (input.includes('location')) {
            return "Our Global Design Studio is located at 100 Serenity Path, Clarity Hub. We primarily operate digitally.";
        } else if (input.includes('services') || input.includes('pillars')) {
            return "Our core services include Vision & Clarity, Balanced Design, and Seamless Workflow. See our 'Core Pillars' section above for more.";
        } else if (input.includes('philosophy') || input.includes('simplify')) {
            return "Our philosophy is 'The Art of Simplification,' distilling complexity into elegant, functional solutions.";
        } else if (input.includes('thank')) {
            return "You are welcome. Find your balance and have a peaceful day.";
        } else {
            return "I am currently focused on core topics. Try keywords like 'services', 'contact', or 'philosophy'.";
        }
    }

    sendButton.addEventListener('click', sendMessage);
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    // --- 4. Simple Search Logic (Client-side) ---
    document.querySelector('.search-btn').addEventListener('click', () => {
        const query = document.querySelector('.search-input').value.toLowerCase().trim();
        if (query) {
            alert(`Searching for: ${query}. (In a real application, this would execute a site-wide search!)`);
        }
    });

});

