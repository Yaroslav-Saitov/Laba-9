document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('bookingForm');
    const guestName = document.getElementById('guestName');
    const guestPhone = document.getElementById('guestPhone');
    const guestsCount = document.getElementById('guestsCount');
    const bookingDate = document.getElementById('bookingDate');
    const bookingTime = document.getElementById('bookingTime');

    const nameError = document.getElementById('nameError');
    const phoneError = document.getElementById('phoneError');
    const guestsError = document.getElementById('guestsError');
    const dateError = document.getElementById('dateError');
    const timeError = document.getElementById('timeError');

    const phoneRegex = /^\+?\d{10,15}$/;

    function clearErrors() {
        nameError.textContent = '';
        phoneError.textContent = '';
        guestsError.textContent = '';
        dateError.textContent = '';
        timeError.textContent = '';
    }

    function validateName() {
        if (guestName.value.trim() === '') {
            nameError.textContent = 'Введите ваше имя';
            nameError.className = "invalid";
            return false;
        }
        nameError.textContent = '';
        return true;
    }

    function validatePhone() {
        const value = guestPhone.value.trim();
        if (value === '') {
            phoneError.textContent = 'Введите номер телефона';
            phoneError.className = "invalid";
            return false;
        }
        if (!phoneRegex.test(value)) {
            phoneError.textContent = 'Телефон: 10–15 цифр, может начинаться с +';
            phoneError.className = "invalid";
            return false;
        }
        phoneError.textContent = '';
        return true;
    }

    function validateGuests() {
        const value = guestsCount.value.trim();
        if (value === '') {
            guestsError.textContent = 'Укажите количество гостей';
            guestsError.className = "invalid";
            return false;
        }
        const num = Number(value);
        if (isNaN(num) || !Number.isInteger(num) || num < 1 || num > 20) {
            guestsError.textContent = 'Введите число от 1 до 20';
            guestsError.className = "invalid";
            return false;
        }
        guestsError.textContent = '';
        return true;
    }

    function validateDate() {
        if (bookingDate.value === '') {
            dateError.textContent = 'Выберите дату';
            dateError.className = "invalid";
            return false;
        }
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const selected = new Date(bookingDate.value);
        if (selected < today) {
            dateError.textContent = 'Дата не может быть в прошлом';
            dateError.className = "invalid";
            return false;
        }
        dateError.textContent = '';
        return true;
    }

    function validateTime() {
        if (bookingTime.value === '') {
            timeError.textContent = 'Выберите время';
            timeError.className = "invalid";
            return false;
        }
        timeError.textContent = '';
        return true;
    }

    function validateForm() {
        clearErrors();
        const isNameValid = validateName();
        const isPhoneValid = validatePhone();
        const isGuestsValid = validateGuests();
        const isDateValid = validateDate();
        const isTimeValid = validateTime();
        return isNameValid && isPhoneValid && isGuestsValid && isDateValid && isTimeValid;
    }

    form.addEventListener('submit', function (event) {
        if (!validateForm()) {
            alert("Пожалуйста, исправьте ошибки перед отправкой");
            event.preventDefault();
            return;
        } else {
            event.preventDefault();
            const message = `✅ Бронирование оформлено!\n\nИмя: ${guestName.value.trim()}\nТелефон: ${guestPhone.value.trim()}\nГостей: ${guestsCount.value}\nДата: ${bookingDate.value}\nВремя: ${bookingTime.value}`;
            alert(message);
        }
    });

    //Перекрашивает цвет текста в красный
    const select = document.querySelector(".select");
    select.style.color = "red";

    //Уменьшает картинку до 200px
    const desktop = document.querySelector(".desktop");
    desktop.style.width = "200px";
});