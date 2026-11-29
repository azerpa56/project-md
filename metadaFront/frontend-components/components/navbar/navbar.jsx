// components/Navbar.js
"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import styles from "./navbar.module.css";
import { useState, useEffect } from "react";
import { useAppContext } from "../../app/context/CreateAppContext";

export default function Navbar() {
  const { handleSave } = useAppContext();
  const { handleCompile } = useAppContext();
  const {handleFormSubmit} = useAppContext();
  const { setTittle, setDomain } = useAppContext();
  const pathname = usePathname();
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [tittle, setTittleState] = useState("");
  const [domain, setDomainState] = useState("");

  // Get tittle and domain from context
  useEffect(() => {
    setTittle(tittle);
    setDomain(domain);
  }, [tittle, domain]);

  // Get username from localStorage
  useEffect(() => {
    const storedUsername = localStorage.getItem("username");
    if (storedUsername) {
      setUsername(storedUsername);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("username");
    router.push("/login");
  };

  const handleBack = () => {
    router.push("/user"); // Adjust this path as needed
  };

  let navItems;
  let navbarContent;

  if (pathname === "/") {
    navItems = (
      <>
        <li className={styles.navItem}>
          <Link href="/about">About Us</Link>
        </li>
        <li className={styles.navItem}>
          <Link href="/contact">Contact Us</Link>
        </li>
        <li className={styles.navItem}>
          <Link href="/login">Login</Link>
        </li>
        <li className={styles.navItem}>
          <Link href="/register">Register</Link>
        </li>
      </>
    );
  } else if (pathname === "/login" || pathname === "/register") {
    navItems = (
      <>
        <li className={styles.navItem}>
          <Link href="/">Back to Home</Link>
        </li>
      </>
    );
  } else if (pathname === "/user") {
    navItems = (
      <>
        <li className={styles.navItem}>
          <span className={styles.greeting}>Hello, {username || "User"}!</span>
        </li>
        <li className={styles.navItem}>
          <Link href="/login" onClick={handleLogout}>
            Logout
          </Link>
        </li>
      </>
    );
  } else if (
    pathname?.startsWith("/editapp/") ||
    pathname?.startsWith("/create")
  ) {
    // Content specific to the edit/create page
    navItems = null; // <-- Añade esto
    navbarContent = (
      <>
        <div className={styles.editNavbar}>
          <button onClick={handleBack} className={styles.backButton}>
            &larr; Back to Pages
          </button>
          <div className={styles.pageInfo}>
            <input
              type="text"
              placeholder="Page Name"
              value={tittle}
              onChange={(e) => setTittleState(e.target.value)}
            />
            <input
              type="text"
              placeholder="Domain"
              value={domain}
              onChange={(e) => setDomainState(e.target.value)}
            />
            <select>
              <option value="Draft">Draft</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
            <span className={styles.author}>Author: {username || "User"}</span>
          </div>
          <div className={styles.navbarActions}>
            {pathname.startsWith("/editapp/") ? (
              <>
                <button onClick={handleFormSubmit} className={styles.saveButton}>
                  Save Changes
                </button>
                <button onClick={handleCompile} className={styles.compileButton}>
                  Compile
                </button>
              </>
            ) : (
              <button onClick={handleSave} className={styles.saveButton}>
                Create Page
              </button>
            )}
          </div>
        </div>
      </>
    );
  } else {
    navItems = (
      <>
        <li className={styles.navItem}>
          <Link href="/">Home</Link>
        </li>
      </>
    );
  }

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
        <img src="/vercel.svg" alt="Vercel Logo" width={72} height={16} />
      </div>
      {navItems && <ul className={styles.navList}>{navItems}</ul>}
      {navbarContent && (
        <div className={styles.editNavbarContent}>{navbarContent}</div>
      )}
    </nav>
  );
}
