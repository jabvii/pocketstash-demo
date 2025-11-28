const dateInput = document.getElementById("date");

    dateInput.addEventListener("input", function (e) {
        let value = dateInput.value.replace(/\D/g, ""); 
        if (value.length >= 5) {
            value = `${value.slice(0, 2)}/${value.slice(2, 4)}/${value.slice(4, 8)}`;
        } else if (value.length >= 3) {
            value = `${value.slice(0, 2)}/${value.slice(2, 4)}`;
        }
        dateInput.value = value;
    });

    document.addEventListener("DOMContentLoaded", function() {
        const dateInput = document.getElementById("date");
        const today = new Date();
        const month = today.getMonth() + 1; // Months are 0-based
        const day = today.getDate();
        const year = today.getFullYear();
        const formattedDate = `${month < 10 ? '0' + month : month}/${day < 10 ? '0' + day : day}/${year}`;
        dateInput.value = formattedDate;
      });

    // Select elements
const addBtn = document.getElementById('addBtn');   // The button to open the modal
const addModal = document.getElementById('addModal'); // The modal itself
const closeModalBtn = document.querySelector('.modal-close'); // Close button if you have it

// Open modal on click of Add Expense button
addBtn.addEventListener('click', () => {
    addModal.style.display = 'flex'; // Show the modal
});

// Optional: Close modal on close button or clicking outside
closeModalBtn?.addEventListener('click', () => {
    addModal.style.display = 'none';
});

window.onclick = function(event) {
    if (event.target === addModal) {
        addModal.style.display = 'none';
    }
};


    const dnContainer = document.querySelector('.daynight-container');
const body = document.body;
const dnIcon = document.querySelector('.daynight-icon');

//set darkmode based on boolean isDark, calls func to animate changing icon
function setDarkMode(isDark) 
{
    if (isDark) 
    {
        body.classList.add('dark-mode');
        switchIcon('img/sun.svg');
    } 
    else 
    {
        body.classList.remove('dark-mode');
        switchIcon('img/moon.svg');
    }
}

//animation. adds fade-out class to lower opacity, removes after 0.3s
function switchIcon(newImg) 
{
    dnIcon.classList.add('fade-out');

    setTimeout(() => 
    {
        dnIcon.src = newImg;
        dnIcon.classList.remove('fade-out');
    }, 150);
}

//check loc storage for darkmode pref
const isDarkMode = localStorage.getItem('darkMode') === 'true';
setDarkMode(isDarkMode);

//set darkmode and update loc storage on click
dnContainer.addEventListener('click', () => {
    const currentDarkMode = body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', currentDarkMode);

    if (currentDarkMode) 
    {
        switchIcon('img/sun.svg');
    } 
    else 
    {
        switchIcon('img/moon.svg');
    }
});

document.getElementById('edit-icon').onclick = function() 
{
    document.getElementById('budget-modal').style.display = 'block';
}

window.onclick = function(event) 
{
    if (event.target === document.getElementById('budget-modal')) 
    {
        document.getElementById('budget-modal').style.display = 'none';
    }
}

