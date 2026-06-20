/* ============================================================
   script.js — Maxwell Plant Hire Ltd (Pty)
   External Behavioral Script File | Module: WEDE5020 POE
   Author: ST10501228
   ============================================================ */

document.addEventListener("DOMContentLoaded", function () {
    console.log("Maxwell Plant Hire core behavioral engine loaded successfully.");

    // ─── 1. GLOBAL UTILITY: AUTO-UPDATING FOOTER COPYRIGHT YEAR ───
    // Programmatically injects the current calendar year to ensure the project stays modern
    const footerElement = document.querySelector("footer");
    if (footerElement) {
        const currentYear = new Date().getFullYear();
        footerElement.innerHTML = `&copy; ${currentYear} ST10501228`;
    }

    // ─── 2. UX DESIGN: AUTOMATIC ACTIVE INTERFACE NAVIGATION LINK LIGHTER ───
    // Matches the browser address viewport to highlight the precise menu option node
    const navLinks = document.querySelectorAll("nav a");
    const currentPath = window.location.pathname.split("/").pop();

    navLinks.forEach(link => {
        const hrefValue = link.getAttribute("href");
        // Check if path matches or if it's the root default landing window
        if (currentPath === hrefValue || (currentPath === "" && hrefValue === "home.html")) {
            link.style.color = "#F26419"; // Brand Safety Orange
            link.style.fontWeight = "700";
            link.style.borderBottom = "2px solid #F26419";
            link.style.paddingBottom = "4px";
        }
    });

    // ─── 3. HOME INTERACTIVITY: DYNAMIC PRESENTATION MARQUEE SUSPENSION ───
    // Captures mouse boundaries to pause the scrolling equipment fleet for detailed inspection
    const homeMarquee = document.querySelector("marquee");
    if (homeMarquee) {
        homeMarquee.addEventListener("mouseover", () => homeMarquee.stop());
        homeMarquee.addEventListener("mouseout", () => homeMarquee.start());
    }

    // ─── 4. FLEET HOVER INTERACTIVITY: STRUCTURAL ITEM SCALING ───
    // Dynamically highlights machinery list display elements upon user interest bounds
    const galleryFigures = document.querySelectorAll("main figure");
    if (galleryFigures.length > 0) {
        galleryFigures.forEach(figure => {
            figure.style.transition = "transform 0.3s ease, box-shadow 0.3s ease";
            
            figure.addEventListener("mouseenter", () => {
                figure.style.transform = "scale(1.03)";
                figure.style.boxShadow = "0 10px 20px rgba(0,0,0,0.15)";
            });
            
            figure.addEventListener("mouseleave", () => {
                figure.style.transform = "scale(1)";
                figure.style.boxShadow = "none";
            });
        });
    }

    // ─── 5. USER ACCESSIBILITY UTILITY: FLOATING BACK TO TOP INTERACTION ───
    // Programmatically generates a smooth layout navigation action anchor element
    const topButton = document.createElement("button");
    topButton.innerHTML = "↑";
    topButton.title = "Scroll to Top";
    
    // Injecting explicit layout configuration values matching your industrial styling properties
    Object.assign(topButton.style, {
        position: "fixed",
        bottom: "30px",
        right: "30px",
        display: "none",
        zIndex: "999",
        border: "none",
        backgroundColor: "#152D4A", // Industrial Steel Blue
        color: "#FFFFFF",
        cursor: "pointer",
        padding: "12px 16px",
        borderRadius: "4px",
        fontSize: "18px",
        fontWeight: "bold",
        boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
        transition: "opacity 0.3s, background-color 0.2s"
    });

    document.body.appendChild(topButton);

    // Track scroll events to toggle utility accessibility button visibility state
    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            topButton.style.display = "block";
        } else {
            topButton.style.display = "none";
        }
    });

    // Handle interactive styling transitions programmatically
    topButton.addEventListener("mouseenter", () => topButton.style.backgroundColor = "#F26419");
    topButton.addEventListener("mouseleave", () => topButton.style.backgroundColor = "#152D4A");
    
    // Execute smooth window adjustments upon click interactions
    topButton.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
});