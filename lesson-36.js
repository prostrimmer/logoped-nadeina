/*** Логика урока 36 */

/* =========================================================
   ЗАДАНИЕ 1: ДИФФЕРЕНЦИАЦИЯ ЗВУКОВ [Щ] – [СЬ] В СЛОГАХ
   ========================================================= */

function toggleL36T1Item(itemElement) {
    itemElement.classList.toggle('read');
}

function checkL36Task1() {
    const resArea = document.getElementById('res-36-1');
    const card = resArea.closest('.white-card');
    const items = card.querySelectorAll('.l36-t1-item');

    let readCount = 0;
    items.forEach(item => {
        if (item.classList.contains('read')) {
            readCount++;
        }
    });

    if (readCount === items.length) {
        resArea.innerHTML = "<b>Отлично! Все слоги со звуками [Щ] и [СЬ] произнесены чисто и чётко!</b>";
        resArea.style.color = "#27ae60";
    } else {
        resArea.innerHTML = `<b>Прочитано карточек: ${readCount} из ${items.length}. Прочитай оставшиеся слоги и нажимай на карточки!</b>`;
        resArea.style.color = "#e67e22";
    }
}

/* =========================================================
   ЗАДАНИЕ 2: ЛОГИКА РАСПРЕДЕЛЕНИЯ СЛОВ В ТРИ СТОЛБИКА (С / Щ)
   ========================================================= */

let selectedL36T2Chip = null;

function selectL36T2Word(chipElement) {
    if (window.event) {
        window.event.stopPropagation();
    }

    const resArea = document.getElementById('res-36-2');
    const wordBank = document.getElementById('l36-t2-word-bank');

    document.querySelectorAll('.l36-t2-word-chip').forEach(c => c.classList.remove('correct', 'wrong'));
    resArea.innerHTML = "";

    if (chipElement.parentElement.classList.contains('l36-t2-col-body')) {
        chipElement.classList.remove('selected-chip');
        wordBank.appendChild(chipElement);
        if (selectedL36T2Chip === chipElement) {
            selectedL36T2Chip = null;
        }
        return;
    }

    if (selectedL36T2Chip === chipElement) {
        chipElement.classList.remove('selected-chip');
        selectedL36T2Chip = null;
        return;
    }

    document.querySelectorAll('.l36-t2-word-chip').forEach(c => c.classList.remove('selected-chip'));
    chipElement.classList.add('selected-chip');
    selectedL36T2Chip = chipElement;
}

function placeL36T2Word(columnElement) {
    const resArea = document.getElementById('res-36-2');

    if (!selectedL36T2Chip) {
        resArea.innerHTML = "<b>Сначала нажми на слово сверху, а потом на нужный столбик!</b>";
        resArea.style.color = "#e67e22";
        return;
    }

    const colBody = columnElement.querySelector('.l36-t2-col-body');
    selectedL36T2Chip.classList.remove('selected-chip', 'correct', 'wrong');
    colBody.appendChild(selectedL36T2Chip);
    selectedL36T2Chip = null;
    resArea.innerHTML = "";
}

function checkL36Task2() {
    const resArea = document.getElementById('res-36-2');
    const card = resArea.closest('.white-card');
    const wordBank = document.getElementById('l36-t2-word-bank');
    const remainingWords = wordBank.querySelectorAll('.l36-t2-word-chip').length;
    const columns = card.querySelectorAll('.l36-t2-column');

    let totalPlaced = 0;
    let correctPlaced = 0;

    card.querySelectorAll('.l36-t2-word-chip').forEach(c => c.classList.remove('selected-chip', 'correct', 'wrong'));
    selectedL36T2Chip = null;

    columns.forEach(col => {
        const expectedCol = col.dataset.targetCol;
        const chipsInCol = col.querySelectorAll('.l36-t2-word-chip');

        chipsInCol.forEach(chip => {
            totalPlaced++;
            if (chip.dataset.col === expectedCol) {
                chip.classList.add('correct');
                correctPlaced++;
            } else {
                chip.classList.add('wrong');
            }
        });
    });

    const totalWords = 23;

    if (remainingWords > 0) {
        resArea.innerHTML = `<b>Не все слова разложены! Осталось распределить слов: ${remainingWords} из ${totalWords}.</b>`;
        resArea.style.color = "#e67e22";
    } else if (correctPlaced === totalWords) {
        resArea.innerHTML = "<b>Молодец! Все 23 слова правильно распределены по трём столбикам!</b>";
        resArea.style.color = "#27ae60";
    } else {
        resArea.innerHTML = `<b>Правильно разложено слов: ${correctPlaced} из ${totalWords}. Нажми на слова в красных рамках, чтобы вернуть их и переложить верно!</b>`;
        resArea.style.color = "#e67e22";
    }
}

