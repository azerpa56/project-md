// app/user/page.js
"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import styles from './userpage.module.css';
import axios from 'axios';
import apiEndpoints from '../config/apiEndpoints'; // Adjust the path as necessary


const UserDashboard = () => {
  const [customerId, setCustomerId] = useState([localStorage.getItem('customerId')]);
  const router = useRouter();
  const [apps, setApps] = useState([]);

    // Get Data Apps
  useEffect(() => {
    const fetchGetApp = async () => {
      try {
        setApps([]); // Limpiar el estado antes de actualizarlo
        const response = await axios.get(
          apiEndpoints.customer.getAppCustomers.replace('{customerId}', customerId)
        );
        setApps(response.data);
      } catch (error) {
        console.error("Error fetching app:", error);
      }
    };
    fetchGetApp();
  }, [customerId]);


  const handleAppClick = (appId) => {
    router.push(`/editapp/${appId}`);
  };

    const handleCreateAppClick = () => {
    router.push("/create");
  };

  return (
    <div className={styles.dashboardContainer}>
      <div className={styles.appsContainer}>
        <h2>Select Your Apps</h2>
<button className={styles.createAppButton} onClick={handleCreateAppClick}>Create App</button>
        <div className={styles.appsGrid}>
          {apps.map((app) => (
            <div
              key={app.appId}
              className={`${styles.appCard} ${styles.clickable}`} // Added clickable class
              onClick={() => handleAppClick(app.appId)} // Added onClick handler
            >
              <div className={styles.appDetails}>
                <div className={styles.appName}>{app.tittle}</div>
                <div className={styles.appName}>{app.domain}</div>
                <div className={styles.appStatus}>Status:  {app.status ? "Active" : "Inactive"}</div>
              </div>
              <div className={styles.appActions}>
                {app.status === 'Inactive' && <button className={styles.actionButton}>Activate</button>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;