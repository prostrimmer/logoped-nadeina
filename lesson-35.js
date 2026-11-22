/*** Логика урока 34 */
/* =========================================================
   ЗАДАНИЕ 1: ЧТЕНИЕ СЛОГОВ СО ЗВУКОМ [Щ]
   ========================================================= */

// Переключение статуса прочтения строки слогов
function toggleL35T1Row(rowElement) {
    // Включаем или выключаем класс прочитанной строки
    rowElement.classList.toggle('read');

    // Находим кружок-индикатор внутри строки
    const icon = rowElement.querySelector('.l35-t1-icon');

    // Обновляем значок статуса
    if (rowElement.classList.contains('read')) {
        icon.textContent = '🟢';                      // Зелёный кружок прочтения
    } else {
        icon.textContent = '⚪';                      // Белый кружок ожидания
    }
}

// Главная функция проверки выполнения задания 1
function checkL35Task1() {
    // Находим первую карточку задания на странице
    const card = document.querySelectorAll('.white-card')[0];
    // Получаем все строки со слогами
    const rows = card.querySelectorAll('.l35-t1-row');
    // Блок для вывода результата проверки
    const resArea = document.getElementById('res-35-1');

    // Считаем количество прочитанных строк
    let readCount = 0;
    rows.forEach(row => {
        if (row.classList.contains('read')) {
            readCount++;
        }
    });

    // Формируем итоговое сообщение
    if (readCount === rows.length) {
        resArea.innerHTML = "<b>Отлично! Все слоги со звуком [Щ] произнесены чисто и чётко!</b>";
        resArea.style.color = "#27ae60";              // Зелёный цвет победы
    } else {
        resArea.innerHTML = `<b>Прочитано цепочек: ${readCount} из ${rows.length}. Произнеси все слоги и нажимай на строчки!</b>`;
        resArea.style.color = "#e67e22";              // Оранжевый подсказывающий цвет
    }
}


/* =========================================================
   ЗАДАНИЕ 2: ЛОГИКА ВЫБОРА И ПРОВЕРКИ ПРЕДМЕТОВ СО ЗВУКОМ [Щ']
   ========================================================= */

// Переключение выделения карточки при клике
function toggleL35T2Card(cardElement) {
    // Снимаем старую индикацию проверки при изменении выбора
    cardElement.classList.remove('correct', 'wrong');
    // Переключаем статус выбора
    cardElement.classList.toggle('selected');
}

// Главная функция проверки задания 2
function checkL35Task2() {
    // Находим вторую карточку задания на странице
    const card = document.querySelectorAll('.white-card')[1];
    // Получаем все 12 карточек матрицы 3х4
    const items = card.querySelectorAll('.l35-t2-card');
    // Блок для вывода текста результата
    const resArea = document.getElementById('res-35-2');

    let selectedCount = 0;                                     // Сколько всего карточек выбрал ребёнок
    let correctSelected = 0;                                   // Сколько правильных предметов выбрано
    let wrongSelected = 0;                                     // Сколько лишних предметов выбрано
    let missedCorrect = 0;                                     // Сколько правильных предметов пропущено

    items.forEach(item => {
        const isCorrectItem = item.dataset.correct === 'true'; // Есть ли звук [щ'] в слове
        const isSelected = item.classList.contains('selected');// Выбрал ли карточку ребёнок

        // Сбрасываем старые классы проверки
        item.classList.remove('correct', 'wrong');

        if (isSelected) {
            selectedCount++;
            if (isCorrectItem) {
                item.classList.add('correct');                 // Выбран нужный предмет — зелёный цвет
                correctSelected++;
            } else {
                item.classList.add('wrong');                   // Выбран лишний предмет (окунь) — красный цвет
                wrongSelected++;
            }
        } else if (isCorrectItem) {
            missedCorrect++;                                   // Правильный предмет не был отмечен
        }
    });

    // Формируем вердикт проверки
    if (selectedCount === 0) {
        resArea.innerHTML = "<b>Ты ещё не выбрал ни одной картинки! Нажимай на предметы со звуком [Щ']!</b>";
        resArea.style.color = "#e67e22";
    } else if (wrongSelected === 0 && missedCorrect === 0) {
        resArea.innerHTML = "<b>Молодец! Все 11 предметов со звуком [Щ'] найдены правильно, а лишний предмет не выбран!</b>";
        resArea.style.color = "#27ae60";
    } else if (wrongSelected > 0) {
        resArea.innerHTML = "<b>Внимание! В красной рамке предмет, в названии которого нет звука [Щ']. Нажми на него, чтобы убрать выделение!</b>";
        resArea.style.color = "#e67e22";
    } else {
        resArea.innerHTML = `<b>Правильно найдено: ${correctSelected} из 11. Посмотри внимательно, какие предметы со звуком [Щ'] ты ещё не отметил!</b>`;
        resArea.style.color = "#e67e22";
    }
}

