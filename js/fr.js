const aiBtn = document.getElementById("aiBtn");
const aiChat = document.getElementById("aiChat");
const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const chatMessages = document.getElementById("chatMessages");

aiBtn.addEventListener("click", () => {
    aiChat.classList.toggle("hidden");
});

function sendMessage() {
    const text = userInput.value.trim();

    if (!text) return;

    chatMessages.innerHTML += `
        <div class="text-right mb-2">
            <span class="bg-cyan-500 px-3 py-1 rounded inline-block">
                ${text}
            </span>
        </div>
    `;

    let answer = "Kechirasiz, bu demo AI yordamchi.";

    if (text.toLowerCase().includes("salom")) {
        answer = "Salom! Xush kelibsiz.";
    }

    if (text.toLowerCase().includes("takman")) {
        answer = "Takman tog'-chang'i kurorti haqida ma'lumot olishingiz mumkin.";
    }

    chatMessages.innerHTML += `
        <div class="mb-2 text-cyan-400">
            ${answer}
        </div>
    `;

    userInput.value = "";
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        sendMessage();
    }
});