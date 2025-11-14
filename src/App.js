import React, {useState, useCallback} from 'react';
import logo from './logo.svg';
import './App.css';
import Calendar from './components/calender/Calendar';
import DatePicker from './components/datePicker/Datepicker';

function App() {
  // Default is today's date
  const [selectedDate, setSelectedDate] = useState(new Date());

  const formatDate = useCallback((d) => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1 ).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    console.log('fomrat-- ', year, month, day);
    return `${year}-${month}-${day}`;
  },[])

  const handleDateChange = useCallback((e) => {
    const val = e.target.value;
    if(val){
      const [year, month, day] = val.split('-').map(Number);
      setSelectedDate(new Date(year, month - 1 , day));
    }
  },[]);

  return (
    <div className='container'>
      <DatePicker 
        selectedDate={selectedDate} 
        formatDate={formatDate} 
        handleDateChange={handleDateChange}
      />
      <div className='calenderContainer' >
        <Calendar date={selectedDate} />
      </div>
    </div>
  );
}

export default App;