/* =========================================================
   ЗАДАНИЕ 3: ЛОГИКА СОЕДИНЕНИЯ ЧИСТОГОВОРОК С КАРТИНКАМИ (2x3)
   ========================================================= */

// Переменная для хранения номера выбранной в данный момент чистоговорки
let selectedL35T3PhraseNum = null;

// Выбор чистоговорки по клику
function selectL35T3Phrase(phraseElement) {
    const card = phraseElement.closest('.white-card');
    const allPhrases = card.querySelectorAll('.l35-t3-phrase-row');
    const resArea = document.getElementById('res-35-3');

    // Снимаем старую индикацию проверки
    card.querySelectorAll('.l35-t3-phrase-row, .l35-t3-img-card').forEach(el => {
        el.classList.remove('correct', 'wrong');
    });
    resArea.innerHTML = "";

    const clickedNum = phraseElement.dataset.phrase;

    // Если нажали на уже активную чистоговорку — снимаем выделение
    if (selectedL35T3PhraseNum === clickedNum) {
        phraseElement.classList.remove('active-phrase');
        selectedL35T3PhraseNum = null;
        return;
    }

    // Снимаем активность со всех строк и выделяем текущую
    allPhrases.forEach(row => row.classList.remove('active-phrase'));
    phraseElement.classList.add('active-phrase');
    selectedL35T3PhraseNum = clickedNum;
}

// Привязка выбранной чистоговорки к картинке
function assignL35T3Image(imgCard) {
    const card = imgCard.closest('.white-card');
    const resArea = document.getElementById('res-35-3');

    // Снимаем старую подсветку проверки
    card.querySelectorAll('.l35-t3-phrase-row, .l35-t3-img-card').forEach(el => {
        el.classList.remove('correct', 'wrong');
    });

    // Если чистоговорка не выбрана, но на картинке уже есть привязка — очищаем её по клику
    if (!selectedL35T3PhraseNum) {
        if (imgCard.dataset.userPhrase) {
            const oldNum = imgCard.dataset.userPhrase;
            delete imgCard.dataset.userPhrase;
            imgCard.classList.remove('linked');
            imgCard.querySelector('.l35-t3-badge-slot').innerHTML = "";

            const oldPhraseRow = card.querySelector(`.l35-t3-phrase-row[data-phrase="${oldNum}"]`);
            if (oldPhraseRow) {
                oldPhraseRow.querySelector('.l35-t3-phrase-status').textContent = "Выбрать";
            }
        } else {
            resArea.innerHTML = "<b>Сначала нажми на чистоговорку сверху, а потом на подходящую картинку!</b>";
            resArea.style.color = "#e67e22";
        }
        return;
    }

    resArea.innerHTML = "";

    // Если эта чистоговорка уже была привязана к другой картинке — освобождаем ту картинку
    card.querySelectorAll('.l35-t3-img-card').forEach(otherImg => {
        if (otherImg.dataset.userPhrase === selectedL35T3PhraseNum) {
            delete otherImg.dataset.userPhrase;
            otherImg.classList.remove('linked');
            otherImg.querySelector('.l35-t3-badge-slot').innerHTML = "";
        }
    });

    // Если на текущей картинке раньше висела другая чистоговорка — сбрасываем её статус
    if (imgCard.dataset.userPhrase) {
        const prevNum = imgCard.dataset.userPhrase;
        const prevRow = card.querySelector(`.l35-t3-phrase-row[data-phrase="${prevNum}"]`);
        if (prevRow) {
            prevRow.querySelector('.l35-t3-phrase-status').textContent = "Выбрать";
        }
    }

    // Закрепляем выбранную чистоговорку за картинкой
    imgCard.dataset.userPhrase = selectedL35T3PhraseNum;
    imgCard.classList.add('linked');
    imgCard.querySelector('.l35-t3-badge-slot').innerHTML = `<span class="l35-t3-assigned-badge">Чистоговорка №${selectedL35T3PhraseNum}</span>`;

    // Обновляем статус у строки чистоговорки и снимаем с неё активное выделение
    const activeRow = card.querySelector(`.l35-t3-phrase-row[data-phrase="${selectedL35T3PhraseNum}"]`);
    if (activeRow) {
        activeRow.classList.remove('active-phrase');
        activeRow.querySelector('.l35-t3-phrase-status').textContent = "Картинка выбрана ✓";
    }

    selectedL35T3PhraseNum = null;
}

