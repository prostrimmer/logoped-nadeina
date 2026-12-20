/*** Логика урока 38 */

/* =========================================================
   ЗАДАНИЕ 1: ПРОИЗНОСИТЬ (ЧИТАТЬ) ПАРЫ СЛОВ [Щ] – [Ш]
   ========================================================= */

function toggleL38T1Item(itemElement) {                                   // Переключаем состояние «прочитано» для карточки
    itemElement.classList.toggle('read');                                   // Добавляем или снимаем класс .read
}                                                                           // Конец toggleL38T1Item

function checkL38Task1() {                                                  // Проверяем выполнение Задания 1
    const resArea = document.getElementById('res-38-1');                    // Находим блок вывода результата
    const card = resArea.closest('.white-card');                            // Находим родительскую карточку задания
    const items = card.querySelectorAll('.l38-t1-item');                    // Получаем все карточки пар слов

    let readCount = 0;                                                      // Счётчик прочитанных пар
    items.forEach(item => {                                                 // Перебираем каждую карточку
        if (item.classList.contains('read')) {                              // Если карточка отмечена как прочитанная
            readCount++;                                                    // Увеличиваем счётчик
        }                                                                   // Конец проверки .read
    });                                                                     // Конец цикла forEach

    if (readCount === items.length) {                                       // Если прочитаны все пары
        resArea.innerHTML = "<b>Отлично! Все пары слов со звуками [Щ] и [Ш] прочитаны чисто и чётко!</b>"; // Сообщение об успехе
        resArea.style.color = "#27ae60";                                    // Зелёный цвет текста результата
    } else {                                                                // Если остались непрочитанные пары
        resArea.innerHTML = `<b>Прочитано пар: ${readCount} из ${items.length}. Прочитай оставшиеся слова и нажимай на карточки!</b>`; // Прогресс
        resArea.style.color = "#e67e22";                                    // Оранжевый цвет текста результата
    }                                                                       // Конец условия проверки
}                                                                           // Конец checkL38Task1

/* =========================================================
   ЗАДАНИЕ 2: ЧИСТОГОВОРКИ [Ш] – [Щ]
   ========================================================= */

function toggleL38T2Line(lineElement) {                                   // Переключаем состояние «прочитано» для чистоговорки
    lineElement.classList.toggle('read');                                   // Добавляем или убираем класс .read
}                                                                           // Конец toggleL38T2Line

function checkL38Task2() {                                                  // Проверяем выполнение Задания 2
    const resArea = document.getElementById('res-38-2');                    // Находим блок вывода результата
    const card = resArea.closest('.white-card');                            // Находим родительскую карточку задания
    const lines = card.querySelectorAll('.l38-t2-line');                    // Получаем все строчки чистоговорок

    let readCount = 0;                                                      // Счётчик прочитанных чистоговорок
    lines.forEach(line => {                                                 // Перебираем каждую строчку
        if (line.classList.contains('read')) {                              // Если строчка отмечена как прочитанная
            readCount++;                                                    // Увеличиваем счётчик
        }                                                                   // Конец проверки .read
    });                                                                     // Конец цикла forEach

    if (readCount === lines.length) {                                       // Если прочитаны все чистоговорки
        resArea.innerHTML = "<b>Молодец! Все чистоговорки со звуками [Ш] и [Щ] прочитаны чётко!</b>"; // Сообщение об успехе
        resArea.style.color = "#27ae60";                                    // Зелёный цвет результата
    } else {                                                                // Если остались непрочитанные строки
        resArea.innerHTML = `<b>Прочитано строчек: ${readCount} из ${lines.length}. Прочитай оставшиеся чистоговорки и нажми на них!</b>`; // Прогресс
        resArea.style.color = "#e67e22";                                    // Оранжевый цвет результата
    }                                                                       // Конец условия проверки
}                                                                           // Конец checkL38Task2

/* =========================================================
   ЗАДАНИЕ 3: ПРОВЕРКА ВСТАВКИ БУКВ Ш ИЛИ Щ
   ========================================================= */

