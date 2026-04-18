// Конфигурация по умолчанию
const DEFAULT_CONFIG = {
    min: 1,
    max: 10,
    attempts: 5
};

// Глобальное состояние игры (обновляется при старте)
let game = {
    secret: null,
    min: null,
    max: null,
    attemptsLeft: null,
    totalAttempts: null
};

/**
 * Запрашивает у пользователя настройки сложности
 * @returns {Promise<{min: number, max: number, attempts: number}>} - объект с настройками
 */
function configureGame() {
    const wantCustom = confirm(
        "🎮 Настройка сложности\n\n" +
        "Нажмите «ОК», чтобы изменить диапазон чисел и количество попыток.\n" +
        "«Отмена» — стандартная игра (1–10, 5 попыток)."
    );

    if (!wantCustom) {
        return { ...DEFAULT_CONFIG };
    }

    // Функция для безопасного ввода числа
    const askNumber = (message, validator) => {
        let value = null;
        while (value === null) {
            const input = prompt(message);
            if (input === null) return null; // отмена

            const num = Number(input.trim());
            if (isNaN(num) || !Number.isInteger(num)) {
                alert("❌ Ошибка: введите целое число.");
                continue;
            }
            if (validator && !validator(num)) {
                continue;
            }
            value = num;
        }
        return value;
    };

    const min = askNumber(
        "Введите минимальное число (целое, ≥ 1):",
        (n) => n >= 1 || (alert("Минимум не может быть меньше 1"), false)
    );
    if (min === null) return { ...DEFAULT_CONFIG };

    const max = askNumber(
        `Введите максимальное число (> ${min}):`,
        (n) => n > min || (alert(`Максимум должен быть больше ${min}`), false)
    );
    if (max === null) return { ...DEFAULT_CONFIG };

    const attempts = askNumber(
        "Введите количество попыток (≥ 1):",
        (n) => n >= 1 || (alert("Попыток должно быть хотя бы 1"), false)
    );
    if (attempts === null) return { ...DEFAULT_CONFIG };

    return { min, max, attempts };
}

/**
 * Инициализация новой игры с заданными параметрами
 * @param {object} config - {min, max, attempts}
 */
function initGame(config) {
    game.min = config.min;
    game.max = config.max;
    game.totalAttempts = config.attempts;
    game.attemptsLeft = config.attempts;
    game.secret = Math.floor(Math.random() * (game.max - game.min + 1)) + game.min;
}

/**
 * Рекурсивная функция одной попытки
 * @returns {boolean} - true, если игра закончена (победа или поражение), иначе false (продолжаем)
 */
function makeAttempt() {
    // Проверка: остались ли попытки
    if (game.attemptsLeft <= 0) {
        alert(`💀 Вы проиграли! Загаданное число было ${game.secret}.`);
        return true; // игра окончена
    }

    const attemptNumber = game.totalAttempts - game.attemptsLeft + 1;
    const userInput = prompt(
        `🔢 Попытка ${attemptNumber} из ${game.totalAttempts}\n` +
        `Осталось попыток: ${game.attemptsLeft}\n` +
        `Введите число от ${game.min} до ${game.max}:`
    );

    // Обработка отмены
    if (userInput === null) {
        const restart = confirm("Вы прервали игру. Хотите начать заново?");
        if (restart) {
            startNewGame(); // перезапуск с настройками по умолчанию
        } else {
            alert("👋 До свидания!");
            return true; // полный выход
        }
        return true; // остановить текущую игру
    }

    // Валидация числа
    const trimmed = userInput.trim();
    if (!/^-?\d+$/.test(trimmed)) {
        alert("⚠️ Ошибка: введите целое число (цифры, знак минус не нужен).");
        return makeAttempt(); // повторный ввод без потери попытки
    }

    const guess = parseInt(trimmed, 10);
    if (guess < game.min || guess > game.max) {
        alert(`⚠️ Число должно быть в диапазоне [${game.min}, ${game.max}].`);
        return makeAttempt(); // без потери попытки
    }

    // Сравнение
    game.attemptsLeft--;

    if (guess === game.secret) {
        alert(`🎉 ПОБЕДА! Вы угадали число ${game.secret} за ${attemptNumber} попытку(и). 🎉`);
        return true; // игра окончена победой
    }

    // Подсказка
    const hint = guess < game.secret ? "больше" : "меньше";
    alert(`📊 Число ${guess} ${hint} загаданного.`);

    // Рекурсивный вызов следующей попытки
    return makeAttempt();
}

/**
 * Запуск одной полной игры (с предварительной настройкой)
 */
function playOneGame() {
    const config = configureGame();
    initGame(config);

    const gameFinished = makeAttempt();

    if (gameFinished) {
        const playAgain = confirm("🎲 Сыграем ещё раз?");
        if (playAgain) {
            startNewGame();
        } else {
            alert("✨ Спасибо за игру! Возвращайтесь! ✨");
        }
    }
}

/**
 * Точка входа — запуск новой игры
 */
function startNewGame() {
    playOneGame();
}

// Запуск игры
startNewGame();