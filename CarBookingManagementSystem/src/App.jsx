// App.jsx
import React, { useState } from 'react';

function App() {
  const [carData, setCarData] = useState({
    model: "",
    manufacturer: "",
    year: 2026,
    bookingCount: 0
  });

  const changeHandler = (e) => {
    const { name, value } = e.target;
    setCarData(prev => ({ ...prev, [name]: value }));
  };

  const confirmBookingHandler = () => {
    if (carData.model.trim() === '' || carData.manufacturer.trim() === '') {
      alert("All fields are required!");
      return;
    }
    setCarData(prev => ({ ...prev, bookingCount: prev.bookingCount + 1 }));
    alert(`Confirm Your Booking details:\nManufacturer: ${carData.manufacturer}\nModel: ${carData.model}\nYear: ${carData.year}`);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Car Booking Form</h2>
      <h3>Live Preview: {carData.manufacturer} {carData.model} ({carData.year})</h3>
      
      <input type="text" name="manufacturer" value={carData.manufacturer} placeholder="Enter manufacturer" onChange={changeHandler} /><br /><br />
      <input type="text" name="model" value={carData.model} placeholder="Enter model u want" onChange={changeHandler} /><br /><br />
      <input type="number" name="year" value={carData.year} placeholder="Enter year" onChange={changeHandler} /><br /><br />
      
      <button onClick={confirmBookingHandler}>Confirm Booking</button>
      <p><strong>Total Confirmed Bookings:</strong> {carData.bookingCount}</p>
    </div>
  );
}

export default App;