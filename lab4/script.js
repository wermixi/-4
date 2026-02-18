// ============================================
// Лабораторная работа №4
// Переменные, типы данных, функции в JavaScript
// ============================================

console.log("=================================");
console.log("Лабораторная работа №4");
console.log("=================================\n");

// -------------------- Задание 2 --------------------
// Создать переменную с именем пользователя и вывести её в консоль.
console.log("--- Задание 2: Переменная с именем ---");
let userName = "Алексей"; // Можно изменить на любое имя
console.log("Имя пользователя:", userName);
console.log("Тип данных:", typeof userName, "\n");

// -------------------- Задание 3 --------------------
// Создать две числовые переменные и вывести их сумму.
console.log("--- Задание 3: Сумма чисел ---");
let firstNumber = 15;
let secondNumber = 27;
let sumResult = firstNumber + secondNumber;
console.log(`Число 1: ${firstNumber}`);
console.log(`Число 2: ${secondNumber}`);
console.log(`Сумма: ${firstNumber} + ${secondNumber} = ${sumResult}`);
console.log("Тип результата:", typeof sumResult, "\n");

// -------------------- Задание 4 --------------------
// Создать функцию приветствия, которая принимает имя и выводит сообщение в консоль.
console.log("--- Задание 4: Функция приветствия ---");
function sayHello(name) {
    console.log(`Привет, ${name}!`);
    console.log("(Тип параметра name:", typeof name, ")");
}

// Вызов функции несколько раз для демонстрации
sayHello("Мария");
sayHello("Дмитрий");
sayHello("Елена");
console.log(""); // Пустая строка для разделения

// -------------------- Задание 5 --------------------
// Создать функцию, которая принимает число и возвращает его квадрат.
console.log("--- Задание 5: Функция возведения в квадрат ---");
function square(number) {
    return number * number;
}

// Демонстрация работы функции с разными числами
let testNumber = 8;
let squaredResult = square(testNumber);
console.log(`Квадрат числа ${testNumber} равен ${squaredResult}`);

// Дополнительные примеры
console.log(`Квадрат числа 5 равен ${square(5)}`);
console.log(`Квадрат числа 12 равен ${square(12)}`);
console.log(`Квадрат числа 3.5 равен ${square(3.5)}`);
console.log(""); // Пустая строка для разделения

// -------------------- Задание 6 --------------------
// Мини-задание «Калькулятор в консоли»
console.log("--- Задание 6: Калькулятор в консоли ---");

// Функция для проверки, является ли значение числом
function isValidNumber(value) {
    return !isNaN(value) && value !== null && value !== "";
}

// Запрашиваем у пользователя два числа
let userInput1 = prompt("Задание 6. Введите первое число:");
let userInput2 = prompt("Задание 6. Введите второе число:");

// Преобразуем введенные значения в числа
let num1FromUser = Number(userInput1);
let num2FromUser = Number(userInput2);

// Проверяем, являются ли введенные значения числами
if (isValidNumber(userInput1) && isValidNumber(userInput2)) {
    let calcResult = num1FromUser + num2FromUser;
    console.log(`Первое число: ${num1FromUser} (тип: ${typeof num1FromUser})`);
    console.log(`Второе число: ${num2FromUser} (тип: ${typeof num2FromUser})`);
    console.log(`Результат сложения: ${num1FromUser} + ${num2FromUser} = ${calcResult}`);
} else {
    console.log("Ошибка: Одно или оба введенных значения не являются числами!");
    if (!isValidNumber(userInput1)) console.log(`Первое введенное значение "${userInput1}" не является числом`);
    if (!isValidNumber(userInput2)) console.log(`Второе введенное значение "${userInput2}" не является числом`);
}

console.log("\n=================================");
console.log("Лабораторная работа выполнена!");
console.log("=================================");

// -------------------- Дополнительная информация для студентов --------------------
// Демонстрация различных типов данных
console.log("\n--- Дополнительно: Примеры типов данных ---");
let stringExample = "Это строка";
let numberExample = 42;
let booleanExample = true;
let nullExample = null;
let undefinedExample;

console.log("string:", stringExample, "- тип:", typeof stringExample);
console.log("number:", numberExample, "- тип:", typeof numberExample);
console.log("boolean:", booleanExample, "- тип:", typeof booleanExample);
console.log("null:", nullExample, "- тип:", typeof nullExample); // Интересный момент: typeof null возвращает "object"
console.log("undefined:", undefinedExample, "- тип:", typeof undefinedExample);