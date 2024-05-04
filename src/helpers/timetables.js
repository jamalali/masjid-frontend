export const getMonthName = (monthNum) => {
  const date = new Date()
  return Intl.DateTimeFormat('en', { month: 'long' }).format(date.setMonth(monthNum -1))
}

export const getTimetableTitle = (timetable) => {
  return getMonthName(timetable.month) + ' ' + timetable.year
}