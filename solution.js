/**
 * 1. Day of Week (Easy)
 * Визначає день тижня за датою.
 * @param {string} dateString - Формат "YYYY-MM-DD"
 * @returns {string} Назва дня тижня
 */
export const getDayOfWeek = (dateString) => {
    const date = new Date(dateString);
    if (isNaN(date)) return "Invalid Date";

    const dayIndex = date.getDay();
    // Використання switch-case згідно з вимогами
    switch (dayIndex) {
        case 0: return "Sunday";
        case 1: return "Monday";
        case 2: return "Tuesday";
        case 3: return "Wednesday";
        case 4: return "Thursday";
        case 5: return "Friday";
        case 6: return "Saturday";
        default: return "Unknown";
    }
};

/**
 * 2. Age Calculator (Medium)
 * Розраховує вік з урахуванням високосних років.
 * @param {string} birthdateStr - Дата народження
 * @returns {Object} {years, months, days}
 */
export const calculateAge = (birthdateStr) => {
    const birthDate = new Date(birthdateStr);
    const today = new Date();
    
    if (birthDate > today) return { years: 0, months: 0, days: 0 };

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
        months -= 1;
        const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += lastMonth.getDate();
    }

    if (months < 0) {
        years -= 1;
        months += 12;
    }

    return { years, months, days };
};

/**
 * 3. Meeting Time Validator (Medium)
 * Перевіряє, чи не перетинаються два часові проміжки.
 * @param {string[]} range1 - ["HH:MM", "HH:MM"]
 * @param {string[]} range2 - ["HH:MM", "HH:MM"]
 * @returns {boolean} true, якщо НЕ перетинаються
 */
export const isMeetingPossible = (range1, range2) => {
    const toMinutes = (time) => {
        const [hrs, mins] = time.split(':').map(Number);
        return hrs * 60 + mins;
    };

    const s1 = toMinutes(range1[0]);
    const e1 = toMinutes(range1[1]);
    const s2 = toMinutes(range2[0]);
    const e2 = toMinutes(range2[1]);

    // Використання тернарного оператора
    return (e1 <= s2 || e2 <= s1) ? true : false;
};

/**
 * 4. Days Until Event (Easy)
 * Рахує кількість днів до події.
 * @param {string} targetDate - Дата події
 * @returns {number} Кількість днів
 */
export const daysUntil = (targetDate) => {
    const target = new Date(targetDate);
    const today = new Date();
    
    target.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    const diffInMs = target.getTime() - today.getTime();
    const msInDay = 1000 * 60 * 60 * 24;
    
    return Math.round(diffInMs / msInDay);
};

/**
 * 5. Time Zone Converter (Hard)
 * Конвертує час між часовими зонами.
 * @param {string} timeStr - Час у форматі "HH:MM"
 * @param {string} sourceZone - Вихідна зона
 * @param {string} targetZone - Цільова зона
 * @returns {string} Конвертований час
 */
export const convertTimeZone = (timeStr, sourceZone, targetZone) => {
    // ПЕРЕВІРКА ПЕРЕД СТВОРЕННЯМ ОБ'ЄКТА (щоб уникнути RangeError)
    const supportedZones = ['UTC', 'Europe/Kyiv', 'America/New_York', 'Asia/Tokyo', 'Europe/London'];
    
    if (!supportedZones.includes(targetZone)) {
        return "Unsupported Zone";
    }

    const [hours, minutes] = timeStr.split(':');
    const dummyDate = new Date();
    dummyDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);

    const formatter = new Intl.DateTimeFormat('en-GB', {
        timeZone: targetZone,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
    });

    return formatter.format(dummyDate);
};