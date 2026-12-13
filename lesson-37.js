/*** Логика урока 37 */

/* ========================================================= */
/* ЗАДАНИЕ 1: Прочитай слоги */
/* ========================================================= */

// Переключение статуса прочтения строки
function toggleL37T1Row(rowElement) {
    rowElement.classList.toggle('read');              // Добавляем/убираем класс "read"
    
    const icon = rowElement.querySelector('.l37-t1-icon'); // Находим иконку внутри строки
    
    if (rowElement.classList.contains('read')) {      // Если строка прочитана
        icon.textContent = '🟢';                      // Зеленый кружок
    } else {
        icon.textContent = '⚪';                      // Белый кружок
    }
}

// Функция проверки задания 1
function checkL37Task1() {
    const card = document.querySelectorAll('.white-card')[0]; // Первая карточка
    const rows = card.querySelectorAll('.l37-t1-row'); // Все строки со слогами
    const resArea = document.getElementById('res-37-1'); // Блок результата
    
    let readCount = 0;                                // Счетчик прочитанных строк
    
    rows.forEach(row => {
        if (row.classList.contains('read')) {         // Если строка прочитана
            readCount++;                              // Увеличиваем счетчик
        }
    });
    
    if (readCount === rows.length) {                  // Все строки прочитаны
        resArea.innerHTML = "<b>Отлично! Все ряды слогов прочитаны чётко и без ошибок!</b>";
        resArea.style.color = "#27ae60";              // Зеленый цвет успеха
    } else {
        resArea.innerHTML = `<b>Прочитано строк: ${readCount} из ${rows.length}. Прочитай оставшиеся ряды и нажми на них!</b>`;
        resArea.style.color = "#e67e22";              // Оранжевый цвет подсказки
    }
}


/* ========================================================= */
/* ЗАДАНИЕ 2: Вставь буквы Ш или Щ */
/* ========================================================= */

// Функция проверки задания 2
function checkL37Task2() {
    const card = document.querySelectorAll('.white-card')[1]; // Вторая карточка
    const words = card.querySelectorAll('.l37-t2-word'); // Все слова
    const resArea = document.getElementById('res-37-2'); // Блок результата

    let allCorrect = true;                            // Флаг: все ли верно
    let allFilled = true;                             // Флаг: все ли заполнено
    let correctCount = 0;                             // Счетчик правильных ответов

    words.forEach(word => {
        const input = word.querySelector('.l37-t2-input'); // Инпут внутри слова
        const userAnswer = input.value.trim().toLowerCase(); // Введенная буква
        const correctAnswer = word.dataset.answer.toLowerCase(); // Правильная буква

        // Сбрасываем старые стили
        word.classList.remove('word-correct');
        input.classList.remove('wrong');

        if (userAnswer === "") {                      // Если поле пустое
            allFilled = false;                        // Снимаем флаг
            input.classList.add('wrong');             // Красная подсветка
            allCorrect = false;
        } else if (userAnswer === correctAnswer) {    // Если буква верная
            word.classList.add('word-correct');       // Синяя подсветка всего слова
            correctCount++;                           // Счетчик +1
        } else {
            input.classList.add('wrong');             // Красная подсветка инпута
            allCorrect = false;                       // Снимаем флаг
        }
    });

    // Формируем сообщение
    if (!allFilled) {                                 // Есть пустые поля
        resArea.innerHTML = "<b>Не все буквы вставлены! Заполни все пустые клетки!</b>";
        resArea.style.color = "#e67e22";              // Оранжевый цвет
    } else if (allCorrect) {                          // Всё верно
        resArea.innerHTML = "<b>Отлично! Все буквы вставлены абсолютно правильно!</b>";
        resArea.style.color = "#27ae60";              // Зеленый цвет
    } else {                                          // Есть ошибки
        resArea.innerHTML = `<b>Правильно вставлено: ${correctCount} из ${words.length}. Проверь буквы в красных рамках!</b>`;
        resArea.style.color = "#e67e22";              // Оранжевый цвет
    }
}

/* ========================================================= */
/* ЗАДАНИЕ 3: Расколдуй слова */
/* ========================================================= */

