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

const inputs = document.querySelectorAll('.budget-table-body input[type="number"]');
const totalBudgetCell = document.getElementById('total-budget');

//calc total budget for each input
function calculateTotal() 
{
    let total = 0;
    inputs.forEach((input, index) => {
        if (index > 0) { //skip first input
            total += parseFloat(input.value) || 0;
        }
    });
    totalBudgetCell.textContent = total.toFixed(2); //update total cell; formatted to 2 decimal places
}

//adds eventlisteners for each input. calcs total on change
inputs.forEach(input => {
    input.addEventListener('input', calculateTotal);
});

//initial calc on 1st load
calculateTotal();

const addButton = document.getElementById('add-button');
const addModal = document.getElementById('add-modal');

addButton.addEventListener('click', function() 
{
    document.getElementById('budget-modal').style.display = 'none';

    addModal.style.display = 'block';
});

window.onclick = function(event) {
    if (event.target === addModal) {
        addModal.style.display = 'none';
        document.getElementById('budget-modal').style.display = 'block';
    } else if (event.target === document.getElementById('budget-modal')) {
        document.getElementById('budget-modal').style.display = 'none';
    }
};