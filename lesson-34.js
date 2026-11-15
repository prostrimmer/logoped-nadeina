/*** Логика урока 34 */
/* ========================================================= */
/* ЗАДАНИЕ 1: Ряды слогов и словосочетаний */
/* ========================================================= */

// Переключение статуса прочтения строки
function toggleL34T1Row(rowElement) {
    rowElement.classList.toggle('read');              // Добавляем/убираем класс "read"
    
    const icon = rowElement.querySelector('.l34-t1-icon'); // Находим иконку внутри строки
    
    if (rowElement.classList.contains('read')) {      // Если строка прочитана
        icon.textContent = '🟢';                      // Зеленый кружок
    } else {
        icon.textContent = '⚪';                      // Белый кружок
    }
}

// Функция проверки задания 1
function checkL34Task1() {
    const card = document.querySelectorAll('.white-card')[0]; // Первая карточка
    const rows = card.querySelectorAll('.l34-t1-row, .l34-t1-phrase-row'); // Все строки (слоги + словосочетания)
    const resArea = document.getElementById('res-34-1'); // Блок результата
    
    let readCount = 0;                                // Счетчик прочитанных строк
    rows.forEach(row => {
        if (row.classList.contains('read')) {         // Если строка прочитана
            readCount++;                              // Увеличиваем счетчик
        }
    });
    
    if (readCount === rows.length) {                  // Все строки прочитаны
        resArea.innerHTML = "<b>Отлично! Все ряды слогов и словосочетания прочитаны чётко и без ошибок!</b>";
        resArea.style.color = "#27ae60";              // Зеленый цвет успеха
    } else {
        resArea.innerHTML = `<b>Прочитано строк: ${readCount} из ${rows.length}. Повтори все ряды слогов и нажимай на строки!</b>`;
        resArea.style.color = "#e67e22";              // Оранжевый цвет подсказки
    }
}

/* ========================================================= */
/* ЗАДАНИЕ 2: Кто это? Что он делает? */
/* ========================================================= */

// Функция проверки задания 2
function checkL34Task2() {
    const card = document.querySelectorAll('.white-card')[1]; // Вторая карточка
    const inputs = card.querySelectorAll('.l34-t2-input'); // Все поля ввода
    const resArea = document.getElementById('res-34-2'); // Блок результата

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
        resArea.innerHTML = "<b>Отлично! Все предложения составлены и записаны!</b>";
        resArea.style.color = "#27ae60";              // Зеленый цвет успеха
    } else {
        resArea.innerHTML = `<b>Заполнено полей: ${filledCount} из ${inputs.length}. Напиши предложение для каждого слова!</b>`;
        resArea.style.color = "#e67e22";              // Оранжевый цвет подсказки
    }
}

/* ========================================================= */
/* ЗАДАНИЕ 3: Игра «Эхо» */
/* ========================================================= */

// Функция проверки задания 3
function checkL34Task3() {
    const card = document.querySelectorAll('.white-card')[2]; // Третья карточка
    const inputs = card.querySelectorAll('.l34-t3-input'); // Все поля ввода
    const resArea = document.getElementById('res-34-3'); // Блок результата

    let allCorrect = true;                            // Флаг: все ли ответы верны
    let allFilled = true;                             // Флаг: все ли поля заполнены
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
        resArea.innerHTML = "<b>Не все слова образованы! Заполни все поля!</b>";
        resArea.style.color = "#e67e22";              // Оранжевый цвет
    } else if (allCorrect) {                          // Всё верно
        resArea.innerHTML = "<b>Превосходно! Все слова образованы абсолютно правильно!</b>";
        resArea.style.color = "#27ae60";              // Зеленый цвет
    } else {                                          // Есть ошибки
        resArea.innerHTML = `<b>Правильно образовано: ${correctCount} из ${inputs.length}. Проверь слова в красных рамках!</b>`;
        resArea.style.color = "#e67e22";              // Оранжевый цвет
    }
}

/* ========================================================= */
/* ЗАДАНИЕ 4: Профессии (Drag-and-Drop) */
/* ========================================================= */

