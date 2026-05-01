const WEBHOOK_URL = "https://discordapp.com/api/webhooks/1499731804993749125/dmdIiBB94wJ7n58cQBlzG1BR1AStFmT9ThWDifR5hcV51RgVZwT1so5RN5VqfW-5v6lY";

const questions = [
    { id: 1, title: "С какого никнейма вы будете играть на сервере?", type: "text", required: true, icon: "fa-user-astronaut" },
    { id: 2, title: "Ваш возраст?", type: "text", required: true, icon: "fa-birthday-cake" },
    { id: 3, title: "Ваш YouTube / Twitch канал (если есть)?", type: "text", required: false, icon: "fa-video" },
    { id: 4, title: "С какой целью вы заходите на сервер?", type: "options", options: ["Выживание", "Дружба", "Механизмы", "Контент", "Мини-игра Столбы"], icon: "fa-bullseye" },
    { id: 5, title: "Был ли опыт на других ванильных серверах?", type: "options", options: ["Да, большой", "Немного", "Нет"], icon: "fa-map-marked-alt" },
    { id: 6, title: "Как вы относитесь к правилу 'Никаких коробок'?", type: "options", options: ["Буду строить красиво", "Попробую исправиться", "Люблю коробки (бан)"], icon: "fa-cube" },
    { id: 7, title: "Что вы построите первым на сервере?", type: "textarea", required: true, icon: "fa-home" },
    { id: 8, title: "Как вы узнали о VanillaCraft?", type: "options", options: ["YouTube", "Twitch", "Друзья", "Другое"], icon: "fa-search" },
    { id: 9, title: "Ваш часовой пояс?", type: "text", required: true, icon: "fa-clock" },
    { id: 10, title: "Сколько времени планируете проводить на сервере?", type: "options", options: ["1-2 часа", "3-5 часов", "Весь день"], icon: "fa-hourglass-half" },
    { id: 11, title: "Умеете ли вы строить красивые здания?", type: "options", options: ["Да, очень", "Средне", "Только коробки (запрещено)"], icon: "fa-paint-brush" },
    { id: 12, title: "Ваше отношение к экономике на сервере?", type: "options", options: ["Люблю торговать", "Сам по себе", "Неважно"], icon: "fa-gem" },
    { id: 13, title: "Правила нашего сервера", type: "rules", icon: "fa-book" },
    { id: 14, title: "Вы согласны с правилами?", type: "options", options: ["Да, полностью", "Нет (отказ)"], icon: "fa-check-double" },
    { id: 15, title: "Ваш Discord / Telegram для связи?", type: "text", required: false, icon: "fa-paper-plane" }
];

let currentStep = 0;
const answers = {};

function showSurvey() {
    document.getElementById('survey-modal').style.display = 'block';
    renderQuestion();
}

function hideSurvey() {
    document.getElementById('survey-modal').style.display = 'none';
    currentStep = 0;
}

function prevStep() {
    currentStep--;
    renderQuestion();
}

function showToast(text) {
    const toast = document.getElementById('toast');
    toast.innerText = text;
    toast.style.display = 'block';
    setTimeout(() => {
        toast.style.display = 'none';
    }, 4000);
}

function renderQuestion() {
    const container = document.getElementById('survey-container');
    const q = questions[currentStep];
    const progress = ((currentStep + 1) / questions.length) * 100;
    document.getElementById('progress').style.width = `${progress}%`;

    let html = `
        <div class="question-step">
            <div class="icon-container">
                <i class="fas ${q.icon}"></i>
            </div>
            <h3>${q.title}</h3>
    `;

    if (q.type === 'text') {
        html += `<input type="text" id="ans-${q.id}" placeholder="Введите ответ..." value="${answers[q.id] || ''}">`;
    } else if (q.type === 'textarea') {
        html += `<textarea id="ans-${q.id}" rows="4" placeholder="Напишите здесь...">${answers[q.id] || ''}</textarea>`;
    } else if (q.type === 'options') {
        html += `<div class="options-grid">`;
        q.options.forEach(opt => {
            const isSelected = answers[q.id] === opt ? 'selected' : '';
            html += `<div class="option-card ${isSelected}" onclick="selectOption(${q.id}, '${opt}')">${opt}</div>`;
        });
        html += `</div>`;
    } else if (q.type === 'rules') {
        html += `
            <div class="rules-container">
                <p><b>1.</b> Запрещено гриферить (варн пока не вернут вещи владельцу)</p>
                <p><b>2.</b> Запрещено ломать блоки чужого дома - варн пока не восстановят дом.</p>
                <p><b>3.</b> Запрещено строить дом в виде коробки - снос дома (варн, 2 дня чтобы исправить дом)</p>
                <p><b>4.</b> Если игрок не достроил свой дом в течении 1 месяца - снос дома</p>
                <p><b>5.</b> Запрещено оскорблять других игроков, мут 1 час, оск родни - мут 7 дней</p>
                <p><b>6.</b> Запрещено строить лаг машины - бан на 7 дней</p>
                <p><b>8.</b> Гриф чужих закрытых сундуков с помощью воронки и т.д. - варн пока не вернёт все ресы</p>
                <p><b>9.</b> Читы запрещены - бан 30 дней</p>
                <hr style="border: none; border-top: 1px solid var(--glass-border); margin: 15px 0;">
                <p style="font-size: 0.8rem;">Если кто-то украл у вас ресурсы или сломал дом, пишите репорт! Наша администрация решит проблему быстро.</p>
                <p style="font-size: 0.8rem; color: var(--primary);">Правила были обновлены 01.05.2026. Незнание правил не освобождает от ответственности.</p>
            </div>
        `;
    }

    html += `
            <div class="survey-footer">
                ${currentStep > 0 ? `<button class="btn btn-secondary" onclick="prevStep()">Назад</button>` : '<div></div>'}
                ${currentStep === questions.length - 1 
                    ? `<button class="btn btn-primary" onclick="finishSurvey()">Отправить заявку</button>` 
                    : `<button class="btn btn-primary" onclick="nextStep()">Далее</button>`}
            </div>
        </div>
    `;

    container.innerHTML = html;
}

