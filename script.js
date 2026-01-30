const body = document.body;
const statusText = document.getElementById('status-text');
const sleepContainer = document.getElementById('sleep-container');

function setBotState(state) {
    // Clear previous states
    body.classList.remove('idle', 'working', 'sleeping');
    sleepContainer.innerHTML = ''; // Clear Zzz's

    body.classList.add(state);
    statusText.textContent = `Status: ${state.charAt(0).toUpperCase() + state.slice(1)}`;

    if (state === 'sleeping') {
        startSleepingAnimation();
    }
}

function startSleepingAnimation() {
    for (let i = 0; i < 15; i++) {
        const zzz = document.createElement('div');
        zzz.textContent = 'Z';
        zzz.classList.add('zzz');
        zzz.style.setProperty('--x-start', `${Math.random() * 100}vw`);
        zzz.style.setProperty('--x-end', `${(Math.random() - 0.5) * 40 + parseFloat(zzz.style.getPropertyValue('--x-start'))}vw`);
        zzz.style.animationDelay = `${Math.random() * 5}s`;
        zzz.style.fontSize = `${Math.random() * 1.5 + 1}em`;
        sleepContainer.appendChild(zzz);
    }
}

// --- Demo Controls ---
// You can call these functions from the browser console to test.
// Example: setBotState('working')

// Set initial state
setBotState('idle');

// Cycle through states for demonstration purposes every 5 seconds
let states = ['idle', 'working', 'sleeping'];
let currentStateIndex = 0;
setInterval(() => {
    currentStateIndex = (currentStateIndex + 1) % states.length;
    setBotState(states[currentStateIndex]);
}, 5000);
