// console.log("Hello World");
// let btn= document.querySelector('#button');
// let message= document.querySelector('.message');
// let close= document.querySelector('#close');
// btn.addEventListener('click', function() {
//     message.style.display = 'block';
// });

// close.addEventListener('click', function() {
//     message.classList.add('closing');
//     text.style.animationName = 'closeanime';
//     text.style.animationDuration = '4s';
//     message.style.display = 'none';
// });
// window.addEventListener('click', function(e) {
//     if (e.target===message) {
//         message.style.display = 'none';
//     }});

document.addEventListener('DOMContentLoaded', () => {
    // Get references to all necessary elements
    const showButton = document.getElementById('button');
    const closeButton = document.getElementById('close');
    const messageContainer = document.querySelector('.message');
    const textElement = document.getElementById('text'); // This is the box that animates

    // --- Function to Show the Message (Slide In) ---
    showButton.addEventListener('click', () => {
        // 1. Make the message container (overlay) visible
        messageContainer.classList.add('show-message');
        
        // 2. Ensure the text box is visible and reset animation state
        textElement.classList.remove('slide-out');
        
        // 3. Trigger the slide-in animation
        // This applies the 'anime' keyframes
        textElement.classList.add('slide-in');
    });

    // --- Function to Close the Message (Slide Out) ---
    closeButton.addEventListener('click', () => {
        // 1. Trigger the slide-out animation
        // This applies the 'closeanime' keyframes
        textElement.classList.add('slide-out');
        
        // 2. Remove the 'slide-in' class to prevent conflicting styles
        textElement.classList.remove('slide-in');

        // 3. Wait for the slide-out animation to finish before hiding the container
        // This ensures the user sees the exit animation completely.
        textElement.addEventListener('animationend', function handler(event) {
            // Check if the current animation is the one we want to trigger on
            if (event.animationName === 'closeanime') {
                // Hide the message container (overlay)
                messageContainer.classList.remove('show-message');
                
                // Remove the event listener to prevent it from firing multiple times
                textElement.removeEventListener('animationend', handler);
            }
        });
    });

    // --- Function to Close the Message when clicking outside the box (Overlay click) ---
    window.addEventListener('click', function(e) {
        // We only care if the click target is the semi-transparent overlay (.message)
        if (e.target === messageContainer) {
            // Initiate the close sequence just like the button click
            // 1. Trigger the slide-out animation
            textElement.classList.add('slide-out');
            textElement.classList.remove('slide-in');

            // 2. Wait for the slide-out animation to finish before hiding the container
            textElement.addEventListener('animationend', function handler(event) {
                if (event.animationName === 'closeanime') {
                    messageContainer.classList.remove('show-message');
                    textElement.removeEventListener('animationend', handler);
                }
            }, { once: true }); // Use { once: true } to automatically remove the listener
        }
    });
});