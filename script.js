function toggleSettings() {
    const mainScreen = document.getElementById('main-screen');
    const settingsScreen = document.getElementById('settings-screen');
    
    if (mainScreen.classList.contains('active')) {
        mainScreen.classList.remove('active');
        settingsScreen.classList.add('active');
    } else {
        settingsScreen.classList.remove('active');
        mainScreen.classList.add('active');
    }
}

function openChat() {
    document.getElementById('main-screen').classList.remove('active');
    document.getElementById('chat-screen').classList.add('active');
}

function closeChat() {
    document.getElementById('chat-screen').classList.remove('active');
    document.getElementById('main-screen').classList.add('active');
}

function setMode(mode) {
    console.log("Выбран режим:", mode);
}

// Заглушка для отправки, чтобы кнопка не выдавала ошибку
function sendMessage() {
    const input = document.getElementById('message-input');
    const chatMessages = document.getElementById('chat-messages');
    
    if (input.value.trim() !== '') {
        const msg = document.createElement('div');
        msg.className = 'message user';
        msg.innerText = input.value;
        chatMessages.appendChild(msg);
        input.value = '';
        
        // Имитация ответа ИИ
        setTimeout(() => {
            const aiMsg = document.createElement('div');
            aiMsg.className = 'message ai';
            aiMsg.innerText = 'Я пока не подключен к API, но кнопки работают!';
            chatMessages.appendChild(aiMsg);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 500);
    }
}
