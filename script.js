const date = new Date()



// 1. Створити функцію, яка повертає поточну дату та час.

function dateAndTime() {
  return date
}
console.log("Current date :", dateAndTime());

// 2. Створити функцію, яка приймає дату та повертає рік.

function dateYear() {
  return date.getFullYear()
}
console.log("Current year :", dateYear());

// 3. Створити функцію, яка приймає дату та повертає місяць.

function dateMonth() {
    return date.getMonth()
}
  console.log("Current month :", dateMonth());
  

// 4. Створити функцію, яка приймає дату та повертає день місяця.

function dateMonthDay() {
  return date.getDate()
}
console.log("Current day: ", dateMonthDay());


// 5. Створити функцію, яка приймає дату та повертає години.

function dateHours() {
  return date.getHours()
}
console.log("Current time(H) :", dateHours());


// 6. Створити функцію, яка приймає дату та повертає хвилини.

function dateMinutes() {
	return date.getMinutes()
}
console.log('Current time(M) :', dateMinutes())

// 7. Створити функцію, яка приймає дату та повертає секунди.

function dateSeconds() {
	return date.getSeconds()
}
console.log('Current time(S) :', dateSeconds())

// 8. Створити функцію, яка перевіряє чи є дата вихідним днем (субота або неділя).

function isWeekend() {
  const day = date.getDay()
  return day === 0 || day === 6;
}
console.log("Is weekend :", isWeekend(date));

// 9. Створити функцію, яка порівнює дві дати та повертає різницю в днях.

function compareDates() {
  const firstDate = new Date(2025, 9, 31)
  const secondDate = new Date(2025, 9, 19)
  const msPerDay = 24 * 60 * 60 * 1000
  const msResult = Math.abs(firstDate - secondDate);
  const dateResult = msResult / msPerDay;
  return Math.round(dateResult)
}
console.log(compareDates());


// 10. Створити функцію, яка приймає дату та кількість днів, та повертає нову дату після додавання цієї кількості днів.

function newDate(date, days) {
  const result = new Date(date)
  result.setDate(result.getDate() + days)
  return result
}
console.log(newDate("2025, 9, 1", 20))


// timer


const input = document.querySelector("#datetime-picker");
const startBtn = document.querySelector("button[data-start]");
const daysSpan = document.querySelector("span.value[data-days]");
const hoursSpan = document.querySelector("span.value[data-hours]");
const minutesSpan = document.querySelector("span.value[data-minutes]");
const secondsSpan = document.querySelector("span.value[data-seconds]");

let userSelectedDate;

const options = {
  enableTime: true,
  time_24hr: true,
  defaultDate: new Date(),
  minuteIncrement: 1,
  onClose(selectedDates) {
      console.log(selectedDates[0]);
//перевірь чи вибрана дата не в минулому і виведи повідомлення "Please choose a date in the future"
// запиши значення вибраної дати в userSelectedDate
  },
};
// створюємо новий flatpickr
flatpickr(input, options);

// нижче напиши код для обробки кліку кнопки старт

//допоміжні функції для обробки мілісекунд
function convertMs(ms) {
  const second = 1000;
  const minute = second * 60;
  const hour = minute * 60;
  const day = hour * 24;

  const days = Math.floor(ms / day);
  const hours = Math.floor((ms % day) / hour);
  const minutes = Math.floor(((ms % day) % hour) / minute);
  const seconds = Math.floor((((ms % day) % hour) % minute) / second);

  return { days, hours, minutes, seconds };
}

function pad(value) {
  return String(value).padStart(2, "0");
};