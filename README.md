
# Catz4Life Adopshun Centre (Debugging Challenge)

Welcome to the **Catz4Life Adopshun Centre** – a *very* broken cat adoption page.
Your mission: **fix it using your browser DevTools!**

---

## 🕵️‍♀️ Debugging Scavenger Hunt

1. **Elements Tab:**  
   - Fix the broken headline (“CATZ4LIFE ADOPSHUN CENTRE”).  
   - Change the colors to something less... painful.  

2. **Network Tab:**  
   - Investigate the failed API call (404 or error).  
   - Correct the endpoint to load real cat images from [The Cat API](https://developers.thecatapi.com/view-account/ylX4blBYT9FaoVd6OhvR?report=bOoHBz-8t).  

3. **Console/Sources Tab:**  
   - Debug the broken “Adopt Me!” button so it doesn’t throw an error.  

4. **Application Tab:**  
   - Switch the theme from “light” to “dark” by editing Local Storage.  

---

## 🐱 The Cat API
- Base URL: `https://api.thecatapi.com/v1/images/search`  
- Query param for multiple cats: `?limit=6`  
- Docs: [https://thecatapi.com/](https://thecatapi.com/)  

**Hint:** You’ll need to fix the URL in `script.js` and replace the fake API key with a real one (you can create a free account).

---

## 🐾 Hints Mode
Feeling stuck?  
1. Open `script.js`.  
2. Change `const HINTS = false;` to `const HINTS = true;`.  
3. Reload the page and check the console for helpful hints.

---

## 🖥️ How to Run This Project

**No coding setup needed!**  
1. Download this project (or fork it on GitHub).  
2. Open `index.html` in your browser.  

**Optional:** Serve it with a local web server (good practice):  
- In VS Code: Install the **Live Server** extension and click "Go Live".  
- Or in a terminal:  
  ```bash
  python3 -m http.server
  ```  
  Then go to `http://localhost:8000`.

---

## Have Fun!
This is a safe playground. Break things on purpose, explore the tabs, and see what you can fix.
