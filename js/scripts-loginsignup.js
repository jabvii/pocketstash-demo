const body = document.body;

//set darkmode based on boolean isDark, calls func to animate changing icon
function setDarkMode(isDark) 
{ 
    if (isDark) 
    { 
        body.classList.add('dark-mode');
    } 
    else 
    {
        body.classList.remove('dark-mode');
    }
}

//check loc storage for darkmode pref
const isDarkMode = localStorage.getItem('darkMode') === 'true';
setDarkMode(isDarkMode);