/* =========================================================
   ЗАДАНИЕ 3: ПРОВЕРКА ПРОПУЩЕННЫХ БУКВ «С» И «Щ» В СЛОВАХ
   ========================================================= */

function initL36Task3() {
    const inputs = Array.from(document.querySelectorAll('.l36-t3-char'));

    inputs.forEach((input, idx) => {
        input.addEventListener('input', function () {
            this.classList.remove('correct', 'wrong');
            this.closest('.l36-t3-word-card').classList.remove('word-correct');

            if (this.value.trim().length === 1 && idx + 1 < inputs.length) {
                inputs[idx + 1].focus();
            }
        });

        input.addEventListener('keydown', function (e) {
            if (e.key === 'Backspace' && this.value === '' && idx > 0) {
                inputs[idx - 1].focus();
            }
        });
    });
}

function checkL36Task3() {
    const resArea = document.getElementById('res-36-3');
    const card = resArea.closest('.white-card');
    const wordCards = card.querySelectorAll('.l36-t3-word-card');

    let allFilled = true;
    let correctWordsCount = 0;

    wordCards.forEach(wCard => {
        const charInputs = wCard.querySelectorAll('.l36-t3-char');
        let wordIsRight = true;

        charInputs.forEach(inp => {
            const val = inp.value.trim().toLowerCase();
            const expected = inp.dataset.answer.toLowerCase();

            inp.classList.remove('correct', 'wrong');

            if (val === '') {
                allFilled = false;
                wordIsRight = false;
                inp.classList.add('wrong');
            } else if (val === expected) {
                inp.classList.add('correct');
            } else {
                wordIsRight = false;
                inp.classList.add('wrong');
            }
        });

        if (wordIsRight) {
            wCard.classList.add('word-correct');
            correctWordsCount++;
        } else {
            wCard.classList.remove('word-correct');
        }
    });

    const totalWords = wordCards.length;

    if (!allFilled) {
        resArea.innerHTML = "<b>Не все окошки заполнены! Впиши пропущенные буквы «с» или «щ» в каждом слове!</b>";
        resArea.style.color = "#e67e22";
    } else if (correctWordsCount === totalWords) {
        resArea.innerHTML = "<b>Молодец! Все 12 слов написаны правильно, буквы «с» и «щ» на своих местах!</b>";
        resArea.style.color = "#27ae60";
    } else {
        resArea.innerHTML = `<b>Правильно собрано слов: ${correctWordsCount} из ${totalWords}. Исправь буквы в красных окошках!</b>`;
        resArea.style.color = "#e67e22";
    }
}

document.addEventListener('DOMContentLoaded', initL36Task3);

/* =========================================================
   ЗАДАНИЕ 4: ПРОВЕРКА ИСПРАВЛЕНИЯ ОШИБОК В СЛОВАХ (С / Щ)
   ========================================================= */