// Инициализация Drag-and-Drop при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    const tools = document.querySelectorAll('.l34-t4-tool-box'); // Находим все инструменты
    const profs = document.querySelectorAll('.l34-t4-prof-box'); // Находим все профессии

    // --- ДЛЯ КОМПЬЮТЕРОВ (HTML5 Drag and Drop) ---
    tools.forEach(tool => {
        tool.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', tool.id); // Сохраняем ID инструмента
            e.dataTransfer.effectAllowed = 'move';         // Разрешаем перемещение
        });
    });

    profs.forEach(prof => {
        prof.addEventListener('dragover', (e) => {
            e.preventDefault();                            // Отменяем стандартное поведение
            prof.classList.add('drag-over');               // Подсвечиваем зону сброса
        });

        prof.addEventListener('dragleave', () => {
            prof.classList.remove('drag-over');            // Убираем подсветку
        });

        prof.addEventListener('drop', (e) => {
            e.preventDefault();                            // Отменяем стандарт
            prof.classList.remove('drag-over');            // Убираем подсветку
            
            const toolId = e.dataTransfer.getData('text/plain'); // Получаем ID инструмента
            const toolElement = document.getElementById(toolId); // Находим сам элемент
            
            if (toolElement) {
                handleDrop(toolElement, prof);             // Обрабатываем совпадение
            }
        });
    });

    // --- ДЛЯ МОБИЛЬНЫХ УСТРОЙСТВ (Touch Events) ---
    let draggedTool = null;                                // Переменная для хранения тащимого элемента

    tools.forEach(tool => {
        // Касание началось
        tool.addEventListener('touchstart', (e) => {
            draggedTool = tool;                            // Запоминаем элемент
            tool.style.opacity = '0.5';                    // Делаем полупрозрачным
        }, { passive: true });

        // Движение пальца
        tool.addEventListener('touchmove', (e) => {
            if (!draggedTool) return;                      // Если ничего не тащим — выходим
            e.preventDefault();                            // Блокируем скролл
            
            const touch = e.touches[0];                    // Текущее касание
            const element = document.elementFromPoint(touch.clientX, touch.clientY); // Элемент под пальцем
            const profBox = element ? element.closest('.l34-t4-prof-box') : null; // Ищем карточку профессии

            profs.forEach(p => p.classList.remove('drag-over')); // Снимаем подсветку со всех
            if (profBox) profBox.classList.add('drag-over'); // Подсвечиваем нужную
        }, { passive: false });

        // Касание закончилось
        tool.addEventListener('touchend', (e) => {
            if (!draggedTool) return;
            tool.style.opacity = '1';                      // Возвращаем прозрачность
            
            const touch = e.changedTouches[0];             // Координаты отпускания
            const element = document.elementFromPoint(touch.clientX, touch.clientY); // Элемент под пальцем
            const profBox = element ? element.closest('.l34-t4-prof-box') : null; // Ищем профессию

            if (profBox) {
                handleDrop(draggedTool, profBox);          // Обрабатываем совпадение
            }
            
            profs.forEach(p => p.classList.remove('drag-over')); // Убираем подсветку
            draggedTool = null;                            // Сбрасываем переменную
        });
    });
});

// Вспомогательная функция обработки сброса
function handleDrop(toolElement, profBox) {
    const toolTarget = toolElement.dataset.target;         // Кому принадлежит инструмент
    const profId = profBox.dataset.id;                     // ID профессии

    if (toolTarget === profId) {                           // Если пара совпала
        // 1. Меняем картинку профессии на новую (специалист с инструментом)
        const img = profBox.querySelector('.l34-t4-prof-img');
        if (img) {
            img.src = `images/lesson_34_4_matched_${profId}.png`; // Путь к новой картинке
        }
        
        // 2. Делаем рамку профессии зеленой (успех)
        profBox.style.borderColor = '#27ae60';             // Зеленая рамка
        profBox.style.backgroundColor = '#d4edda';         // Зеленый фон
        
        // 3. Прячем инструмент из нижней панели
        toolElement.classList.add('matched');              // Скрываем инструмент
    }
}

// Функция проверки задания 4
function checkL34Task4() {
    const card = document.querySelectorAll('.white-card')[3]; // Четвертая карточка
    const profs = card.querySelectorAll('.l34-t4-prof-box'); // Все профессии
    const resArea = document.getElementById('res-34-4'); // Блок результата

    let matchedCount = 0;                              // Счетчик совпадений

    profs.forEach(prof => {
        if (prof.style.borderColor === 'rgb(39, 174, 96)') { // Проверяем, зеленая ли рамка (значит, совпало)
            matchedCount++;
        }
    });

    if (matchedCount === profs.length) {               // Все инструменты на своих местах
        resArea.innerHTML = "<b>Отлично! Все инструменты нашли своих хозяев!</b>";
        resArea.style.color = "#27ae60";               // Зеленый цвет
    } else {
        resArea.innerHTML = `<b>Найдено пар: ${matchedCount} из ${profs.length}. Перетащи оставшиеся инструменты!</b>`;
        resArea.style.color = "#e67e22";               // Оранжевый цвет
    }
}