function checkL38Task3() {                                                  // Проверяем выполнение Задания 3
    const resArea = document.getElementById('res-38-3');                    // Находим блок вывода результата
    const card = resArea.closest('.white-card');                            // Находим родительскую карточку задания
    const rows = card.querySelectorAll('.l38-t3-row');                      // Получаем все строки с пропусками

    let totalInputs = 0;                                                    // Общее количество окошек
    let correctInputs = 0;                                                  // Количество верно заполненных окошек
    let allFilled = true;                                                   // Флаг заполненности всех полей

    rows.forEach(row => {                                                   // Перебираем каждую строку задания
        const inputs = row.querySelectorAll('.l38-t3-input');               // Получаем поля ввода внутри строки
        let rowAllCorrect = true;                                           // Флаг правильности всей строки

        inputs.forEach(input => {                                           // Перебираем каждое окошко буквы
            totalInputs++;                                                  // Увеличиваем общий счётчик
            const expected = input.dataset.answer.trim().toLowerCase();     // Эталонная буква из data-answer
            const actual = input.value                                      // Берём введённое значение
                .trim()                                                     // Убираем пробелы по краям
                .toLowerCase()                                              // Приводим к нижнему регистру
                .replace(/ё/g, 'е');                                        // Нормализуем ё -> е

            input.classList.remove('correct', 'wrong');                      // Сбрасываем старые классы статуса

            if (actual === '') {                                            // Если окошко пустое
                allFilled = false;                                          // Отмечаем, что заполнены не все поля
                rowAllCorrect = false;                                      // Строка не засчитана как полностью верная
                input.classList.add('wrong');                               // Подсвечиваем пустое поле красным
            } else if (actual === expected) {                               // Если буква совпала с эталоном
                correctInputs++;                                            // Увеличиваем счётчик верных ответов
                input.classList.add('correct');                             // Подсвечиваем поле зелёным
            } else {                                                        // Если введена неверная буква
                rowAllCorrect = false;                                      // Строка не засчитана как полностью верная
                input.classList.add('wrong');                               // Подсвечиваем поле красным
            }                                                               // Конец ветвления проверки буквы
        });                                                                 // Конец цикла по полям строки

        row.classList.toggle('row-correct', rowAllCorrect);                 // Подсвечиваем строку, если всё верно
    });                                                                     // Конец цикла по строкам

    if (!allFilled) {                                                       // Если остались пустые окошки
        resArea.innerHTML = '<b>Заполни все пропуски буквами ш или щ!</b>'; // Подсказка пользователю
        resArea.style.color = '#e67e22';                                    // Оранжевый цвет сообщения
    } else if (correctInputs === totalInputs) {                             // Если все буквы верные
        resArea.innerHTML = '<b>Отлично! Все буквы ш и щ вставлены правильно!</b>'; // Сообщение об успехе
        resArea.style.color = '#27ae60';                                    // Зелёный цвет сообщения
    } else {                                                                // Если есть ошибки
        resArea.innerHTML = `<b>Правильных букв: ${correctInputs} из ${totalInputs}. Исправь красные окошки!</b>`; // Сводка ошибок
        resArea.style.color = '#e67e22';                                    // Оранжевый цвет сообщения
    }                                                                       // Конец итогового ветвления
}                                                                           // Конец checkL38Task3

/* =========================================================
   ЗАДАНИЕ 4: ПРОВЕРКА СЛОГОВЫХ ПРИМЕРОВ
   ========================================================= */