function checkL36Task4() {
    const resArea = document.getElementById('res-36-4');
    const card = resArea.closest('.white-card');
    const wordCards = card.querySelectorAll('.l36-t4-card');

    let allFilled = true;
    let correctCount = 0;

    wordCards.forEach(item => {
        const input = item.querySelector('.l36-t4-input');
        const hint = item.querySelector('.l36-t4-hint');

        const userVal = input.value.trim().toLowerCase().replace(/[.,!?;:]+$/, "").replace(/ё/g, "е");
        const expectedVal = input.dataset.answer.toLowerCase().replace(/ё/g, "е");
        const fixedHtml = input.dataset.fixed;

        input.classList.remove('correct', 'wrong');
        item.classList.remove('card-correct');
        hint.innerHTML = "";

        if (userVal === "") {
            allFilled = false;
            input.classList.add('wrong');
        } else if (userVal === expectedVal) {
            input.classList.add('correct');
            item.classList.add('card-correct');
            correctCount++;

            if (fixedHtml !== "") {
                hint.innerHTML = `Исправлено: ${fixedHtml}`;
            } else {
                hint.innerHTML = "Без ошибок ✓";
            }
        } else {
            input.classList.add('wrong');
        }
    });

    const totalWords = wordCards.length;

    if (!allFilled) {
        resArea.innerHTML = "<b>Не все окошки заполнены! Напиши каждое слово правильно в окошке под ним!</b>";
        resArea.style.color = "#e67e22";
    } else if (correctCount === totalWords) {
        resArea.innerHTML = "<b>Браво! Все 15 слов написаны правильно, а ошибки в буквах «с» и «щ» исправлены!</b>";
        resArea.style.color = "#27ae60";
    } else {
        resArea.innerHTML = `<b>Правильно написано слов: ${correctCount} из ${totalWords}. Проверь слова в красных окошках!</b>`;
        resArea.style.color = "#e67e22";
    }
}

/* =========================================================
   ЗАДАНИЕ 5: ПРОВЕРКА СЛОВОСОЧЕТАНИЙ ПО СХЕМАМ (С / Щ)
   ========================================================= */

function checkL36Task5() {
    const resArea = document.getElementById('res-36-5');
    const card = resArea.closest('.white-card');
    const schemeCards = card.querySelectorAll('.l36-t5-card');

    let allFilled = true;
    let totalInputs = 0;
    let correctInputs = 0;

    schemeCards.forEach(item => {
        const inputs = item.querySelectorAll('.l36-t5-input');
        const usedPhrases = new Set();
        let cardAllCorrect = true;

        inputs.forEach(inp => {
            totalInputs++;
            const userVal = inp.value
                .trim()
                .toLowerCase()
                .replace(/\s+/g, " ")
                .replace(/[.,!?;:—\-]+/g, "")
                .replace(/ё/g, "е");

            const allowedList = inp.dataset.answers
                .toLowerCase()
                .replace(/ё/g, "е")
                .split('|');

            inp.classList.remove('correct', 'wrong');

            if (userVal === "") {
                allFilled = false;
                cardAllCorrect = false;
                inp.classList.add('wrong');
            } else if (allowedList.includes(userVal)) {
                const canonicalKey = userVal.split(" ").sort().join("_");

                if (usedPhrases.has(canonicalKey)) {
                    cardAllCorrect = false;
                    inp.classList.add('wrong');
                } else {
                    usedPhrases.add(canonicalKey);
                    inp.classList.add('correct');
                    correctInputs++;
                }
            } else {
                cardAllCorrect = false;
                inp.classList.add('wrong');
            }
        });

        if (cardAllCorrect) {
            item.classList.add('card-correct');
        } else {
            item.classList.remove('card-correct');
        }
    });

    if (!allFilled) {
        resArea.innerHTML = "<b>Не все окошки заполнены! Составь и напиши по два словосочетания для каждой схемы!</b>";
        resArea.style.color = "#e67e22";
    } else if (correctInputs === totalInputs) {
        resArea.innerHTML = "<b>Молодец! Все 12 словосочетаний со звуками [С] и [Щ] составлены и записаны правильно!</b>";
        resArea.style.color = "#27ae60";
    } else {
        resArea.innerHTML = `<b>Правильно составлено словосочетаний: ${correctInputs} из ${totalInputs}. Проверь и исправь окошки в красных рамках!</b>`;
        resArea.style.color = "#e67e22";
    }
}

/* =========================================================
   ЗАДАНИЕ 6: ПРОВЕРКА ПРЕДЛОЖЕНИЙ И ПОЯВЛЕНИЕ КАРТИНОК
   ========================================================= */

