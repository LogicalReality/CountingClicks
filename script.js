document.addEventListener('DOMContentLoaded', () => {
    const countDisplay = document.getElementById('count');
    const clickBtn = document.getElementById('clickBtn');
    const resetBtn = document.getElementById('resetBtn');

    let count = 0;

    const updateDisplay = () => {
        countDisplay.textContent = count;
        
        // Trigger animation
        countDisplay.classList.remove('pop');
        // Force reflow
        void countDisplay.offsetWidth;
        countDisplay.classList.add('pop');
        
        // Remove class after animation completes to reset state
        setTimeout(() => {
            countDisplay.classList.remove('pop');
        }, 100);
    };

    clickBtn.addEventListener('click', () => {
        count++;
        updateDisplay();
    });

    resetBtn.addEventListener('click', () => {
        count = 0;
        updateDisplay();
    });

    // Add keyboard support (Spacebar and Enter)
    document.addEventListener('keydown', (e) => {
        if ((e.code === 'Space' || e.code === 'Enter') && document.activeElement !== resetBtn) {
            e.preventDefault(); // Prevent scrolling for space
            clickBtn.click();
            clickBtn.classList.add('active'); // Simulate button press visual
            setTimeout(() => clickBtn.classList.remove('active'), 100);
        }
    });
});