// Функция проверки задания 3
function checkL37Task3() {
    const card = document.querySelectorAll('.white-card')[2]; // Третья карточка
    const inputs = card.querySelectorAll('.l37-t3-input'); // Все поля ввода
    const resArea = document.getElementById('res-37-3'); // Блок результата

    let allCorrect = true;                            // Флаг: все ли верно
    let allFilled = true;                             // Флаг: все ли заполнено
    let correctCount = 0;                             // Счетчик правильных ответов

    inputs.forEach(input => {
        // Очищаем ввод: нижний регистр, убираем пробелы по краям, точки, ё->е
        const userAnswer = input.value.trim().toLowerCase().replace(/[.,!?;:]+$/, "").replace(/ё/g, "е");
        // Получаем массив эталонов из data-answer
        const allowedAnswers = input.dataset.answer.toLowerCase().replace(/ё/g, "е").split('|');

        // Сбрасываем старые стили
        input.classList.remove('correct', 'wrong');

        if (userAnswer === "") {                      // Если поле пустое
            allFilled = false;                        // Снимаем флаг
            input.classList.add('wrong');             // Красная подсветка
        } else if (allowedAnswers.includes(userAnswer)) { // Если ответ совпал
            input.classList.add('correct');           // Зеленая подсветка
            correctCount++;                           // Счетчик +1
        } else {
            input.classList.add('wrong');             // Красная подсветка
            allCorrect = false;                       // Снимаем флаг
        }
    });

    // Формируем сообщение
    if (!allFilled) {                                 // Есть пустые поля
        resArea.innerHTML = "<b>Не все слова расколдованы! Заполни все поля!</b>";
        resArea.style.color = "#e67e22";              // Оранжевый цвет
    } else if (allCorrect) {                          // Всё верно
        resArea.innerHTML = "<b>Превосходно! Ты расколдовал все слова Бабы-яги абсолютно правильно!</b>";
        resArea.style.color = "#27ae60";              // Зеленый цвет
    } else {                                          // Есть ошибки
        resArea.innerHTML = `<b>Правильно расколдовано: ${correctCount} из ${inputs.length}. Проверь слова в красных рамках!</b>`;
        resArea.style.color = "#e67e22";              // Оранжевый цвет
    }
}

/* ========================================================= */
/* ЗАДАНИЕ 4: Вставь пропущенные буквы */
/* ========================================================= */

// Функция проверки задания 4
function checkL37Task4() {
    const resArea = document.getElementById('res-37-4'); // Блок результата
    const card = resArea.closest('.white-card');          // Карточка задания
    const words = card.querySelectorAll('.l37-t4-cells'); // Все ряды с ячейками

    let allCorrect = true;                            // Флаг: все ли верно
    let allFilled = true;                             // Флаг: все ли заполнено
    let correctCount = 0;                             // Счетчик правильных слов

    words.forEach(word => {
        const inputs = word.querySelectorAll('.l37-t4-input'); // Все инпуты в слове
        const allowedAnswers = word.dataset.answer.toLowerCase().replace(/ё/g, "е").split('|'); // Массив эталонов
        
        let currentWord = "";                         // Собираем слово целиком для сверки
        let emptyInputs = 0;                          // Счетчик пустых ячеек

        // Проходимся по всем инпутам и собираем слово
        inputs.forEach(input => {
            const val = input.value.trim().toLowerCase().replace(/ё/g, "е"); // Берем букву
            currentWord += val;                       // Добавляем в слово
            input.classList.remove('wrong');          // Сбрасываем стили
            if (val === "") emptyInputs++;            // Считаем пустые
        });

        // Сбрасываем стили с ряда
        word.classList.remove('correct');

        if (emptyInputs > 0) {                        // Есть пустые клетки
            allFilled = false;
            // Подсвечиваем пустые инпуты красным
            inputs.forEach(input => {
                if (input.value.trim() === "") input.classList.add('wrong');
            });
        }

        // Проверяем, совпало ли слово с одним из разрешенных вариантов
        const isCorrect = allowedAnswers.includes(currentWord);

        if (!isCorrect) {
            allCorrect = false;
            
            // Если слово неверное, точечно подсвечиваем неправильные буквы
            let letterIndex = 0;
            inputs.forEach(input => {
                const val = input.value.trim().toLowerCase().replace(/ё/g, "е");
                // Сравниваем с правильной буквой (берем первый вариант из allowedAnswers)
                const correctLetter = allowedAnswers[0][letterIndex];
                if (val !== correctLetter) {
                    input.classList.add('wrong');
                }
                letterIndex++;
            });
        }

        // Если слово верное
        if (isCorrect && emptyInputs === 0) {
            word.classList.add('correct');
            correctCount++;
        }
    });

    // Формируем сообщение
    if (!allFilled) {
        resArea.innerHTML = "<b>Не все буквы вставлены! Заполни пустые клетки!</b>";
        resArea.style.color = "#e67e22";              // Оранжевый цвет
    } else if (allCorrect) {
        resArea.innerHTML = "<b>Отлично! Все слова разгаданы абсолютно правильно!</b>";
        resArea.style.color = "#27ae60";              // Зеленый цвет
    } else {
        resArea.innerHTML = `<b>Правильно разгадано: ${correctCount} из ${words.length}. Проверь буквы в красных рамках!</b>`;
        resArea.style.color = "#e67e22";              // Оранжевый цвет
    }
}


