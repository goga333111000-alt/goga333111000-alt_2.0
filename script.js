let API_KEY = ''; 

// Проверяем сохраненный ключ при запуске
window.onload = function() {
    const savedKey = localStorage.getItem('fuka_api_key');
    if (savedKey) {
        API_KEY = savedKey;
        document.getElementById('api-key-input').value = savedKey;
        document.getElementById('key-status').style.display = 'block';
    }
};

// Навигация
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

// Сохранение ключа
function saveApiKey() {
    const input = document.getElementById('api-key-input');
    const key = input.value.trim();
    
    if (key) {
        localStorage.setItem('fuka_api_key', key);
        API_KEY = key;
        
        const status = document.getElementById('key-status');
        status.style.display = 'block';
        setTimeout(() => { status.style.display = 'none'; }, 3000);
        
        alert('Ключ успешно сохранен!');
    } else {
        alert('Пожалуйста, введите ключ.');
    }
}

// Отправка сообщения
async function sendMessage() {
    const input = document.getElementById('message-input');
    const text = input.value.trim();
    if (!text) return;

    if (!API_KEY) {
        addMessageToUI('Ошибка: Сначала вставьте API-ключ в Настройках.', 'ai error');
        return;
    }

    addMessageToUI(text, 'user');
    input.value = ''; 

    const loadingId = addMessageToUI('Печатает...', 'ai loading');

    try {
        const response = await fetch('https://api.deepseek.com/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                model: "deepseek-chat",
                messages: [{"role": "user", "content": text}]
            })
        });

        const data = await response.json();
        
        document.getElementById(loadingId).remove();
        
        if (data.choices && data.choices[0]) {
            addMessageToUI(data.choices[0].message.content, 'ai');
        } else {
            addMessageToUI('Ошибка API. Проверьте правильность ключа.', 'ai error');
        }

    } catch (error) {
        document.getElementById(loadingId).remove();
        addMessageToUI('Ошибка сети.', 'ai error');
    }
}

function addMessageToUI(text, type) {
    const chatMessages = document.getElementById('chat-messages');
    const msgDiv = document.createElement('div');
    const id = 'msg-' + Date.now();
    msgDiv.id = id;
    msgDiv.className = `message ${type}`;
    msgDiv.innerText = text;
    chatMessages.appendChild(msgDiv);
    
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return id;
}
