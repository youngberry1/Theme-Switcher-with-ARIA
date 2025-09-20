const themes = [
  {
    name: "light",
    message: "Light theme activated. Bright background with dark text."
  },
  {
    name: "green",
    message: "Green theme activated. Fresh green tones applied."
  },
  {
    name: "black",
    message: "Black theme activated. Dark mode is now on."
  },
  {
    name: "blue",
    message: "Blue theme activated. Cool blue shades enabled."
  }
];


//===GRABBING THE DOM ELEMENTS====
const themeSwitcher = document.getElementById('theme-switcher-button');
const themeDropdown = document.getElementById('theme-dropdown');
const allThemesList = document.querySelectorAll('[role="menuitem"]')
const themeStatus = document.getElementById('theme-status')


//===EVENT LISTENERS===
// Toggle dropdown open/close
themeSwitcher.addEventListener('click', () => {
  const isOpen = !themeDropdown.hidden;
  themeDropdown.hidden = isOpen;
  themeSwitcher.setAttribute('aria-expanded', String(!isOpen));
});


// Handle theme selection
allThemesList.forEach(listItem => {
  listItem.style.cursor = 'pointer';


  listItem.addEventListener('click', () => {
    const selectedTheme = listItem.id.replace('theme-', '').toLowerCase();

    document.body.classList.remove(...themes.map(t => `theme-${t.name.toLowerCase()}`))


    document.body.classList.add(`theme-${selectedTheme}`);

    const themeObj = themes.find(t => t.name.toLowerCase() === selectedTheme);

    if (themeObj) {
      themeStatus.textContent = themeObj.message;
    }


    themeDropdown.hidden = true;
    themeSwitcher.setAttribute('aria-expanded', 'false');
  })
})

//=== OPTIONAL TOGGLE MENUITEMS TO HIDDEN WHEN BODY IS CLICKED ===
document.addEventListener('click', (event) => {
  const isClickInside = themeDropdown.contains(event.target) || themeSwitcher.contains(event.target);
  if (!isClickInside) {
    themeDropdown.hidden = true;
    themeSwitcher.setAttribute('aria-expanded', 'false');
  }
});