/* ========================================================= */
/* ЗАДАНИЕ 4: Профессии (Клик-логика) */
/* ========================================================= */

let selectedToolL34T4 = null; // Переменная для хранения выбранного инструмента

// Функция выбора инструмента
function pickL34T4(toolElement) {
    if (toolElement.classList.contains('matched')) return; // Если инструмент уже использован — игнорируем

    document.querySelectorAll('.l34-t4-tool-box').forEach(el => el.classList.remove('selected')); // Снимаем выделение со всех
    toolElement.classList.add('selected'); // Выделяем текущий
    selectedToolL34T4 = toolElement;       // Запоминаем его в переменную
}

// Функция выбора профессии (сброса инструмента)
function dropL34T4(profElement) {
    if (!selectedToolL34T4) return; // Если инструмент не выбран — ничего не делаем

    const toolTarget = selectedToolL34T4.dataset.target; // Кому принадлежит инструмент
    const profId = profElement.dataset.id;               // ID профессии

    if (toolTarget === profId) {                         // Если пара совпала
        const img = profElement.querySelector('.l34-t4-prof-img');
        
        // Замена картинки: берем путь из атрибута data-new
        if (img && img.dataset.new) {
            img.src = img.dataset.new;                   // Меняем картинку
        }

        // Делаем рамку профессии зеленой
        profElement.style.borderColor = '#27ae60';
        profElement.style.backgroundColor = '#d4edda';
        profElement.style.borderStyle = 'solid';
        
        // Прячем инструмент
        selectedToolL34T4.classList.remove('selected');
        selectedToolL34T4.classList.add('matched');
        
        // Сбрасываем выбранный инструмент
        selectedToolL34T4 = null;
    } else {
        // Если ошиблись — мигаем красным
        profElement.style.borderColor = '#e74c3c';
        setTimeout(() => { profElement.style.borderColor = '#b3e5fc'; }, 500);
        
        selectedToolL34T4.classList.remove('selected');
        selectedToolL34T4 = null;
    }
}

// Функция проверки задания 4
function checkL34Task4() {
    const card = document.querySelectorAll('.white-card')[3]; // Четвертая карточка
    const profs = card.querySelectorAll('.l34-t4-prof-box'); // Все профессии
    const resArea = document.getElementById('res-34-4'); // Блок результата

    let matchedCount = 0;

    profs.forEach(prof => {
        if (prof.style.borderColor === 'rgb(39, 174, 96)') { // Проверяем, зеленая ли рамка
            matchedCount++;
        }
    });

    if (matchedCount === profs.length) {
        resArea.innerHTML = "<b>Отлично! Все инструменты нашли своих хозяев!</b>";
        resArea.style.color = "#27ae60";               // Зеленый цвет
    } else {
        resArea.innerHTML = `<b>Найдено пар: ${matchedCount} из ${profs.length}. Выбери инструмент и нажми на профессию!</b>`;
        resArea.style.color = "#e67e22";               // Оранжевый цвет
    }
}

/* ========================================================= */
/* ЗАДАНИЕ 5: Составь предложения */
/* ========================================================= */

// Функция проверки задания 5
function checkL34Task5() {
    const card = document.querySelectorAll('.white-card')[4]; // Пятая карточка
    const inputs = card.querySelectorAll('.l34-t5-input'); // Все поля ввода
    const resArea = document.getElementById('res-34-5'); // Блок результата

    let allCorrect = true;                            // Флаг: все ли верно
    let allFilled = true;                             // Флаг: все ли заполнено
    let correctCount = 0;                             // Счетчик правильных ответов

    inputs.forEach(input => {
        // Очищаем ввод: нижний регистр, убираем точки, ё->е
        const userAnswer = input.value.trim().toLowerCase().replace(/[.,!?;:]+$/, "").replace(/ё/g, "е");
        // Эталоны из data-answer
        const allowedAnswers = input.dataset.answer.toLowerCase().replace(/ё/g, "е").split('|');

        // Сбрасываем стили
        input.classList.remove('correct', 'wrong');

        if (userAnswer === "") {                      // Если пусто
            allFilled = false;                        // Снимаем флаг
            input.classList.add('wrong');             // Красная подсветка
        } else if (allowedAnswers.includes(userAnswer)) { // Если совпало
            input.classList.add('correct');           // Зеленая подсветка
            correctCount++;                           // Счетчик +1
        } else {
            input.classList.add('wrong');             // Красная подсветка
            allCorrect = false;                       // Снимаем флаг
        }
    });

    // Сообщение
    if (!allFilled) {                                 // Есть пустые
        resArea.innerHTML = "<b>Не все предложения составлены! Заполни все поля!</b>";
        resArea.style.color = "#e67e22";              // Оранжевый
    } else if (allCorrect) {                          // Всё верно
        resArea.innerHTML = "<b>Отлично! Все предложения составлены абсолютно правильно!</b>";
        resArea.style.color = "#27ae60";              // Зеленый
    } else {                                          // Есть ошибки
        resArea.innerHTML = `<b>Правильно составлено: ${correctCount} из ${inputs.length}. Проверь написание слов в красных рамках!</b>`;
        resArea.style.color = "#e67e22";              // Оранжевый
    }
}

