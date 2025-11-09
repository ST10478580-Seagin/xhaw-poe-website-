// Empowering the Nation - Main JavaScript File
// Reference: Rodden et al. (2012) - Executive Perceptions of Top 10 Soft Skills

// Global variable to store selected courses
let selectedCourses = [];

// Function to show different pages
// This hides all page sections and shows only the selected one
function showPage(pageName) {
    // Get all page sections
    const sections = document.querySelectorAll('.page-section');
    
    // Hide all sections by removing 'active' class
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Show the selected page by adding 'active' class
    const selectedPage = document.getElementById(pageName);
    if (selectedPage) {
        selectedPage.classList.add('active');
    }
    
    // Scroll to top of page for better user experience
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Function to toggle the quote sidebar visibility
function toggleQuote() {
    const sidebar = document.getElementById('quoteSidebar');
    sidebar.classList.toggle('active');
}

// Function to toggle mobile navigation menu
function toggleMobileMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
}

// Function to add a course to the quote
// Parameters: courseName (string), price (number)
function addToQuote(courseName, price) {
    // Check if course is already in the list
    const alreadyAdded = selectedCourses.find(course => course.name === courseName);
    
    if (alreadyAdded) {
        alert('This course is already in your quote.');
        return;
    }
    
    // Add the course to the array
    selectedCourses.push({
        name: courseName,
        price: price
    });
    
    // Update the display
    updateQuoteDisplay();
    
    // Show success message
    alert(courseName + ' has been added to your quote!');
}

// Function to remove a course from the quote
function removeFromQuote(courseName) {
    // Filter out the course to be removed
    selectedCourses = selectedCourses.filter(course => course.name !== courseName);
    
    // Update the display
    updateQuoteDisplay();
}

// Function to update the quote sidebar display
// This recalculates totals and updates the HTML
function updateQuoteDisplay() {
    const coursesDiv = document.getElementById('selectedCourses');
    
    // If no courses selected, show message
    if (selectedCourses.length === 0) {
        coursesDiv.innerHTML = '<p class="no-courses">No courses selected</p>';
    } else {
        // Build HTML for each selected course
        let coursesHTML = '';
        selectedCourses.forEach(course => {
            coursesHTML += `
                <div class="selected-course">
                    <span>${course.name} (R${course.price})</span>
                    <button class="remove-btn" onclick="removeFromQuote('${course.name}')">Remove</button>
                </div>
            `;
        });
        coursesDiv.innerHTML = coursesHTML;
    }
    
    // Calculate the subtotal by adding all course prices
    const subtotal = selectedCourses.reduce((total, course) => {
        return total + course.price;
    }, 0);
    
    // Determine discount percentage based on number of courses
    // Business rule: More courses = bigger discount
    let discountPercent = 0;
    const courseCount = selectedCourses.length;
    
    if (courseCount >= 4) {
        discountPercent = 15;  // 15% discount for 4 or more courses
    } else if (courseCount === 3) {
        discountPercent = 10;  // 10% discount for 3 courses
    } else if (courseCount === 2) {
        discountPercent = 5;   // 5% discount for 2 courses
    }
    // If only 1 course or 0 courses, discount remains 0%
    
    // Calculate discount amount in Rands
    const discountAmount = Math.round(subtotal * discountPercent / 100);
    
    // Calculate final total after discount
    const total = subtotal - discountAmount;
    
    // Update the HTML elements with calculated values
    document.getElementById('quoteCount').textContent = courseCount;
    document.getElementById('subtotal').textContent = subtotal;
    document.getElementById('discountPercent').textContent = discountPercent;
    document.getElementById('discountAmount').textContent = discountAmount;
    document.getElementById('total').textContent = total;
}

// Function to submit the quote request
function submitQuote() {
    // Validate that at least one course is selected
    if (selectedCourses.length === 0) {
        alert('Please add at least one course to your quote before submitting.');
        return;
    }
    
    // Generate a reference number for the quote
    const referenceNumber = 'ETN-2024-' + Math.floor(Math.random() * 9999);
    
    // Show confirmation message
    alert('Thank you for your quote request!\n\nYour reference number is: ' + referenceNumber + '\n\nWe will contact you within 24 hours.');
    
    // In a real application, this is where you would send the data to a server
    // For example: sendQuoteToServer(selectedCourses, referenceNumber);
}

// Initialize the page when it loads
// This ensures the quote display is set up correctly
document.addEventListener('DOMContentLoaded', function() {
    updateQuoteDisplay();
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function() {
        const navLinks = document.getElementById('navLinks');
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
        }
    });
});