# Frontend Mentor - Calculator App Solution

This is my solution to the **Calculator App** challenge on Frontend Mentor. The project helped me strengthen my JavaScript fundamentals while practicing responsive layouts, CSS custom properties, DOM manipulation, state management, and browser storage.

## Table of Contents

- [Overview](#overview)
  - [The Challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My Process](#my-process)
  - [Built With](#built-with)
  - [What I Learned](#what-i-learned)
  - [Continued Development](#continued-development)
  - [Useful Resources](#useful-resources)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

---

## Overview

### The Challenge

Users should be able to:

- Perform basic arithmetic calculations
- Delete the last entered digit
- Reset the calculator to its initial state
- Switch between three different visual themes
- Have their selected theme remembered after refreshing the page using Local Storage
- View an optimal layout across desktop and mobile devices
- See hover states for all interactive elements

---

### Screenshot

#### Desktop

![](./images/Screenshot-Desktop.png)

#### Theme 2

![](./images/Screenshot-Theme-2.png)

#### Theme 3

![](./images/Screenshot-Theme-3.png)

---

### Links

- Solution URL: https://www.frontendmentor.io/profile/maxtapiece
- Live Site URL: https://maxtapiece.github.io/calculator-app/

---

## My Process

### Built With

- Semantic HTML5
- CSS Custom Properties
- CSS Grid
- Flexbox
- Mobile-first workflow
- Vanilla JavaScript (ES6+)
- DOM Manipulation
- JavaScript Objects for State Management
- Local Storage API
- Git & GitHub Pages

---

### What I Learned

This project pushed me to think more like a JavaScript developer rather than simply writing code that works.

Some of the concepts I practiced include:

- Organizing JavaScript into logical sections
- Managing application state using a JavaScript object
- Separating rendering logic from business logic
- Building reusable functions following the DRY (Don't Repeat Yourself) principle
- Using template literals to dynamically apply themes
- Persisting user preferences with the Local Storage API
- Creating cleaner event-driven applications

One of my favorite improvements was replacing repeated theme-switching logic with a reusable helper function.

```js
function applyTheme(theme) {
  document.body.classList.remove("theme-1", "theme-2", "theme-3");
  document.body.classList.add(`theme-${theme}`);
}
```

I also learned how Local Storage works for saving user preferences.

```js
localStorage.setItem("theme", theme);

const savedTheme = localStorage.getItem("theme");
```

This allows the calculator to remember the user's preferred theme even after the page is refreshed.

---

### Continued Development

Moving forward, I'd like to continue improving my JavaScript skills by focusing on:

- Writing more modular and reusable code
- Building larger applications without relying heavily on tutorials
- Learning better state management techniques
- Improving accessibility across all projects
- Adding keyboard support for calculator input
- Exploring testing with Jest and Cypress

---

### Useful Resources

- MDN Web Docs — https://developer.mozilla.org/
- JavaScript.info — https://javascript.info/
- Frontend Mentor Community — https://www.frontendmentor.io/community

These resources helped reinforce many JavaScript concepts while building this project.

---

## Author

**Osarumwense Nathan Monday**

- Portfolio - https://maxtapiece.github.io/my-portfolio-webbsite/
- Frontend Mentor - https://www.frontendmentor.io/profile/maxtapiece
- GitHub - https://github.com/maxtapiece
- LinkedIn - https://www.linkedin.com/in/omonday/

---

## Acknowledgments

This project was another important milestone in my Frontend Mentor journey.

Rather than simply completing the challenge, I focused on understanding *why* each piece of code worked. I spent time improving my project structure, refactoring repetitive code, organizing my CSS and JavaScript into logical sections, and applying clean coding principles such as DRY.

Each challenge continues to build my confidence as a Frontend Developer, and I'm excited to keep learning by building more real-world projects.