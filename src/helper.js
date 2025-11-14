
// grid of the calender
export const buildCalendarGrid = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
  
    const firstDay = new Date(year, month, 1).getDay(); // 0 = Sun
    const daysInMonth = new Date(year, month + 1, 0).getDate();
  
    const grid = [];
  
    // leading empties
    for (let i = 0; i < firstDay; i++) {
      grid.push(null);
    }
  
    // month days
    for (let d = 1; d <= daysInMonth; d++) {
      grid.push(d);
    }
  
    // trailing empties (always 6 rows)
    while (grid.length < 42) {
      grid.push(null);
    }
  
    return grid;
  };
  
  