/* ========================================================= */
/* ЗАДАНИЕ 5: Придумай предложения */
/* ========================================================= */

// Функция проверки задания 5
function checkL37Task5() {
    const card = document.querySelectorAll('.white-card')[4]; // Пятая карточка
    const inputs = card.querySelectorAll('.l37-t5-input'); // Все поля ввода
    const resArea = document.getElementById('res-37-5'); // Блок результата

    let allFilled = true;                             // Флаг: все ли поля заполнены
    let filledCount = 0;                              // Счетчик заполненных полей

    inputs.forEach(input => {
        const text = input.value.trim();              // Получаем текст без пробелов по краям

        // Сбрасываем старые стили
        input.classList.remove('filled', 'empty');

        // Считаем поле заполненным, если введено хотя бы 5 символов
        if (text.length >= 5) {
            input.classList.add('filled');            // Зеленая подсветка
            filledCount++;                            // Увеличиваем счетчик
        } else {
            input.classList.add('empty');             // Красная подсветка
            allFilled = false;                        // Снимаем флаг
        }
    });

    // Формируем сообщение
    if (allFilled) {
        resArea.innerHTML = "<b>Отлично! Ты составил предложения ко всем картинкам!</b>";
        resArea.style.color = "#27ae60";              // Зеленый цвет успеха
    } else {
        resArea.innerHTML = `<b>Заполнено полей: ${filledCount} из ${inputs.length}. Придумай предложение для каждой пары картинок!</b>`;
        resArea.style.color = "#e67e22";              // Оранжевый цвет подсказки
    }
}

/* ========================================================= */
/* ЗАДАНИЕ 6: Посчитай вещи */
/* ========================================================= */

// Функция проверки задания 6
function checkL37Task6() {
    const card = document.querySelectorAll('.white-card')[5]; // Шестая карточка
    const input = card.querySelector('.l37-t6-input'); // Поле ввода
    const resArea = document.getElementById('res-37-6'); // Блок результата

    const userAnswer = input.value.trim();            // Получаем введенное значение
    const correctAnswer = input.dataset.answer;       // Получаем эталон (10)

    // Сбрасываем старые стили
    input.classList.remove('correct', 'wrong');

    if (userAnswer === "") {                          // Если пусто
        input.classList.add('wrong');                 // Красная подсветка
        resArea.innerHTML = "<b>Впиши ответ в поле!</b>";
        resArea.style.color = "#e67e22";              // Оранжевый цвет
    } else if (userAnswer === correctAnswer) {        // Если число совпало
        input.classList.add('correct');               // Зеленая подсветка
        resArea.innerHTML = "<b>Отлично! Ты посчитал абсолютно правильно! (10 вещей)</b>";
        resArea.style.color = "#27ae60";              // Зеленый цвет
    } else {
        input.classList.add('wrong');                 // Красная подсветка
        resArea.innerHTML = "<b>Подумай ещё раз! Пересчитай вещи внимательно.</b>";
        resArea.style.color = "#e67e22";              // Оранжевый цвет
    }
}

