import { 
    getDayOfWeek, 
    calculateAge, 
    isMeetingPossible, 
    daysUntil, 
    convertTimeZone 
} from './solution.js';

describe('Date and Time Calculator Tests', () => {

    test('getDayOfWeek should return correct day name', () => {
        expect(getDayOfWeek("2024-05-20")).toBe("Monday");
        expect(getDayOfWeek("2024-05-23")).toBe("Thursday");
        expect(getDayOfWeek("invalid-date")).toBe("Invalid Date");
    });

    test('calculateAge should return correct object', () => {
        const birthDate = "2000-01-01";
        const age = calculateAge(birthDate);
        
        expect(age).toHaveProperty('years');
        expect(age).toHaveProperty('months');
        expect(age).toHaveProperty('days');
        expect(age.years).toBeGreaterThanOrEqual(24); 
    });

    test('isMeetingPossible should detect overlaps', () => {
        expect(isMeetingPossible(["09:00", "10:00"], ["10:00", "11:00"])).toBe(true);
        expect(isMeetingPossible(["14:00", "15:00"], ["16:00", "17:00"])).toBe(true);
        
        expect(isMeetingPossible(["09:00", "11:00"], ["10:00", "12:00"])).toBe(false);
        expect(isMeetingPossible(["13:00", "15:00"], ["14:00", "14:30"])).toBe(false);
    });

    test('daysUntil should return correct number of days', () => {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(today.getDate() + 1);
        
        const dateStr = tomorrow.toISOString().split('T')[0];
        expect(daysUntil(dateStr)).toBe(1);
    });

    test('convertTimeZone should format time correctly', () => {
        const time = "12:00";
        const result = convertTimeZone(time, "Europe/Kyiv", "UTC");
        
        expect(result).toMatch(/^\d{2}:\d{2}$/);
        expect(convertTimeZone(time, "Europe/Kyiv", "Mars/Base")).toBe("Unsupported Zone");
    });

});