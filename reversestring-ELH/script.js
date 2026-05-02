document.addEventListener("DOMContentLoaded", () => {
    const textInput = document.getElementById("textInput");
    const reverseBtn = document.getElementById("reverseBtn");
    const copyBtn = document.getElementById("copyBtn");
    const message = document.getElementById("message");

    // Reverse text
    reverseBtn.addEventListener("click", () => {
        const text = textInput.value;
        const reversed = text.split('').reverse().join('');
        textInput.value = reversed;
        showMessage("Text reversed");
    });

    // Copy to clipboard
    copyBtn.addEventListener("click", () => {
        const text = textInput.value;

        if (!text) {
            showMessage("Nothing to copy");
            return;
        }

        navigator.clipboard.writeText(text)
            .then(() => {
                showMessage("Copied to clipboard!");
            })
            .catch(() => {
                showMessage("Failed to copy");
            });
    });

    function showMessage(msg) {
        message.textContent = msg;

        setTimeout(() => {
            message.textContent = "";
        }, 2000);
    }
});