/* ========================================================= */
/* ЗАДАНИЕ 7: Найди ошибки (буквы Ш и Щ) */
/* ========================================================= */

// Функция проверки задания 7
function checkL37Task7() {
    const resArea = document.getElementById('res-37-7'); // Блок результата
    const card = resArea.closest('.white-card');          // Карточка задания
    const words = card.querySelectorAll('.l37-t7-word'); // Все слова с интерактивными буквами

    let allCorrect = true;                            // Флаг: все ли верно
    let allFilled = true;                             // Флаг: все ли заполнено
    let correctCount = 0;                             // Счетчик правильных слов

    words.forEach(word => {
        const input = word.querySelector('.l37-t7-input'); // Поле ввода внутри слова
        const userLetter = input.value.trim().toLowerCase().replace(/ё/g, "е"); // Введенная буква
        
        // Получаем эталонные варианты ответов
        const allowedAnswers = word.dataset.answer.toLowerCase().replace(/ё/g, "е").split('|');
        
        // Собираем слово целиком
        let currentWord = "";
        // Используем cloneNode, чтобы безопасно получить текст без изменения DOM
        const clone = word.cloneNode(true);
        // Удаляем инпут из клона и вставляем на его место введенную букву
        const clonedInput = clone.querySelector('.l37-t7-input');
        if (clonedInput) {
            clonedInput.replaceWith(document.createTextNode(userLetter));
        }
        // Получаем итоговый текст (убираем пробелы, приводим к нижнему регистру)
        currentWord = clone.textContent.trim().toLowerCase().replace(/\s+/g, '').replace(/ё/g, "е");

        // Сбрасываем старые стили
        word.classList.remove('correct', 'wrong');

        if (input.value.trim() === "") {              // Если поле пустое
            allFilled = false;                        // Снимаем флаг
            word.classList.add('wrong');              // Красная подсветка слова
        } else if (allowedAnswers.includes(currentWord)) { // Если слово совпало с одним из вариантов
            word.classList.add('correct');            // Зеленая подсветка слова
            correctCount++;                           // Счетчик +1
        } else {
            word.classList.add('wrong');              // Красная подсветка слова
            allCorrect = false;                       // Снимаем флаг
        }
    });

    // Формируем сообщение
    if (!allFilled) {                                 // Есть пустые поля
        resArea.innerHTML = "<b>Не все буквы на месте! Заполни пустые клетки!</b>";
        resArea.style.color = "#e67e22";              // Оранжевый цвет
    } else if (allCorrect) {                          // Всё верно
        resArea.innerHTML = "<b>Отлично! Ты настоящий сыщик — все буквы проверены правильно!</b>";
        resArea.style.color = "#27ae60";              // Зеленый цвет
    } else {                                          // Есть ошибки
        resArea.innerHTML = `<b>Правильно проверено слов: ${correctCount} из ${words.length}. Проверь слова в красных рамках!</b>`;
        resArea.style.color = "#e67e22";              // Оранжевый цвет
    }
}

/* ========================================================= */
/* ЗАДАНИЕ 8: Поменяй порядок предложений */
/* ========================================================= */