/* ========================================================= */
/* ЗАДАНИЕ 6: Придумай предложения */
/* ========================================================= */

// Функция проверки задания 6
function checkL34Task6() {
    const card = document.querySelectorAll('.white-card')[5]; // Шестая карточка
    const inputs = card.querySelectorAll('.l34-t6-input'); // Все поля ввода
    const resArea = document.getElementById('res-34-6'); // Блок результата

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
/* ЗАДАНИЕ 7: Игра «Сыщик» */
/* ========================================================= */

// Функция проверки задания 7
function checkL34Task7() {
    const card = document.querySelectorAll('.white-card')[6]; // Седьмая карточка
    const inputs = card.querySelectorAll('.l34-t7-input'); // Все поля ввода
    const resArea = document.getElementById('res-34-7'); // Блок результата

    let allCorrect = true;                            // Флаг: все ли верно
    let allFilled = true;                             // Флаг: все ли заполнено
    let correctCount = 0;                             // Счетчик правильных ответов

    inputs.forEach(input => {
        const userAnswer = input.value.trim();        // Получаем введенное значение
        const correctAnswer = input.dataset.answer;   // Получаем эталон из HTML

        // Сбрасываем старые стили
        input.classList.remove('correct', 'wrong');

        if (userAnswer === "") {                      // Если пусто
            allFilled = false;                        // Снимаем флаг
            input.classList.add('wrong');             // Красная подсветка
        } else if (userAnswer === correctAnswer) {    // Если число совпало
            input.classList.add('correct');           // Зеленая подсветка
            correctCount++;                           // Счетчик +1
        } else {
            input.classList.add('wrong');             // Красная подсветка
            allCorrect = false;                       // Снимаем флаг
        }
    });

    // Формируем сообщение
    if (!allFilled) {                                 // Есть пустые поля
        resArea.innerHTML = "<b>Не все числа вписаны! Посчитай оставшиеся предметы!</b>";
        resArea.style.color = "#e67e22";              // Оранжевый цвет
    } else if (allCorrect) {                          // Всё верно
        resArea.innerHTML = "<b>Отлично! Ты настоящий сыщик — все предметы посчитаны правильно!</b>";
        resArea.style.color = "#27ae60";              // Зеленый цвет
    } else {                                          // Есть ошибки
        resArea.innerHTML = `<b>Правильно посчитано: ${correctCount} из ${inputs.length}. Проверь числа в красных рамках!</b>`;
        resArea.style.color = "#e67e22";              // Оранжевый цвет
    }
}

/* ========================================================= */
/* ЗАДАНИЕ 8: Подбери картинки */
/* ========================================================= */

let selectedPoolImgL34T8 = null; // Переменная для выбранной картинки снизу

// Функция выбора картинки внизу
function pickL34T8(imgElement) {
    if (imgElement.classList.contains('matched')) return; // Если уже использована — игнорируем

    // Снимаем выделение со всех
    document.querySelectorAll('.l34-t8-pool-item').forEach(el => el.classList.remove('selected'));
    
    // Выделяем текущую
    imgElement.classList.add('selected');
    selectedPoolImgL34T8 = imgElement; // Запоминаем
}

// Функция выбора чистоговорки (сброса картинки)
function dropL34T8(rowElement) {
    if (!selectedPoolImgL34T8) return; // Если картинка не выбрана — выходим

    const targetId = selectedPoolImgL34T8.dataset.target; // Кому принадлежит картинка
    const rowId = rowElement.dataset.id;                  // ID чистоговорки

    if (targetId === rowId) {                             // Если пара совпала
        const slot = rowElement.querySelector('.l34-t8-img-slot');
        
        // Переносим картинку в слот строки (клонируем, чтобы оставить оригинал скрытым)
        const imgClone = selectedPoolImgL34T8.querySelector('img').cloneNode(true);
        slot.innerHTML = '';                              // Очищаем слот
        slot.appendChild(imgClone);                       // Вставляем картинку
        slot.style.border = 'none';                       // Убираем пунктирную рамку

        // Делаем строку зеленой
        rowElement.style.borderColor = '#27ae60';
        rowElement.style.backgroundColor = '#d4edda';

        // Прячем исходную картинку снизу
        selectedPoolImgL34T8.classList.remove('selected');
        selectedPoolImgL34T8.classList.add('matched');
        selectedPoolImgL34T8 = null;                      // Сбрасываем выбор
    } else {
        // Если ошиблись
        rowElement.style.borderColor = '#e74c3c';
        setTimeout(() => { rowElement.style.borderColor = '#b3e5fc'; }, 500);
        
        selectedPoolImgL34T8.classList.remove('selected');
        selectedPoolImgL34T8 = null;
    }
}

// Функция проверки задания 8
function checkL34Task8() {
    const card = document.querySelectorAll('.white-card')[7]; // Восьмая карточка
    const rows = card.querySelectorAll('.l34-t8-row'); // Все строки
    const resArea = document.getElementById('res-34-8'); // Блок результата

    let matchedCount = 0;

    rows.forEach(row => {
        // Проверяем, есть ли картинка в слоте (значит, совпало)
        const slot = row.querySelector('.l34-t8-img-slot');
        if (slot.querySelector('img')) {
            matchedCount++;
        }
    });

    if (matchedCount === rows.length) {
        resArea.innerHTML = "<b>Отлично! Все картинки подобраны к чистоговоркам правильно!</b>";
        resArea.style.color = "#27ae60";              // Зеленый цвет
    } else {
        resArea.innerHTML = `<b>Подобрано пар: ${matchedCount} из ${rows.length}. Нажми на картинку, а затем на чистоговорку!</b>`;
        resArea.style.color = "#e67e22";              // Оранжевый цвет
    }
}

/* ========================================================= */
/* ЗАДАНИЕ 9: Отгадай загадки */
/* ========================================================= */

// Функция проверки задания 9
function checkL34Task9() {
    const card = document.querySelectorAll('.white-card')[8]; // Девятая карточка
    const inputs = card.querySelectorAll('.l34-t9-input'); // Все поля ввода
    const resArea = document.getElementById('res-34-9'); // Блок результата

    let allCorrect = true;                            // Флаг: все ли ответы верны
    let allFilled = true;                             // Флаг: все ли поля заполнены
    let correctCount = 0;                             // Счетчик правильных ответов

    inputs.forEach(input => {
        // Очищаем ввод: нижний регистр, убираем знаки препинания, ё->е
        const userAnswer = input.value.trim().toLowerCase().replace(/[.,!?;:]+$/, "").replace(/ё/g, "е");
        // Получаем массив допустимых ответов из data-answer
        const allowedAnswers = input.dataset.answer.toLowerCase().replace(/ё/g, "е").split('|');

        // Сбрасываем старые стили
        input.classList.remove('correct', 'wrong');

        if (userAnswer === "") {                      // Если поле пустое
            allFilled = false;                        // Снимаем флаг
            input.classList.add('wrong');             // Красная подсветка
        } else if (allowedAnswers.includes(userAnswer)) { // Если ответ правильный
            input.classList.add('correct');           // Зеленая подсветка
            correctCount++;                           // Счетчик +1
        } else {
            input.classList.add('wrong');             // Красная подсветка
            allCorrect = false;                       // Снимаем флаг
        }
    });

    // Формируем сообщение
    if (!allFilled) {                                 // Есть пустые поля
        resArea.innerHTML = "<b>Не все загадки отгаданы! Впиши отгадки в поля!</b>";
        resArea.style.color = "#e67e22";              // Оранжевый цвет
    } else if (allCorrect) {                          // Всё верно
        resArea.innerHTML = "<b>Отлично! Ты отгадал все загадки абсолютно правильно!</b>";
        resArea.style.color = "#27ae60";              // Зеленый цвет
    } else {                                          // Есть ошибки
        resArea.innerHTML = `<b>Правильно отгадано: ${correctCount} из ${inputs.length}. Проверь слова в красных рамках!</b>`;
        resArea.style.color = "#e67e22";              // Оранжевый цвет
    }
}