function selectOption(qId, val) {
    if (val === "Нет (отказ)") {
        showToast("Вы должны согласиться с правилами для игры на сервере.");
        return;
    }
    answers[qId] = val;
    renderQuestion();
}

function nextStep() {
    const q = questions[currentStep];
    
    if (q.type === 'rules') {
        currentStep++;
        renderQuestion();
        return;
    }

    const input = document.getElementById(`ans-${q.id}`);
    
    if (q.type !== 'options' && q.type !== 'rules') {
        if (q.required && (!input.value || input.value.trim() === '')) {
            showToast('Пожалуйста, заполните это поле');
            return;
        }
        answers[q.id] = input.value;
    } else if (q.type === 'options') {
        if (!answers[q.id]) {
            showToast('Пожалуйста, выберите вариант');
            return;
        }
    }

    currentStep++;
    renderQuestion();
}

async function finishSurvey() {
    const q = questions[currentStep];
    const input = document.getElementById(`ans-${q.id}`);
    if (q.type !== 'options' && q.type !== 'rules') {
        answers[q.id] = input.value;
    }

    const nickname = answers[1];
    
    // Подготовка данных для Discord
    const fields = questions.filter(q => q.type !== 'rules').map(q => ({
        name: `${q.id}. ${q.title}`,
        value: answers[q.id] || "Не указано",
        inline: false
    }));

    const payload = {
        embeds: [{
            title: "🚀 Новая заявка на VanillaCraft!",
            color: 0x00f2ff,
            fields: fields,
            footer: { text: `Никнейм: ${nickname}` },
            timestamp: new Date()
        }]
    };

    try {
        // Отправляем ТОЛЬКО в Discord. Это 100% работает на Vercel.
        const response = await fetch(WEBHOOK_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (response.ok) {
            requestNotifications(nickname);
        } else {
            throw new Error('Ошибка Discord');
        }
    } catch (err) {
        showToast('Ошибка при отправке. Проверьте интернет или Discord.');
    }
}

function requestNotifications(nickname) {
    const container = document.getElementById('survey-container');
    container.innerHTML = `
        <div class="question-step" style="text-align: center; padding: 20px 0;">
            <div style="font-size: 4rem; color: var(--primary); margin-bottom: 20px;">🔔</div>
            <h3>Уведомления</h3>
            <p style="color: var(--text-dim); font-size: 0.95rem; margin-bottom: 20px;">
                Сейчас браузер запросит разрешение на уведомления. Мы уведомим вас, когда ваша заявка будет принята!
            </p>
            <p style="color: #ffcc00; font-size: 0.85rem; background: rgba(255, 204, 0, 0.1); padding: 10px; border-radius: 10px; margin-bottom: 25px;">
                Если вы не согласны, заходите на сервер каждые 5 минут. Наша администрация работает быстро!
            </p>
            <button class="btn btn-primary" onclick="handleNotificationPermission('${nickname}')">Разрешить и завершить</button>
        </div>
    `;
}

function handleNotificationPermission(nickname) {
    if ("Notification" in window) {
        Notification.requestPermission().then(permission => {
            showSuccess(nickname);
        });
    } else {
        showSuccess(nickname);
    }
}

function showSuccess(nickname) {
    const container = document.getElementById('survey-container');
    container.innerHTML = `
        <div class="question-step" style="text-align: center; padding: 40px 0;">
            <div style="font-size: 5rem; color: var(--primary); margin-bottom: 20px;">✅</div>
            <h3>Заявка отправлена!</h3>
            <p style="color: var(--text-dim)">Спасибо, ${nickname}! Мы получили вашу заявку и уже начали её проверку.</p>
            <p style="color: var(--text-dim); font-size: 0.8rem; margin-top: 10px;">Заходите на сервер, чтобы узнать статус заявки!</p>
            <button class="btn btn-primary" style="margin-top: 30px;" onclick="hideSurvey()">Вернуться на главную</button>
        </div>
    `;
}

function copyIP() {
    const ip = document.getElementById('server-ip').innerText;
    navigator.clipboard.writeText(ip).then(() => {
        showToast('IP сервера скопирован!');
    });
}