function checkL36Task6() {
    const resArea = document.getElementById('res-36-6');
    const card = resArea.closest('.white-card');
    const sentenceCards = card.querySelectorAll('.l36-t6-card');

    let allFilled = true;
    let correctCount = 0;

    sentenceCards.forEach(item => {
        const input = item.querySelector('.l36-t6-input');
        const imgBox = item.querySelector('.l36-t6-img-box');

        const userVal = input.value
            .trim()
            .toLowerCase()
            .replace(/[.,!?;:—\-«»"']+/g, "")
            .replace(/\s+/g, " ")
            .replace(/ё/g, "е");

        const allowedVariants = input.dataset.answers
            .toLowerCase()
            .replace(/ё/g, "е")
            .split('|');

        input.classList.remove('correct', 'wrong');
        item.classList.remove('card-correct');

        if (userVal === "") {
            allFilled = false;
            input.classList.add('wrong');
            imgBox.classList.remove('revealed');
        } else if (allowedVariants.includes(userVal)) {
            input.classList.add('correct');
            item.classList.add('card-correct');
            imgBox.classList.add('revealed');
            correctCount++;
        } else {
            input.classList.add('wrong');
            imgBox.classList.remove('revealed');
        }
    });

    const totalSentences = sentenceCards.length;

    if (!allFilled) {
        resArea.innerHTML = "<b>Не все предложения составлены! Заполни все окошки, чтобы открыть картинки!</b>";
        resArea.style.color = "#e67e22";
    } else if (correctCount === totalSentences) {
        resArea.innerHTML = "<b>Молодец! Все 5 предложений составлены правильно, и все картинки открыты!</b>";
        resArea.style.color = "#27ae60";
    } else {
        resArea.innerHTML = `<b>Правильно составлено предложений: ${correctCount} из ${totalSentences}. Исправь предложения в красных рамках, чтобы открыть оставшиеся картинки!</b>`;
        resArea.style.color = "#e67e22";
    }
}

/* =========================================================
   ЗАДАНИЕ 7: КРОССВОРД СО ЗВУКОМ [Щ] (АВТОПЕРЕХОД И ПРОВЕРКА)
   ========================================================= */

function initL36Task7() {
    const rows = document.querySelectorAll('.l36-t7-cw-row');

    rows.forEach(row => {
        const inputs = Array.from(row.querySelectorAll('input.l36-t7-cw-cell'));

        inputs.forEach((inp, idx) => {
            inp.addEventListener('input', function () {
                this.classList.remove('correct', 'wrong');

                if (this.value.trim().length === 1 && idx + 1 < inputs.length) {
                    inputs[idx + 1].focus();
                }
            });

            inp.addEventListener('keydown', function (e) {
                if (e.key === 'Backspace' && this.value === '' && idx > 0) {
                    inputs[idx - 1].focus();
                }
            });
        });
    });
}

function checkL36Task7() {
    const resArea = document.getElementById('res-36-7');
    const card = resArea.closest('.white-card');
    const rows = card.querySelectorAll('.l36-t7-cw-row');
    const clueCards = card.querySelectorAll('.l36-t7-clue-card');

    let allFilled = true;
    let solvedWordsCount = 0;

    rows.forEach((row, rowIdx) => {
        const inputs = row.querySelectorAll('input.l36-t7-cw-cell');
        let wordIsCorrect = true;

        inputs.forEach(inp => {
            const userChar = inp.value.trim().toLowerCase().replace(/ё/g, 'е');
            const expectedChar = inp.dataset.letter.toLowerCase().replace(/ё/g, 'е');

            inp.classList.remove('correct', 'wrong');

            if (userChar === '') {
                allFilled = false;
                wordIsCorrect = false;
                inp.classList.add('wrong');
            } else if (userChar === expectedChar) {
                inp.classList.add('correct');
            } else {
                wordIsCorrect = false;
                inp.classList.add('wrong');
            }
        });

        if (clueCards[rowIdx]) {
            if (wordIsCorrect) {
                clueCards[rowIdx].classList.add('clue-solved');
            } else {
                clueCards[rowIdx].classList.remove('clue-solved');
            }
        }

        if (wordIsCorrect) {
            solvedWordsCount++;
        }
    });

    const totalWords = rows.length;

    if (!allFilled) {
        resArea.innerHTML = "<b>Не все клеточки кроссворда заполнены! Впиши недостающие буквы!</b>";
        resArea.style.color = "#e67e22";
    } else if (solvedWordsCount === totalWords) {
        resArea.innerHTML = "<b>Браво! Весь кроссворд со звуком [Щ] разгадан абсолютно правильно!</b>";
        resArea.style.color = "#27ae60";
    } else {
        resArea.innerHTML = `<b>Правильно разгадано слов: ${solvedWordsCount} из ${totalWords}. Исправь буквы в красных клеточках!</b>`;
        resArea.style.color = "#e67e22";
    }
}

document.addEventListener('DOMContentLoaded', initL36Task7);

/* =========================================================
   ЗАДАНИЕ 8: ЛОГИКА ВЫПОЛНЕНИЯ УПРАЖНЕНИЯ «ПРЕДМЕТЫ И ЖЕСТЫ»
   ========================================================= */

function toggleL36T8Panel(panelElement) {
    panelElement.classList.toggle('done');

    const statusBadge = panelElement.querySelector('.l36-t8-status');

    if (panelElement.classList.contains('done')) {
        statusBadge.textContent = '🟢 Готово! Все предметы названы и жесты показаны';
    } else {
        statusBadge.textContent = '⚪ Нажми, когда назовёшь все 6 предметов и покажешь жесты';
    }
}

function checkL36Task8() {
    const resArea = document.getElementById('res-36-8');
    const card = resArea.closest('.white-card');
    const panels = card.querySelectorAll('.l36-t8-panel-card');

    let doneCount = 0;
    panels.forEach(panel => {
        if (panel.classList.contains('done')) {
            doneCount++;
        }
    });

    if (doneCount === panels.length) {
        resArea.innerHTML = "<b>Молодец! Все 12 слов со звуками [С] и [Щ] названы, а жесты показаны правильно!</b>";
        resArea.style.color = "#27ae60";
    } else {
        resArea.innerHTML = `<b>Выполнено карточек: ${doneCount} из ${panels.length}. Назови все предметы, покажи жесты и нажми на оставшуюся картинку!</b>`;
        resArea.style.color = "#e67e22";
    }
}

/* =========================================================
   ЗАДАНИЕ 9: ПРОВЕРКА ОТВЕТОВ НА ВОПРОСЫ К РАССКАЗУ «ЯЩЕРИЦА»
   ========================================================= */

function checkL36Task9() {
    const resArea = document.getElementById('res-36-9');
    const card = resArea.closest('.white-card');
    const qCards = card.querySelectorAll('.l36-t9-q-card');

    let allFilled = true;
    let correctCount = 0;

    qCards.forEach(item => {
        const input = item.querySelector('.l36-t9-input');

        const userVal = input.value
            .trim()
            .toLowerCase()
            .replace(/[.,!?;:—\-«»"']+/g, "")
            .replace(/\s+/g, " ")
            .replace(/ё/g, "е");

        const keywords = input.dataset.keywords
            .toLowerCase()
            .replace(/ё/g, "е")
            .split('|');

        input.classList.remove('correct', 'wrong');
        item.classList.remove('card-correct');

        if (userVal === "") {
            allFilled = false;
            input.classList.add('wrong');
        } else {
            const isMatch = keywords.some(kw => userVal.includes(kw));
            if (isMatch) {
                input.classList.add('correct');
                item.classList.add('card-correct');
                correctCount++;
            } else {
                input.classList.add('wrong');
            }
        }
    });

    const totalQuestions = qCards.length;

    if (!allFilled) {
        resArea.innerHTML = "<b>Не на все вопросы даны ответы! Заполни все окошки по тексту рассказа!</b>";
        resArea.style.color = "#e67e22";
    } else if (correctCount === totalQuestions) {
        resArea.innerHTML = "<b>Молодец! Все 6 ответов по рассказу «Ящерица» даны абсолютно правильно!</b>";
        resArea.style.color = "#27ae60";
    } else {
        resArea.innerHTML = `<b>Правильных ответов: ${correctCount} из ${totalQuestions}. Перечитай рассказ и уточни ответы в красных окошках!</b>`;
        resArea.style.color = "#e67e22";
    }
}
