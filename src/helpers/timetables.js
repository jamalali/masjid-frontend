// monthNum is 1-12, the same numbering the API stores
// Any year works; only the month name is used.
export const getMonthName = (monthNum) => {
  const date = new Date(2000, monthNum - 1, 1)
  return Intl.DateTimeFormat('en', { month: 'long' }).format(date)
}

export const getTimetableTitle = (timetable) => {
  return getMonthName(timetable.month) + ' ' + timetable.year
}