// Твой API ключ (получи его на platform.deepseek.com)
const API_KEY = 'ВСТАВЬ_СЮДА_СВОЙ_КЛЮЧ' 

// --- НАВИГАЦИЯ ---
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

function setMode(mode) {
    console.log("Выбран режим:", mode);
    // Здесь можно менять системный промпт (настройки ИИ) в зависимости от режима
}

// --- ЛОГИКА ЧАТА ---
// Открыть экран чата
function openChat() {
    document.getElementById('main-screen').classList.remove('active');
    document.getElementById('chat-screen').classList.add('active');
}

// Закрыть экран чата (назад)
function closeChat() {
    document.getElementById('chat-screen').classList.remove('active');
    document.getElementById('main-screen').classList.add('active');
}

// Отправка сообщения
async function sendMessage() {
    const input = document.getElementById('message-input');
    const text = input.value.trim();
    if (!text) return; // Если пусто, ничего не делаем

    // 1. Показываем сообщение пользователя
    addMessageToUI(text, 'user');
    input.value = ''; // Очищаем поле

    // 2. Показываем "печатает..."
    const loadingId = addMessageToUI('Печатает...', 'ai loading');

    try {
        // 3. Запрос к DeepSeek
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
        
        // 4. Убираем "печатает..." и выводим ответ
        document.getElementById(loadingId).remove();
        addMessageToUI(data.choices[0].message.content, 'ai');

    } catch (error) {
        document.getElementById(loadingId).remove();
        addMessageToUI('Ошибка сети. Проверь интернет или API ключ.', 'ai error');
    }
}

// Функция добавления сообщения на экран
function addMessageToUI(text, type) {
    const chatMessages = document.getElementById('chat-messages');
    const msgDiv = document.createElement('div');
    const id = 'msg-' + Date.now();
    msgDiv.id = id;
    msgDiv.className = `message ${type}`;
    msgDiv.innerText = text;
    chatMessages.appendChild(msgDiv);
    
    // Прокрутка вниз
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return id;
}