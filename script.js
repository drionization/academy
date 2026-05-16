document.addEventListener('DOMContentLoaded', () => {
    const chatToggleBtn = document.getElementById('chat-toggle-btn');
    const chatbotContainer = document.getElementById('chatbot-container');
    const closeChatBtn = document.getElementById('close-chat');
    const sendBtn = document.getElementById('send-btn');
    const chatInput = document.getElementById('chat-input');
    const chatbotMessages = document.getElementById('chatbot-messages');

    // Toggle chatbot visibility
    chatToggleBtn.addEventListener('click', () => {
        chatbotContainer.classList.add('active');
        chatToggleBtn.style.display = 'none';
    });

    closeChatBtn.addEventListener('click', () => {
        chatbotContainer.classList.remove('active');
        setTimeout(() => {
            chatToggleBtn.style.display = 'flex';
        }, 300);
    });

    // Handle sending messages
    const sendMessage = () => {
        const text = chatInput.value.trim();
        if (text === '') return;

        // Add user message to UI
        appendMessage('user', text);
        chatInput.value = '';

        // Simulate AI thinking and responding
        setTimeout(() => {
            handleAIResponse(text);
        }, 1000);
    };

    sendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    // Helper to append messages
    const appendMessage = (sender, text) => {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('message', sender);
        msgDiv.textContent = text;
        chatbotMessages.appendChild(msgDiv);
        
        // Scroll to bottom
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    };

    // Logic for AI Response and WhatsApp API integration
    const handleAIResponse = (message) => {
        const lowerMsg = message.toLowerCase();
        let aiResponse = "";
        let isUnknown = false;
        
        if (lowerMsg.includes('fee') || lowerMsg.includes('price') || lowerMsg.includes('cost')) {
            aiResponse = "Our fees vary depending on the course. IT Short courses start from Rs. 5,000/month, while degree coaching is around Rs. 8,000/month.";
        } else if (lowerMsg.includes('course') || lowerMsg.includes('program')) {
            aiResponse = "We offer Matriculation, Intermediate (FSc/ICS/FA), Bachelor's, Master's, IT Short Courses, Graphic Design, and Language Courses. Which one are you interested in?";
        } else if (lowerMsg.includes('timing') || lowerMsg.includes('schedule') || lowerMsg.includes('time')) {
            aiResponse = "We have morning classes from 8 AM to 1 PM, and evening classes from 3 PM to 8 PM. Weekend classes are also available for short courses.";
        } else if (lowerMsg.includes('location') || lowerMsg.includes('address') || lowerMsg.includes('where')) {
            aiResponse = "We are located in the heart of the city at Main Boulevard. You can also contact us at info@maanacademy.com.";
        } else if (lowerMsg.includes('hi') || lowerMsg.includes('hello') || lowerMsg.includes('salam')) {
            aiResponse = "Wa Alaikum Assalam! Welcome to Maan Academy. How can I assist you today?";
        } else {
            // AI doesn't know the answer
            isUnknown = true;
            aiResponse = "Mujhe iska jawab nahi maloom. Mene apka message administration ko forward kar diya hai. Wo apse jald rabta karenge.";
        }

        // Show AI response in chat
        appendMessage('bot', aiResponse);

        // If AI doesn't know, send API request to notify on WhatsApp
        if (isUnknown) {
            sendWhatsAppNotificationViaAPI(message);
        }
    };

    // Function to send WhatsApp notification
    const sendWhatsAppNotificationViaAPI = (userMessage) => {
        // Since background automated sending requires private API keys, 
        // we will open the WhatsApp chat directly to the target number.
        const targetNumber = "923077272264";
        
        const textToForward = `Website Query: "${userMessage}"`;
        const whatsappUrl = `https://wa.me/${targetNumber}?text=${encodeURIComponent(textToForward)}`;
        
        // Open WhatsApp in a new tab so the student can send the message
        setTimeout(() => {
            window.open(whatsappUrl, '_blank');
        }, 1500);
    };
});