function checkL38Task4() {                                                  // Проверяем выполнение Задания 4
    const resArea = document.getElementById('res-38-4');                    // Находим блок вывода результата
    const card = resArea.closest('.white-card');                            // Находим родительскую карточку задания
    const rows = card.querySelectorAll('.l38-t4-row');                      // Получаем все строки слоговых примеров

    let totalRows = rows.length;                                            // Общее число примеров
    let correctRows = 0;                                                    // Счётчик верно решённых примеров
    let allFilled = true;                                                   // Флаг заполненности всех полей

    rows.forEach(row => {                                                   // Перебираем каждый пример
        const input = row.querySelector('.l38-t4-input');                   // Получаем поле ввода ответа
        const expected = input.dataset.answer                               // Берём эталонный ответ из data-answer
            .trim()                                                         // Убираем крайние пробелы
            .toLowerCase()                                                  // Приводим к нижнему регистру
            .replace(/ё/g, 'е');                                            // Нормализуем ё -> е

        const actual = input.value                                          // Берём введённый пользователем ответ
            .trim()                                                         // Убираем крайние пробелы
            .toLowerCase()                                                  // Приводим к нижнему регистру
            .replace(/[.,!?;:—\-«»"']+/g, '')                               // Удаляем случайную пунктуацию
            .replace(/\s+/g, ' ')                                           // Сжимаем лишние пробелы
            .replace(/ё/g, 'е');                                            // Нормализуем ё -> е

        input.classList.remove('correct', 'wrong');                          // Сбрасываем старые классы статуса
        row.classList.remove('row-correct');                                // Сбрасываем подсветку строки

        if (actual === '') {                                                // Если поле ответа пустое
            allFilled = false;                                              // Отмечаем, что заполнены не все поля
            input.classList.add('wrong');                                   // Подсвечиваем пустое поле красным
        } else if (actual === expected) {                                   // Если слово совпало с эталоном
            correctRows++;                                                  // Увеличиваем счётчик верных ответов
            input.classList.add('correct');                                 // Подсвечиваем поле зелёным
            row.classList.add('row-correct');                               // Подсвечиваем строку зелёным
        } else {                                                            // Если ответ неверный
            input.classList.add('wrong');                                   // Подсвечиваем поле красным
        }                                                                   // Конец проверки ответа
    });                                                                     // Конец цикла по примерам

    if (!allFilled) {                                                       // Если не все примеры заполнены
        resArea.innerHTML = '<b>Заполни все окошки с ответами!</b>';       // Сообщение-подсказка
        resArea.style.color = '#e67e22';                                    // Оранжевый цвет результата
    } else if (correctRows === totalRows) {                                 // Если все примеры решены верно
        resArea.innerHTML = '<b>Отлично! Все слоговые примеры решены правильно!</b>'; // Сообщение об успехе
        resArea.style.color = '#27ae60';                                    // Зелёный цвет результата
    } else {                                                                // Если есть ошибки
        resArea.innerHTML = `<b>Правильных ответов: ${correctRows} из ${totalRows}. Проверь красные окошки!</b>`; // Сводка
        resArea.style.color = '#e67e22';                                    // Оранжевый цвет результата
    }                                                                       // Конец итогового ветвления
}                                                                           // Конец checkL38Task4

/* =========================================================
   ЗАДАНИЕ 5: ИНТЕРАКТИВНОЕ СОЕДИНЕНИЕ СЛОВОСОЧЕТАНИЙ
   ========================================================= */

const l38T5State = {                                                        // Хранилище состояния обеих групп
    1: { selectedLeft: null, pairs: [] },                                   // Состояние группы 1
    2: { selectedLeft: null, pairs: [] }                                    // Состояние группы 2
};                                                                          // Конец l38T5State

const l38T5ExpectedPairs = {                                                // Эталонные пары словосочетаний
    1: {                                                                    // Эталоны группы 1
        'вещевой': 'мешок',                                                 // вещевой мешок
        'старший': 'товарищ',                                               // старший товарищ
        'летающий': 'шарик',                                                // летающий шарик
        'чешуйчатая': 'щука',                                               // чешуйчатая щука
        'страшный': 'хищник',                                               // страшный хищник
        'школьная': 'площадка',                                             // школьная площадка
        'чирикающий': 'воробышек',                                          // чирикающий воробышек
        'смешные': 'щенки',                                                 // смешные щенки
        'блестящее': 'окошко'                                               // блестящее окошко
    },                                                                      // Конец группы 1
    2: {                                                                    // Эталоны группы 2
        'волшебный': 'ящик',                                                // волшебный ящик
        'шустрые': 'ящерицы',                                               // шустрые ящерицы
        'кричащий': 'малыш',                                                // кричащий малыш
        'очищенная': 'картошка',                                            // очищенная картошка
        'тушёные': 'овощи',                                                 // тушёные овощи
        'сушёный': 'щавель',                                                // сушёный щавель
        'шикарный': 'плащ',                                                 // шикарный плащ
        'шершавые': 'щепки',                                                // шершавые щепки
        'широкая': 'дощечка'                                                // широкая дощечка
    }                                                                       // Конец группы 2
};                                                                          // Конец l38T5ExpectedPairs

function selectL38T5Word(wordEl) {                                          // Обработка клика по слову в левом или правом столбце
    const groupEl = wordEl.closest('.l38-t5-group');                        // Находим группу задания
    const groupId = Number(groupEl.dataset.group);                          // Получаем номер группы (1 или 2)
    const state = l38T5State[groupId];                                      // Берём состояние группы
    const word = wordEl.dataset.word;                                       // Берём текст слова
    const isLeft = wordEl.classList.contains('l38-t5-left');                // Определяем, левый это столбец или правый

    clearL38T5Feedback(groupId);                                            // Сбрасываем старую подсветку проверки

    if (isLeft) {                                                           // Если кликнули по левому столбцу
        if (state.selectedLeft === word) {                                  // Повторный клик по тому же слову снимает выбор
            state.selectedLeft = null;                                      // Очищаем выбранное слово
        } else {                                                            // Иначе выделяем новое слово зелёным
            state.selectedLeft = word;                                      // Запоминаем выбранное слово
        }                                                                   // Конец ветвления выбора
        renderL38T5Group(groupId);                                          // Обновляем отображение группы
        return;                                                             // Завершаем обработчик
    }                                                                       // Конец обработки левого столбца

    if (!state.selectedLeft) {                                              // Если слово слева ещё не выбрано
        return;                                                             // Ничего не соединяем
    }                                                                       // Конец проверки выбранного левого слова

    state.pairs = state.pairs.filter(                                       // Удаляем старые пары с этими словами, чтобы не дублировать
        p => p.left !== state.selectedLeft && p.right !== word              // Оставляем только непересекающиеся пары
    );                                                                      // Конец фильтрации

    state.pairs.push({ left: state.selectedLeft, right: word });            // Добавляем новое словосочетание
    state.selectedLeft = null;                                              // Снимаем выделение с левого слова
    renderL38T5Group(groupId);                                              // Перерисовываем слова и список пар
}                                                                           // Конец selectL38T5Word

function removeL38T5Pair(groupId, index) {                                  // Удаление составленной пары по клику
    const state = l38T5State[groupId];                                      // Берём состояние группы
    state.pairs.splice(index, 1);                                           // Удаляем пару по индексу
    clearL38T5Feedback(groupId);                                            // Сбрасываем цвета проверки
    renderL38T5Group(groupId);                                              // Обновляем интерфейс группы
}                                                                           // Конец removeL38T5Pair

function resetL38T5Group(groupId) {                                         // Полный сброс соединений в группе
    l38T5State[groupId] = { selectedLeft: null, pairs: [] };                // Очищаем выбор и пары
    clearL38T5Feedback(groupId);                                            // Сбрасываем подсветку
    renderL38T5Group(groupId);                                              // Обновляем интерфейс группы
}                                                                           // Конец resetL38T5Group

function clearL38T5Feedback(groupId) {                                      // Сброс классов .correct и .wrong у плашек группы
    const listEl = document.getElementById(`l38-t5-pairs-${groupId}`);      // Находим контейнер пар группы
    if (!listEl) return;                                                    // Защита, если элемент не найден
    listEl.querySelectorAll('.l38-t5-pair-chip').forEach(chip => {          // Перебираем плашки словосочетаний
        chip.classList.remove('correct', 'wrong');                          // Снимаем зелёную и красную подсветку
    });                                                                     // Конец цикла
}                                                                           // Конец clearL38T5Feedback

function renderL38T5Group(groupId) {                                        // Перерисовка столбцов и списка пар группы
    const groupEl = document.querySelector(`.l38-t5-group[data-group="${groupId}"]`); // Находим блок группы
    const state = l38T5State[groupId];                                      // Берём состояние группы
    const usedLeft = new Set(state.pairs.map(p => p.left));                 // Множество уже соединённых слов слева
    const usedRight = new Set(state.pairs.map(p => p.right));               // Множество уже соединённых слов справа

    groupEl.querySelectorAll('.l38-t5-left').forEach(el => {                // Обновляем классы левого столбца
        const w = el.dataset.word;                                          // Текст слова
        el.classList.toggle('selected', state.selectedLeft === w);          // Зелёное выделение активного слова
        el.classList.toggle('paired', usedLeft.has(w));                     // Отметка уже соединённого слова
    });                                                                     // Конец цикла по левому столбцу

    groupEl.querySelectorAll('.l38-t5-right').forEach(el => {               // Обновляем классы правого столбца
        const w = el.dataset.word;                                          // Текст слова
        el.classList.toggle('paired', usedRight.has(w));                    // Отметка уже соединённого слова
    });                                                                     // Конец цикла по правому столбцу

    const listEl = document.getElementById(`l38-t5-pairs-${groupId}`);      // Находим контейнер плашек пар
    listEl.innerHTML = '';                                                  // Очищаем список перед отрисовкой

    state.pairs.forEach((pair, idx) => {                                    // Создаём плашку для каждого словосочетания
        const chip = document.createElement('div');                         // Создаём элемент плашки
        chip.className = 'l38-t5-pair-chip';                                // Назначаем базовый класс
        chip.dataset.left = pair.left;                                      // Сохраняем левое слово
        chip.dataset.right = pair.right;                                    // Сохраняем правое слово
        chip.textContent = `${pair.left} ${pair.right}`;                    // Выводим словосочетание
        chip.title = 'Нажми, чтобы удалить пару';                           // Подсказка при наведении
        chip.onclick = () => removeL38T5Pair(groupId, idx);                  // Назначаем удаление по клику
        listEl.appendChild(chip);                                           // Добавляем плашку в список
    });                                                                     // Конец цикла по парам
}                                                                           // Конец renderL38T5Group

function checkL38Task5() {                                                  // Проверка всех составленных словосочетаний
    const resArea = document.getElementById('res-38-5');                    // Находим блок вывода результата
    let totalExpected = 0;                                                  // Всего словосочетаний в двух группах
    let totalPairs = 0;                                                     // Всего составлено пар
    let correctCount = 0;                                                   // Количество верных пар

    [1, 2].forEach(groupId => {                                             // Проверяем группы 1 и 2
        const expectedMap = l38T5ExpectedPairs[groupId];                    // Эталонный словарь группы
        const expectedKeys = Object.keys(expectedMap);                      // Ключи эталона
        totalExpected += expectedKeys.length;                               // Добавляем к общему числу

        const listEl = document.getElementById(`l38-t5-pairs-${groupId}`);  // Контейнер плашек группы
        const chips = listEl.querySelectorAll('.l38-t5-pair-chip');          // Все составленные плашки группы
        totalPairs += chips.length;                                         // Учитываем в общем счётчике

        chips.forEach(chip => {                                             // Проверяем каждую пару
            const left = chip.dataset.left;                                 // Слово слева
            const right = chip.dataset.right;                               // Слово справа
            const isCorrect = expectedMap[left] === right;                  // Сверяем с эталоном

            chip.classList.remove('correct', 'wrong');                      // Сбрасываем старые классы
            if (isCorrect) {                                                // Если пара верная
                chip.classList.add('correct');                              // Подсвечиваем зелёным
                correctCount++;                                             // Увеличиваем счётчик верных
            } else {                                                        // Если пара неверная
                chip.classList.add('wrong');                                // Подсвечиваем красным
            }                                                               // Конец ветвления
        });                                                                 // Конец цикла по плашкам
    });                                                                     // Конец цикла по группам

    if (totalPairs === 0) {                                                 // Если ничего не соединено
        resArea.innerHTML = '<b>Сначала соедини слова из левого и правого столбцов!</b>'; // Подсказка
        resArea.style.color = '#e67e22';                                    // Оранжевый цвет
    } else if (correctCount === totalExpected && totalPairs === totalExpected) { // Если все 18 пар верны
        resArea.innerHTML = '<b>Отлично! Все 18 словосочетаний составлены правильно!</b>'; // Успех
        resArea.style.color = '#27ae60';                                    // Зелёный цвет
    } else {                                                                // Частичный результат или ошибки
        resArea.innerHTML = `<b>Верных словосочетаний: ${correctCount} из ${totalExpected} (составлено: ${totalPairs}). Зелёные — верно, красные — проверь!</b>`; // Сводка
        resArea.style.color = '#e67e22';                                    // Оранжевый цвет
    }                                                                       // Конец итогового ветвления
}                                                                           // Конец checkL38Task5

/* =========================================================
   ЗАДАНИЕ: ПРОВЕРКА ПОДСЧЁТА БУКВ Ш И Щ
   ========================================================= */

function checkL38Task6() {                                                  // Проверяем ответы по поиску букв Ш и Щ
    const resArea = document.getElementById('res-38-6');                    // Находим блок вывода результата
    const card = resArea.closest('.white-card');                            // Находим родительскую карточку
    const inputs = card.querySelectorAll('.l38-t6-input');                  // Получаем оба числовых поля

    let allFilled = true;                                                   // Флаг заполненности всех полей
    let correctCount = 0;                                                   // Счётчик верных ответов

    inputs.forEach(input => {                                               // Перебираем поля ввода
        const rawVal = input.value.trim();                                  // Убираем пробелы вокруг числа
        const expected = Number(input.dataset.answer);                      // Эталонное число из data-answer

        input.classList.remove('correct', 'wrong');                          // Сбрасываем старые классы статуса

        if (rawVal === '') {                                                // Если поле не заполнено
            allFilled = false;                                              // Отмечаем незаполненность
            input.classList.add('wrong');                                   // Подсвечиваем красным
            return;                                                         // Переходим к следующему полю
        }                                                                   // Конец проверки пустого поля

        const actual = Number(rawVal);                                      // Преобразуем ввод в число
        if (actual === expected) {                                          // Если число совпало с эталоном
            correctCount++;                                                 // Увеличиваем счётчик верных
            input.classList.add('correct');                                 // Подсвечиваем зелёным
        } else {                                                            // Если число неверное
            input.classList.add('wrong');                                   // Подсвечиваем красным
        }                                                                   // Конец сравнения чисел
    });                                                                     // Конец цикла по полям

    if (!allFilled) {                                                       // Если хотя бы одно поле пустое
        resArea.innerHTML = '<b>Впиши количество букв Щ и Ш в оба окошка!</b>'; // Подсказка
        resArea.style.color = '#e67e22';                                    // Оранжевый цвет
    } else if (correctCount === inputs.length) {                            // Если оба числа верны
        resArea.innerHTML = '<b>Отлично! Все буквы Щ и Ш посчитаны правильно!</b>'; // Сообщение об успехе
        resArea.style.color = '#27ae60';                                    // Зелёный цвет
    } else {                                                                // Если есть ошибка
        resArea.innerHTML = `<b>Правильных ответов: ${correctCount} из ${inputs.length}. Поищи буквы ещё раз!</b>`; // Сводка
        resArea.style.color = '#e67e22';                                    // Оранжевый цвет
    }                                                                       // Конец итогового ветвления
}                                                                           // Конец checkL38Task6

/* =========================================================
   ЗАДАНИЕ 7: ПРОВЕРКА КРОССВОРДА [Ш] – [Щ]
   ========================================================= */

function checkL38Task7() {                                                  // Проверяем заполнение кроссворда
    const resArea = document.getElementById('res-38-7');                    // Находим блок вывода результата
    const card = resArea.closest('.white-card');                            // Находим карточку задания 7
    const inputs = card.querySelectorAll('.l38-t7-input');                  // Получаем все рабочие клетки кроссворда

    let totalCells = inputs.length;                                         // Общее число буквенных клеток
    let correctCells = 0;                                                   // Счётчик верно введённых букв
    let allFilled = true;                                                   // Флаг заполненности всех клеток

    inputs.forEach(input => {                                               // Перебираем каждую клетку
        const expected = input.dataset.answer                               // Эталонная буква из data-answer
            .trim()                                                         // Убираем пробелы
            .toLowerCase()                                                  // Приводим к нижнему регистру
            .replace(/ё/g, 'е');                                            // Нормализуем ё -> е

        const actual = input.value                                          // Введённая ребёнком буква
            .trim()                                                         // Убираем пробелы
            .toLowerCase()                                                  // Приводим к нижнему регистру
            .replace(/ё/g, 'е');                                            // Нормализуем ё -> е

        input.classList.remove('correct', 'wrong');                          // Сбрасываем старые классы статуса

        if (actual === '') {                                                // Если клетка пустая
            allFilled = false;                                              // Отмечаем незаполненность
            input.classList.add('wrong');                                   // Подсвечиваем красным
        } else if (actual === expected) {                                   // Если буква верная
            correctCells++;                                                 // Увеличиваем счётчик верных
            input.classList.add('correct');                                 // Подсвечиваем зелёным
        } else {                                                            // Если буква неверная
            input.classList.add('wrong');                                   // Подсвечиваем красным
        }                                                                   // Конец ветвления проверки клетки
    });                                                                     // Конец цикла по клеткам

    if (!allFilled) {                                                       // Если остались пустые клетки
        resArea.innerHTML = '<b>Заполни все клетки кроссворда!</b>';        // Сообщение-подсказка
        resArea.style.color = '#e67e22';                                    // Оранжевый цвет
    } else if (correctCells === totalCells) {                               // Если кроссворд решён полностью верно
        resArea.innerHTML = '<b>Молодец! Весь кроссворд разгадан правильно!</b>'; // Сообщение об успехе
        resArea.style.color = '#27ae60';                                    // Зелёный цвет
    } else {                                                                // Если есть ошибки
        resArea.innerHTML = `<b>Верных букв: ${correctCells} из ${totalCells}. Проверь клетки с красной подсветкой!</b>`; // Сводка
        resArea.style.color = '#e67e22';                                    // Оранжевый цвет
    }                                                                       // Конец итогового ветвления
}                                                                           // Конец checkL38Task7

/* =========================================================
   ЗАДАНИЕ 8: ПРОВЕРКА ОТВЕТОВ (МИНИМУМ 2 СЛОВА)
   ========================================================= */

function countL38Words(text) {                                              // Считаем количество слов в строке ответа
    const matches = text.trim().match(/[А-Яа-яЁёA-Za-z0-9-]+/g);            // Выделяем слова (включая дефисные)
    return matches ? matches.length : 0;                                    // Возвращаем число слов или 0
}                                                                           // Конец countL38Words

function checkL38Task8() {                                                  // Проверяем ответы на все 6 вопросов
    const resArea = document.getElementById('res-38-8');                    // Находим блок вывода результата
    const card = resArea.closest('.white-card');                            // Находим карточку задания 8
    const inputs = card.querySelectorAll('.l38-t8-input');                  // Получаем все поля ответов

    let validCount = 0;                                                     // Счётчик ответов с >= 2 словами

    inputs.forEach(input => {                                               // Перебираем каждое поле ответа
        const wordsCount = countL38Words(input.value);                      // Подсчитываем слова в ответе
        input.classList.remove('correct', 'wrong');                          // Сбрасываем старые классы статуса

        if (wordsCount >= 2) {                                              // Если введено минимум 2 слова
            validCount++;                                                   // Увеличиваем счётчик засчитанных ответов
            input.classList.add('correct');                                 // Подсвечиваем поле зелёным
        } else {                                                            // Если слов меньше 2 или поле пустое
            input.classList.add('wrong');                                   // Подсвечиваем поле красным
        }                                                                   // Конец проверки количества слов
    });                                                                     // Конец цикла по полям

    if (validCount === inputs.length) {                                     // Если все 6 ответов соответствуют условию
        resArea.innerHTML = '<b>Отлично! На все вопросы даны развёрнутые ответы (от 2 слов и более).</b>'; // Успех
        resArea.style.color = '#27ae60';                                    // Зелёный цвет результата
    } else {                                                                // Если где-то меньше 2 слов
        resArea.innerHTML = `<b>Засчитано ответов: ${validCount} из ${inputs.length}. В каждом окошке должно быть минимум 2 слова!</b>`; // Сводка
        resArea.style.color = '#e67e22';                                    // Оранжевый цвет результата
    }                                                                       // Конец итогового ветвления
}                                                                           // Конец checkL38Task8

/* =========================================================
   ЗАДАНИЕ 9: ПРОВЕРКА ОТВЕТОВ (МИНИМУМ 2 СЛОВА)
   ========================================================= */

function countL38T9Words(text) {                                            // Считаем количество слов в строке ответа
    const matches = text.trim().match(/[А-Яа-яЁёA-Za-z0-9-]+/g);            // Выделяем слова (включая дефисные)
    return matches ? matches.length : 0;                                    // Возвращаем число слов или 0
}                                                                           // Конец countL38T9Words

function checkL38Task9() {                                                  // Проверяем ответы на все 7 вопросов
    const resArea = document.getElementById('res-38-9');                    // Находим блок вывода результата
    const card = resArea.closest('.white-card');                            // Находим карточку задания 9
    const inputs = card.querySelectorAll('.l38-t9-input');                  // Получаем все поля ответов

    let validCount = 0;                                                     // Счётчик ответов с >= 2 словами

    inputs.forEach(input => {                                               // Перебираем каждое поле ответа
        const wordsCount = countL38T9Words(input.value);                    // Подсчитываем слова в ответе
        input.classList.remove('correct', 'wrong');                          // Сбрасываем старые классы статуса

        if (wordsCount >= 2) {                                              // Если введено минимум 2 слова
            validCount++;                                                   // Увеличиваем счётчик засчитанных ответов
            input.classList.add('correct');                                 // Подсвечиваем поле зелёным
        } else {                                                            // Если слов меньше 2 или поле пустое
            input.classList.add('wrong');                                   // Подсвечиваем поле красным
        }                                                                   // Конец проверки количества слов
    });                                                                     // Конец цикла по полям

    if (validCount === inputs.length) {                                     // Если все 7 ответов соответствуют условию
        resArea.innerHTML = '<b>Отлично! На все вопросы даны развёрнутые ответы (от 2 слов и более).</b>'; // Успех
        resArea.style.color = '#27ae60';                                    // Зелёный цвет результата
    } else {                                                                // Если где-то меньше 2 слов
        resArea.innerHTML = `<b>Засчитано ответов: ${validCount} из ${inputs.length}. В каждом окошке должно быть минимум 2 слова!</b>`; // Сводка
        resArea.style.color = '#e67e22';                                    // Оранжевый цвет результата
    }                                                                       // Конец итогового ветвления
}                                                                           // Конец checkL38Task9

