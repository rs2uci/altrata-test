const DatePicker = ({selectedDate, formatDate, handleDateChange}) => {
    return(
        <div className='date-picker'>
        <label
          htmlFor="date-picker"
        >
          Pick a date:
        </label>
        <input
          id="date-picker"
          type="date"
          value={formatDate(selectedDate)}
          onChange={handleDateChange}
         
        />
      </div>
    )
}

export default DatePicker;