function checkL37Task8() {
    // Ищем карточку задания 8 по ID результата (надежнее, чем по индексу)
    const resArea = document.getElementById('res-37-8');
    // Находим все предложения именно в этой карточке
    const card = resArea.closest('.white-card');
    const items = card.querySelectorAll('.l37-t8-item');

    let allCorrect = true;
    let allFilled = true;
    let correctCount = 0;

    items.forEach(item => {
        const input = item.querySelector('.l37-t8-input');
        // Принудительно преобразуем в число и убираем пробелы
        const userAnswer = Number(input.value.trim());
        const correctOrder = Number(item.dataset.order);

        // Сбрасываем старые стили
        item.classList.remove('correct', 'wrong');

        if (input.value.trim() === "") {
            allFilled = false;
            item.classList.add('wrong');
        } else if (userAnswer === correctOrder) {
            item.classList.add('correct');
            correctCount++;
        } else {
            item.classList.add('wrong');
            allCorrect = false;
        }
    });

    if (!allFilled) {
        resArea.innerHTML = "<b>Не во всех квадратиках стоят номера! Заполни все!</b>";
        resArea.style.color = "#e67e22";
    } else if (allCorrect) {
        resArea.innerHTML = "<b>Отлично! Ты правильно составил рассказ «На реке»!</b><br><span style='font-size:0.9em;color:#555;'><i>Проверь себя: прочитай рассказ по порядку.</i></span>";
        resArea.style.color = "#27ae60";
    } else {
        resArea.innerHTML = `<b>Правильно поставлено номеров: ${correctCount} из ${items.length}. Подумай, как составить рассказ по порядку!</b>`;
        resArea.style.color = "#e67e22";
    }
}

/* ========================================================= */
/* ЗАДАНИЕ 9: Игра «Сыщик» */
/* ========================================================= */

// Функция проверки правильности подсчета предметов
function checkL37Task9() {
    const resArea = document.getElementById('res-37-9'); // Блок результата
    const card = resArea.closest('.white-card');          // Находим карточку этого задания
    const inputs = card.querySelectorAll('.l37-t9-input'); // Все поля ввода

    let allCorrect = true;                            // Флаг: все ли верно

    inputs.forEach(input => {
        const userValue = input.value.trim();         // Введенное число
        const correctAnswer = input.dataset.answer;   // Правильный ответ из data-answer

        // Сбрасываем старые стили
        input.classList.remove('correct', 'wrong');

        if (userValue === correctAnswer && userValue !== "") { // Если число совпало и не пусто
            input.classList.add('correct');           // Зеленая подсветка
        } else {
            input.classList.add('wrong');             // Красная подсветка
            allCorrect = false;                       // Фиксируем ошибку
        }
    });

    // Формируем сообщение
    if (allCorrect) {
        resArea.innerHTML = "<b>Великолепно! Ты настоящий сыщик и верно сосчитал все предметы!</b>";
        resArea.style.color = "#27ae60";              // Зеленый цвет
    } else {
        resArea.innerHTML = "<b>В подсчете есть ошибки или пропущенные клеточки. Проверь внимательно еще раз!</b>";
        resArea.style.color = "#e67e22";              // Оранжевый цвет
    }
}

/* ========================================================= */
/* ЗАДАНИЕ 4: Автоматический переход фокуса */
/* ========================================================= */

// Ждем полной загрузки HTML-документа
document.addEventListener('DOMContentLoaded', () => {
    // Находим все инпуты в задании 4
    const inputs = document.querySelectorAll('.l37-t4-input');

    inputs.forEach((input, index) => {
        // Событие при вводе символа
        input.addEventListener('input', (e) => {
            // Если пользователь ввел символ (а не удалил)
            if (input.value.length === 1) {
                // Ищем следующий инпут в этом же слове
                const nextInput = inputs[index + 1];
                
                // Проверяем, что следующий инпут существует и находится в том же слове (чтобы не перескакивать на другое слово)
                if (nextInput && nextInput.closest('.l37-t4-cells') === input.closest('.l37-t4-cells')) {
                    nextInput.focus(); // Переводим фокус
                }
            }
        });

        // Событие при нажатии клавиш (для обработки Backspace)
        input.addEventListener('keydown', (e) => {
            // Если нажата клавиша Backspace и поле пустое
            if (e.key === 'Backspace' && input.value.length === 0) {
                // Ищем предыдущий инпут в этом же слове
                const prevInput = inputs[index - 1];

                // Проверяем, что предыдущий инпут существует и находится в том же слове
                if (prevInput && prevInput.closest('.l37-t4-cells') === input.closest('.l37-t4-cells')) {
                    prevInput.focus(); // Возвращаем фокус назад
                }
            }
        });
    });
});
