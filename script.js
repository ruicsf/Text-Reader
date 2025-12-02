const readAloudBtn = document.getElementById('read-aloud-btn');
const textToRead = document.getElementById('text-to-read');
const speedControl = document.getElementById('speed');

readAloudBtn.addEventListener('click', () => {
    const text = textToRead.value;
    if (text.trim().length > 0) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = speedControl.value;
        speechSynthesis.speak(utterance);
    }
});