// Главная функция проверки выполнения задания 3
function checkL35Task3() {
    // Находим третью карточку задания на странице
    const card = document.querySelectorAll('.white-card')[2];
    const phraseRows = card.querySelectorAll('.l35-t3-phrase-row');
    const imgCards = card.querySelectorAll('.l35-t3-img-card');
    const resArea = document.getElementById('res-35-3');

    let matchedCount = 0;                                      // Сколько чистоговорок привязано к картинкам
    let correctCount = 0;                                      // Сколько пар соединено верно

    // Сбрасываем старые стили проверки
    phraseRows.forEach(row => row.classList.remove('correct', 'wrong'));
    imgCards.forEach(img => img.classList.remove('correct', 'wrong'));

    // Проверяем каждую из 6 чистоговорок
    phraseRows.forEach(row => {
        const pNum = row.dataset.phrase;
        // Ищем картинку, к которой ребёнок привязал эту чистоговорку
        const linkedImg = Array.from(imgCards).find(img => img.dataset.userPhrase === pNum);

        if (!linkedImg) {
            row.classList.add('wrong');                        // Для этой чистоговорки картинка не выбрана
        } else {
            matchedCount++;
            if (linkedImg.dataset.match === pNum) {
                row.classList.add('correct');                  // Совпадение верное — зелёный цвет
                linkedImg.classList.add('correct');
                correctCount++;
            } else {
                row.classList.add('wrong');                    // Неправильная картинка — красный цвет
                linkedImg.classList.add('wrong');
            }
        }
    });

    // Формируем вердикт проверки
    if (matchedCount < phraseRows.length) {
        resArea.innerHTML = `<b>Соединено чистоговорок: ${matchedCount} из ${phraseRows.length}. Подбери картинку для каждой чистоговорки!</b>`;
        resArea.style.color = "#e67e22";
    } else if (correctCount === phraseRows.length) {
        resArea.innerHTML = "<b>Отлично! Все 6 чистоговорок произнесены и правильно соединены с картинками!</b>";
        resArea.style.color = "#27ae60";
    } else {
        resArea.innerHTML = `<b>Правильно подобрано пар: ${correctCount} из ${phraseRows.length}. Исправь выделенные красным пары!</b>`;
        resArea.style.color = "#e67e22";
    }
}

/* =========================================================
   ЗАДАНИЕ 4: ЛОГИКА ПОИСКА ЛИШНЕЙ КАРТИНКИ В КАЖДОМ РЯДУ (4x3)
   ========================================================= */

// Выбор одной лишней картинки внутри своего ряда
function selectL35T4Card(cardElement) {
    const row = cardElement.closest('.l35-t4-row');
    const rowCards = row.querySelectorAll('.l35-t4-card');
    const resArea = document.getElementById('res-35-4');

    // Снимаем старую подсветку проверки в этом ряду и очищаем сообщение
    rowCards.forEach(c => c.classList.remove('correct', 'wrong'));
    resArea.innerHTML = "";

    // Если нажали на уже выбранную карточку — снимаем выделение
    if (cardElement.classList.contains('selected')) {
        cardElement.classList.remove('selected');
        return;
    }

    // В одном ряду можно выбрать только одну лишнюю картинку
    rowCards.forEach(c => c.classList.remove('selected'));
    cardElement.classList.add('selected');
}

