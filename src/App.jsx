import React from 'react';
import useFormInput from './useFormInput';

import './App.css'

function App() {
  const firstName = useFormInput('Enter First Name');
  const lastName = useFormInput('Enter Last Name');
  
  return (
    <div>
      <h1>Custom Hook</h1>
      <label>
        First Name:
        <input 
        type="text"
        {...firstName}
         />
      </label>
      <p>First Name Value: {firstName.value}</p>

      <br />

      <label>
        Last Name:
        <input 
        type="text" 
        {...lastName} 
        />
      </label>
      <p>Last Name Value: {lastName.value}</p>
    </div>
  )
}

export default App