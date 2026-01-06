// Age counter - calculates age from birthdate with 8 decimal precision for visible continuous updates
function calculateAge() {
    const birthDate = new Date('2005-12-06T00:00:00');
    const now = new Date();
    
    // Calculate age in years with decimal precision
    const ageInMilliseconds = now - birthDate;
    const ageInYears = ageInMilliseconds / (1000 * 60 * 60 * 24 * 365.25);
    
    // Format to 8 decimal places for visible continuous change
    return ageInYears.toFixed(8);
}

function updateAge() {
    const ageElement = document.getElementById('age-counter');
    if (ageElement) {
        ageElement.textContent = calculateAge();
    }
}

// Update age immediately and then continuously every 10ms for very smooth real-time updates
updateAge();
setInterval(updateAge, 10);