// Главная функция проверки выполнения задания 4
function checkL35Task4() {
    // Находим четвёртую карточку задания на странице
    const card = document.querySelectorAll('.white-card')[3];
    const rows = card.querySelectorAll('.l35-t4-row');
    const resArea = document.getElementById('res-35-4');

    let selectedRowsCount = 0;                                 // В скольких рядах сделан выбор
    let correctRowsCount = 0;                                  // В скольких рядах лишняя картинка найдена верно

    rows.forEach(row => {
        const selectedCard = row.querySelector('.l35-t4-card.selected');

        // Сбрасываем старые классы проверки
        row.querySelectorAll('.l35-t4-card').forEach(c => c.classList.remove('correct', 'wrong'));

        if (selectedCard) {
            selectedRowsCount++;
            if (selectedCard.dataset.odd === 'true') {
                selectedCard.classList.add('correct');         // Лишняя картинка найдена верно — зелёный цвет
                correctRowsCount++;
            } else {
                selectedCard.classList.add('wrong');           // В этом слове есть звук [щ] — красный цвет
            }
        }
    });

    // Формируем итоговый вердикт проверки
    if (selectedRowsCount < rows.length) {
        resArea.innerHTML = `<b>Выбрано лишних картинок: ${selectedRowsCount} из ${rows.length}. Найди и выбери лишнюю картинку в каждом ряду!</b>`;
        resArea.style.color = "#e67e22";
    } else if (correctRowsCount === rows.length) {
        resArea.innerHTML = "<b>Молодец! Все лишние картинки найдены верно — в них нет звука [Щ]!</b>";
        resArea.style.color = "#27ae60";
    } else {
        resArea.innerHTML = `<b>Правильно найдено рядов: ${correctRowsCount} из ${rows.length}. В красных рамках слова со звуком [Щ] — поищи другие лишние картинки!</b>`;
        resArea.style.color = "#e67e22";
    }
}

/* =========================================================
   ЗАДАНИЕ 5: ПРОВЕРКА ОТГАДОК К ЗАГАДКАМ СО ЗВУКОМ [Щ]
   ========================================================= */
