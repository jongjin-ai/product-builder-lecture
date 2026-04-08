document.addEventListener('DOMContentLoaded', () => {
    const terminalBtn = document.getElementById('terminal-btn');
    const terminal = document.getElementById('terminal');
    const terminalText = document.querySelector('.terminal-text');

    const textToType = `Last login: ${new Date().toString()}\n\nWelcome to the Gemini interactive terminal!\n\n- Type 'help' to see a list of commands.\n- 'clear' to clear the terminal.\n- 'date' to show the current date.`;

    terminalBtn.addEventListener('click', () => {
        const isHidden = terminal.classList.toggle('hidden');
        if (!isHidden) {
            terminalText.textContent = ''; // Clear previous text
            let i = 0;
            function typeWriter() {
                if (i < textToType.length) {
                    terminalText.textContent += textToType.charAt(i);
                    i++;
                    setTimeout(typeWriter, 50);
                }
            }
            typeWriter();
        }
    });
});
