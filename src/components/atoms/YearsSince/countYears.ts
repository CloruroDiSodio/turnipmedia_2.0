// Full years elapsed since a "YYYY-MM-DD" date (an age, years of experience).
// The date is read as a calendar day, not parsed with `new Date()`: that
// would mean midnight UTC, which west of Greenwich is still the day before,
// so the count would tick over a day early there.
export const yearsSince = (date: string, today: Date = new Date()): number => {
    const [year, month, day] = date.split("-").map(Number);

    let years = today.getFullYear() - year;
    // getMonth() counts from 0; the date's month counts from 1. Before the
    // anniversary (an earlier month, or the same month but an earlier day)
    // the current year isn't complete yet.
    const monthDifference = today.getMonth() + 1 - month;
    if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < day)) {
        years--;
    }

    return years;
};