function checkL35Task5() {
    // Находим пятую карточку задания на странице
    const card = document.querySelectorAll('.white-card')[4];
    // Получаем все 9 полей ввода отгадок
    const inputs = card.querySelectorAll('.l35-t5-input');
    // Блок для вывода текста результата проверки
    const resArea = document.getElementById('res-35-5');

    let allFilled = true;                                      // Все ли 9 загадок заполнены
    let allCorrect = true;                                     // Все ли отгадки верны
    let correctCount = 0;                                      // Счетчик правильных ответов

    inputs.forEach(input => {
        // Очищаем ввод ребёнка: нижний регистр, убираем пробелы, знаки препинания и заменяем ё на е
        const userAnswer = input.value.trim().toLowerCase().replace(/[.,!?;:«»"']+/g, "").replace(/ё/g, "е");
        // Получаем список допустимых отгадок для текущей загадки
        const allowedAnswers = input.dataset.answer.toLowerCase().replace(/ё/g, "е").split('|');

        // Сбрасываем старые классы проверки
        input.classList.remove('correct', 'wrong');

        if (userAnswer === "") {
            allFilled = false;                                 // Найдено пустое поле
            input.classList.add('wrong');                      // Подсвечиваем красным
        } else if (allowedAnswers.includes(userAnswer)) {
            input.classList.add('correct');                    // Отгадка верна — зелёный цвет
            correctCount++;
        } else {
            input.classList.add('wrong');                      // Ошибка в отгадке — красный цвет
            allCorrect = false;
        }
    });

    // Формируем итоговое сообщение
    if (!allFilled) {
        resArea.innerHTML = "<b>Не все загадки отгаданы! Заполни все окошки словами со звуком [Щ]!</b>";
        resArea.style.color = "#e67e22";                       // Оранжевый предупреждающий цвет
    } else if (allCorrect) {
        resArea.innerHTML = "<b>Браво! Все 9 загадок со звуком [Щ] отгаданы абсолютно правильно!</b>";
        resArea.style.color = "#27ae60";                       // Зелёный цвет победы
    } else {
        resArea.innerHTML = `<b>Правильно отгадано загадок: ${correctCount} из ${inputs.length}. Подумай над загадками в красных рамках!</b>`;
        resArea.style.color = "#e67e22";                       // Оранжевый подсказывающий цвет
    }
}

/* =========================================================
   ЗАДАНИЕ 6: ПРОВЕРКА ПОДСЧЁТА СПРЯТАННЫХ БУКВ «Щ» (МИНИМУМ 4)
   ========================================================= */
function checkL35Task6() {
    // Находим шестую карточку задания на странице
    const card = document.querySelectorAll('.white-card')[5];
    // Получаем поле ввода количества букв
    const input = card.querySelector('.l35-t6-input');
    // Блок для вывода результата проверки
    const resArea = document.getElementById('res-35-6');

    const userVal = input.value.trim();
    const minRequired = parseInt(input.dataset.min, 10) || 4;
    const maxTotal = parseInt(input.dataset.max, 10) || 6;

    // Сбрасываем старые классы проверки
    input.classList.remove('correct', 'wrong');

    if (userVal === "") {
        input.classList.add('wrong');
        resArea.innerHTML = "<b>Ты ещё не ввёл число! Посчитай найденные буквы «Щ» и запиши ответ!</b>";
        resArea.style.color = "#e67e22";
        return;
    }

    const numVal = parseInt(userVal, 10);

    if (isNaN(numVal) || numVal < minRequired) {
        input.classList.add('wrong');
        resArea.innerHTML = `<b>Пока найдено маловато. Поищи ещё буквы «Щ»!</b>`;
        resArea.style.color = "#e67e22";
    } else if (numVal > maxTotal) {
        input.classList.add('wrong');
        resArea.innerHTML = `<b>Столько букв «Щ» на рисунке нет! Пересчитай внимательнее!</b>`;
        resArea.style.color = "#e67e22";
    } else {
        input.classList.add('correct');
        if (numVal === maxTotal) {
            resArea.innerHTML = `<b>Супер! Ты нашёл все спрятанные буквы «Щ» — максимальный результат!</b>`;
        } else {
            resArea.innerHTML = `<b>Молодец! Найдено букв «Щ»: ${numVal}!</b>`;
        }
        resArea.style.color = "#27ae60";
    }
}

/* =========================================================
   ЗАДАНИЕ 7: ЛОГИКА УПРАЖНЕНИЯ «ЖЕСТЫ» (8 КАРТОЧЕК)
   ========================================================= */

// Переключение статуса выполнения жеста и слова при клике
function toggleL35T6Gesture(cardElement) {
    // Включаем или выключаем класс выполненной карточки
    cardElement.classList.toggle('done');

    // Находим плашку статуса внутри карточки
    const statusBadge = cardElement.querySelector('.l35-t6-status');

    // Обновляем текст и значок статуса
    if (cardElement.classList.contains('done')) {
        statusBadge.textContent = '🟢 Готово';
    } else {
        statusBadge.textContent = '⚪ Выполнить';
    }
}

// Главная функция проверки выполнения задания 6
function checkL35Task6() {
    // Находим блок результата и родительскую карточку задания
    const resArea = document.getElementById('res-35-6');
    const card = resArea.closest('.white-card');
    // Получаем все 8 карточек с жестами
    const gestureCards = card.querySelectorAll('.l35-t6-gesture-card');

    // Считаем количество выполненных карточек
    let doneCount = 0;
    gestureCards.forEach(item => {
        if (item.classList.contains('done')) {
            doneCount++;
        }
    });

    // Формируем итоговое сообщение
    if (doneCount === gestureCards.length) {
        resArea.innerHTML = "<b>Молодец! Все 8 жестов показаны и все слова со звуком [Щ] произнесены правильно!</b>";
        resArea.style.color = "#27ae60";              // Зелёный цвет победы
    } else {
        resArea.innerHTML = `<b>Выполнено: ${doneCount} из ${gestureCards.length}. Покажи все жесты, произнеси слова и нажми на оставшиеся карточки!</b>`;
        resArea.style.color = "#e67e22";              // Оранжевый подсказывающий цвет
    }
}

/* =========================================================
   ЗАДАНИЕ 8: ПРОВЕРКА УПРАЖНЕНИЯ «НАСТРОЕНИЕ»
   ========================================================= */
function checkL35Task8() {
    // Находим блок результата и родительскую карточку задания
    const resArea = document.getElementById('res-35-8');
    const card = resArea.closest('.white-card');
    // Получаем все 5 полей ввода
    const inputs = card.querySelectorAll('.l35-t8-input');

    let allFilled = true;                                      // Все ли поля заполнены
    let allCorrect = true;                                     // Все ли слова образованы верно
    let correctCount = 0;                                      // Счётчик правильных ответов

    inputs.forEach(input => {
        // Очищаем ввод ребёнка: нижний регистр, убираем пробелы и точки, заменяем ё на е
        const userAnswer = input.value.trim().toLowerCase().replace(/[.,!?;:]+$/, "").replace(/ё/g, "е");
        // Получаем эталонный ответ
        const allowedAnswers = input.dataset.answer.toLowerCase().replace(/ё/g, "е").split('|');

        // Сбрасываем старые классы проверки
        input.classList.remove('correct', 'wrong');

        if (userAnswer === "") {
            allFilled = false;                                 // Найдено пустое поле
            input.classList.add('wrong');                      // Подсвечиваем красным
        } else if (allowedAnswers.includes(userAnswer)) {
            input.classList.add('correct');                    // Ответ совпал — зелёная подсветка
            correctCount++;
        } else {
            input.classList.add('wrong');                      // Ошибка в слове — красная подсветка
            allCorrect = false;
        }
    });

    // Формируем вердикт проверки
    if (!allFilled) {
        resArea.innerHTML = "<b>Не на все вопросы даны ответы! Заполни все окошки словами со звуком [Щ]!</b>";
        resArea.style.color = "#e67e22";                       // Оранжевый предупреждающий цвет
    } else if (allCorrect) {
        resArea.innerHTML = "<b>Молодец! Все слова-признаки со звуком [Щ] образованы абсолютно правильно!</b>";
        resArea.style.color = "#27ae60";                       // Зелёный цвет успеха
    } else {
        resArea.innerHTML = `<b>Правильно образовано слов: ${correctCount} из ${inputs.length}. Проверь окончания и звук [Щ] в красных рамках!</b>`;
        resArea.style.color = "#e67e22";                       // Оранжевый подсказывающий цвет
    }
}

/* =========================================================
   ЗАДАНИЕ 9: ФИЛВОРД 10x10 СО ЗВУКОМ [Щ] (ЗЕЛЁНЫЙ -> СИНИЙ)
   ========================================================= */

// Матрица букв 10x10 (8 слов распределены по всей таблице без пересечений и дублей)
const l35T9GridData = [
    ['Р', 'К', 'А', 'Щ', 'Е', 'Й', 'У', 'М', 'Д', 'П'],
    ['Д', 'Н', 'Б', 'Л', 'У', 'Г', 'Р', 'Т', 'Л', 'Е'],
    ['О', 'В', 'О', 'Щ', 'И', 'Т', 'Г', 'Л', 'Н', 'Щ'],
    ['М', 'Р', 'Л', 'Н', 'У', 'Б', 'О', 'М', 'У', 'Е'],
    ['Б', 'У', 'Р', 'Д', 'М', 'Л', 'Н', 'У', 'Д', 'Р'],
    ['Я', 'Щ', 'И', 'Т', 'Л', 'Д', 'Щ', 'Р', 'М', 'А'],
    ['Щ', 'М', 'Р', 'Б', 'Н', 'Б', 'И', 'Н', 'Л', 'У'],
    ['И', 'Р', 'У', 'Н', 'Д', 'М', 'К', 'У', 'Б', 'Р'],
    ['К', 'М', 'Щ', 'А', 'В', 'Е', 'Л', 'Ь', 'Р', 'Д'],
    ['Р', 'Щ', 'Е', 'Р', 'Б', 'А', 'Т', 'Ы', 'Й', 'У']
];

// Координаты [строка, столбец] для каждого из 8 спрятанных слов (строго по прямой)
const l35T9WordsConfig = [
    {
        word: 'кащей',
        coords: [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5]],
        solved: false
    },
    {
        word: 'пещера',
        coords: [[0, 9], [1, 9], [2, 9], [3, 9], [4, 9], [5, 9]],
        solved: false
    },
    {
        word: 'овощи',
        coords: [[2, 0], [2, 1], [2, 2], [2, 3], [2, 4]],
        solved: false
    },
    {
        word: 'гонщик',
        coords: [[2, 6], [3, 6], [4, 6], [5, 6], [6, 6], [7, 6]],
        solved: false
    },
    {
        word: 'щит',
        coords: [[5, 1], [5, 2], [5, 3]],
        solved: false
    },
    {
        word: 'ящик',
        coords: [[5, 0], [6, 0], [7, 0], [8, 0]],
        solved: false
    },
    {
        word: 'щавель',
        coords: [[8, 2], [8, 3], [8, 4], [8, 5], [8, 6], [8, 7]],
        solved: false
    },
    {
        word: 'щербатый',
        coords: [[9, 1], [9, 2], [9, 3], [9, 4], [9, 5], [9, 6], [9, 7], [9, 8]],
        solved: false
    }
];

// Отрисовка матрицы букв 10x10 при загрузке страницы
function initL35Task9() {
    const gridContainer = document.getElementById('l35-t9-grid');
    if (!gridContainer) return;

    gridContainer.innerHTML = '';

    for (let r = 0; r < l35T9GridData.length; r++) {
        for (let c = 0; c < l35T9GridData[r].length; c++) {
            const cell = document.createElement('div');
            cell.className = 'l35-t9-cell';
            cell.textContent = l35T9GridData[r][c];
            cell.dataset.row = r;
            cell.dataset.col = c;
            cell.onclick = function () {
                handleL35T9CellClick(this);
            };
            gridContainer.appendChild(cell);
        }
    }
}

// Обработка нажатия на букву в матрице
function handleL35T9CellClick(cell) {
    // Если клетка уже относится к собранному синему слову — фиксируем её
    if (cell.classList.contains('found')) {
        return;
    }

    // Переключаем зелёный цвет выделения при клике
    cell.classList.toggle('selected');

    // Проверяем, не собралось ли одно из 8 слов
    checkL35T9CompletedWords();
}

// Проверка, собрано ли целиком какое-либо из загаданных слов
function checkL35T9CompletedWords() {
    const gridContainer = document.getElementById('l35-t9-grid');
    const resArea = document.getElementById('res-35-9');

    l35T9WordsConfig.forEach(item => {
        if (item.solved) return;

        // Получаем DOM-клетки данного слова
        const wordCells = item.coords.map(([r, c]) =>
            gridContainer.querySelector(`.l35-t9-cell[data-row="${r}"][data-col="${c}"]`)
        );

        // Проверяем, что все клетки слова сейчас выделены зелёным
        const isComplete = wordCells.every(c => c && c.classList.contains('selected'));

        if (isComplete) {
            item.solved = true;

            // Перекрашиваем все буквы собранного слова из зелёного в синий цвет
            wordCells.forEach(c => {
                c.classList.remove('selected');
                c.classList.add('found');
            });

            // Отмечаем плашку слова в списке сверху
            const badge = document.querySelector(`.l35-t9-word-badge[data-word="${item.word}"]`);
            if (badge) {
                badge.classList.add('word-done');
            }

            // Показываем подсказку-похвалу
            const solvedTotal = l35T9WordsConfig.filter(w => w.solved).length;
            if (solvedTotal === l35T9WordsConfig.length) {
                resArea.innerHTML = "<b>Ура! Ты нашёл и собрал все 8 слов со звуком [Щ]!</b>";
                resArea.style.color = "#27ae60";
            } else {
                resArea.innerHTML = `<b>Отлично! Найдено слово «${item.word.toUpperCase()}» (${solvedTotal} из ${l35T9WordsConfig.length})!</b>`;
                resArea.style.color = "#1976d2";
            }
        }
    });
}

// Финальная проверка по нажатию кнопки «Проверить»
function checkL35Task9() {
    const resArea = document.getElementById('res-35-9');
    const solvedTotal = l35T9WordsConfig.filter(w => w.solved).length;
    const totalWords = l35T9WordsConfig.length;

    if (solvedTotal === totalWords) {
        resArea.innerHTML = "<b>Браво! Все 8 слов со звуком [Щ] найдены и окрашены в синий цвет!</b>";
        resArea.style.color = "#27ae60";
    } else {
        resArea.innerHTML = `<b>Найдено слов: ${solvedTotal} из ${totalWords}. Продолжай искать оставшиеся слова в таблице!</b>`;
        resArea.style.color = "#e67e22";
    }
}

// Запускаем построение сетки после загрузки страницы
document.addEventListener('DOMContentLoaded', initL35Task9);