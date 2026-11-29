'use client'
import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import apiEndpoints from '../../../config/apiEndpoints.json';

export default function SelectCustomer() {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const response = await axios.get(apiEndpoints.customer.getCustomers);
        setCustomers(response.data);
      } catch (error) {
        console.error('Error fetching customers:', error);
      }
    };

    fetchCustomers();
  }, []);

  return (
    <div>
      <nav>
        <ul>
          <Link to={"/register"}>Register Customer</Link>
        </ul>
      </nav>
      
      <h1>Select a Customer</h1>
      {customers.length > 0 ? (
        customers.map(customer => (
          <Link key={customer.customerId} to={`/dash/${customer.customerId}`}>
              <button>
                {customer.customerId} <br />
                {customer.name} <br />
                {customer.phone}
              </button>
          </Link>
        ))
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}