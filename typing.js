// Typing animation function - visible speed for human eyes
function typeText(element, text, speed = 80) {
    return new Promise((resolve) => {
        // If element doesn't exist, resolve immediately
        if (!element) {
            console.warn('Element not found for typing animation');
            resolve();
            return;
        }
        
        let i = 0;
        element.textContent = '';
        
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            } else {
                resolve();
            }
        }
        
        type();
    });
}

// Sequential typing animation for entire page
document.addEventListener('DOMContentLoaded', async function() {
    const typingSpeed = 10; // ms per character
    
    // Hide cursor initially
    const footerCursor = document.getElementById('footer-cursor');
    if (footerCursor) {
        footerCursor.style.display = 'none';
    }
    
    // Sequence of typing animations
    try {
        // Terminal commands and outputs
        await typeText(document.getElementById('cmd-whoami'), 'whoami', typingSpeed);
        await new Promise(resolve => setTimeout(resolve, 200)); // Small pause
        await typeText(document.getElementById('output-whoami'), 'kavinraj', typingSpeed);
        await new Promise(resolve => setTimeout(resolve, 300));
        await typeText(document.getElementById('cmd-cat'), 'cat about.txt', typingSpeed);
        await new Promise(resolve => setTimeout(resolve, 400));
        
        // About section
        await typeText(document.getElementById('title-about'), 'about', typingSpeed);
        await new Promise(resolve => setTimeout(resolve, 200));
        await typeText(document.getElementById('comment-hello'), '// hello! i\'m kavinraj', typingSpeed);
        await new Promise(resolve => setTimeout(resolve, 200));
        await typeText(document.getElementById('text-about1'), 'i\'m just a curious guy who loves to learn and build things which is useful to people around me. I got my first computer when I was 8 years old and since then I have been learning and breaking things.', typingSpeed);
        await new Promise(resolve => setTimeout(resolve, 200));
        await typeText(document.getElementById('comment-exploring'), '// currently exploring:', typingSpeed);
        await new Promise(resolve => setTimeout(resolve, 200));
        await typeText(document.getElementById('text-about2'), 'In recent years I have fallen in love with AI particularly world models, vision language action models and other LLMs in general. revolving around it and exploring around to maximize the impact of it.', typingSpeed);
        await new Promise(resolve => setTimeout(resolve, 400));
        
        // Current focus section
        await typeText(document.getElementById('title-focus'), 'current focus', typingSpeed);
        await new Promise(resolve => setTimeout(resolve, 200));
        await typeText(document.getElementById('focus-item1'), 'World Models', typingSpeed);
        await new Promise(resolve => setTimeout(resolve, 150));
        await typeText(document.getElementById('focus-item2'), 'Vision Language Action Models', typingSpeed);
        await new Promise(resolve => setTimeout(resolve, 150));
        await typeText(document.getElementById('focus-item3'), 'Data Generalisation', typingSpeed);
        await new Promise(resolve => setTimeout(resolve, 150));
        await typeText(document.getElementById('focus-item4'), 'Edge Device Inference', typingSpeed);
        await new Promise(resolve => setTimeout(resolve, 150));
        await typeText(document.getElementById('focus-item5'), 'Robotics', typingSpeed);
        await new Promise(resolve => setTimeout(resolve, 150));
        await new Promise(resolve => setTimeout(resolve, 400));
        
        // Contact section
        await typeText(document.getElementById('title-contact'), 'contact', typingSpeed);
        await new Promise(resolve => setTimeout(resolve, 200));
        await typeText(document.getElementById('text-contact'), 'want to chat, collaborate, or just say hi? ', typingSpeed);
        await new Promise(resolve => setTimeout(resolve, 200));
        const contactLinks = document.getElementById('links-contact');
        if (contactLinks) {
            contactLinks.style.display = 'block';
            contactLinks.style.visibility = 'visible';
        }
        await new Promise(resolve => setTimeout(resolve, 400));
        
        // Footer
        await typeText(document.getElementById('typing-text'), 'curiosity makes you immortal', typingSpeed);
        
        // Show cursor after typing completes
        if (footerCursor) {
            footerCursor.style.display = 'inline-block';
        }
    } catch (error) {
        console.error('Typing animation error:', error);
    }
});

