'use client'
import  React, { useState } from 'react';
import axios from 'axios';
import apiEndpoints from '../../../config/apiEndpoints.json';

export default function RegisterCustomer () {
    function Register(name, phone) {
        axios.post(apiEndpoints.customer.post, { 
            name:name,
            phone: phone,
            status: true
        })
        .then(response => {
            console.log(response.data);
            alert('Register Customer successfully!, You send to Home');
            window.location.href = '/';
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Error Register Customer');
        });
    }

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    Register(name, phone);
  }

  return (
    <form onSubmit={handleSubmit}>
      <nav>
        <ul>
          <li><a href="/">Select Customer</a></li>
        </ul>
      </nav>
      <h2>Register Customer</h2>

      <label htmlFor="nameCustomer">Name Customer</label>
      <input type="text" id="nameCustomer" name="nameCustomer" value={name} onChange={(e) => setName(e.target.value)} required />

      <label htmlFor="phone">Phone</label>
      <input type="text" id="phone" name="phone" value={phone} onChange={(e) => setPhone(e.target.value)} required />

      <button type="submit">Register</button>
    </form>
  );
}