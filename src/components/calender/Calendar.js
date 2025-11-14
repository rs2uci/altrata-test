import React from 'react';
import { buildCalendarGrid } from '../../helper';
import { monthNames, dayAbbreviations } from '../../constant';
import styles from './Calendar.module.css';

const Calendar = ({ date }) => {
  const year = date.getFullYear();
  const month = date.getMonth();
  const selectedDay = date.getDate();

  const grid = buildCalendarGrid(date);

  return (
    <div className={styles.calendar}>
      <div className={styles.header}>
        {monthNames[month]} {year}
      </div>

      <div className={styles.weekdays}>
        {dayAbbreviations.map((abbr) => (
          <div key={abbr} className={styles.weekday}>
            {abbr}
          </div>
        ))}
      </div>

      <div className={styles.grid}>
        {grid.map((day, idx) => {
          const isSelected = day === selectedDay;
          const className = `${styles.cell} ${
            isSelected ? styles.selected : ''
          } ${day === null ? styles.empty : ''}`;

          return (
            <div key={idx} className={className}>
              {day ?? ''}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Calendar;