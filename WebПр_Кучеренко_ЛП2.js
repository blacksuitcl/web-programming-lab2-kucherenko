'use strict';

/*
 * Лабораторная работа №2
 * Тема: анализ успеваемости; работа с Git, репозиторием и командная разработка.
 * Автор: Кучеренко
 * Запуск: node WebПр_Кучеренко_ЛП2.js
 *
 * В этом файле собраны четыре функции команды и итоговый отчёт report.js:
 *   calculateAverage  — средний балл;
 *   findTopStudent    — лучший студент;
 *   filterFailed      — должники;
 *   addLetterGrade    — буквенные оценки A / B / C.
 * Функции не изменяют исходный массив grades.
 */

const grades = [
  { name: 'Макар', score: 85 },
  { name: 'Денис', score: 92 },
  { name: 'Анна', score: 78 },
  { name: 'Даша', score: 88 },
  { name: 'Студент_X', score: 45 },
];

// Средний балл группы. Для пустого списка средний балл определим как 0.
function calculateAverage(data) {
  if (!Array.isArray(data)) {
    throw new TypeError('Ожидается массив студентов.');
  }
  if (data.length === 0) {
    return 0;
  }
  const total = data.reduce((sum, student) => sum + student.score, 0);
  return total / data.length;
}

// Имя студента с максимальным баллом. При равных баллах выбирается первый.
function findTopStudent(data) {
  if (!Array.isArray(data)) {
    throw new TypeError('Ожидается массив студентов.');
  }
  if (data.length === 0) {
    return null;
  }

  let best = data[0];
  for (let i = 1; i < data.length; i++) {
    if (data[i].score > best.score) {
      best = data[i];
    }
  }
  return best.name;
}

// Должники — студенты со строго меньшим баллом, чем passScore.
function filterFailed(data, passScore) {
  return data
    .filter((student) => student.score < passScore)
    .map((student) => student.name);
}

// Возвращаем новый массив с копиями объектов, чтобы не менять исходные данные.
function addLetterGrade(data) {
  return data.map((student) => {
    let letter;
    if (student.score >= 90) {
      letter = 'A';
    } else if (student.score >= 75) {
      letter = 'B';
    } else {
      letter = 'C';
    }
    return { ...student, letter };
  });
}

// Итоговый отчёт (часть файла report.js по заданию).
function printReport(data, passScore = 60) {
  console.log('ЛП2. Анализ успеваемости');
  console.log('1. Средний балл группы:', calculateAverage(data));
  console.log('2. Лучший студент:', findTopStudent(data));
  console.log('3. Должники (балл ниже ' + passScore + '):', filterFailed(data, passScore));
  console.log('4. Итоговые буквенные оценки:');
  console.table(addLetterGrade(data));
}

function runDemo() {
  printReport(grades, 60);
}

/*
 * Памятка по командному Git-процессу (ветки и PR выполняются в репозитории):
 *
 *   git clone <url-общего-репозитория>
 *   git switch develop
 *   git switch -c feature/kucherenko
 *   git add WebПр_Кучеренко_ЛП2.js
 *   git commit -m "Добавить анализ успеваемости"
 *   git push -u origin feature/kucherenko
 *
 * Далее участник открывает Pull Request из своей ветки в develop, тимлид
 * проверяет изменения и вливает их. В develop проверяется общий отчёт, после
 * чего тимлид создаёт Pull Request develop -> main. Чужие коммиты и проверки
 * от имени других участников без доступа к их учётным записям не выполняются.
 */

if (require.main === module) {
  runDemo();
}

module.exports = {
  grades,
  calculateAverage,
  findTopStudent,
  filterFailed,
  addLetterGrade,
  printReport,
  runDemo,
};
