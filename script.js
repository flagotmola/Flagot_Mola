// The site works fully without this file. It adds a light/dark switch,
// a copy-email button and the current year in the footer.

const root = document.documentElement;
const themeButton = document.getElementById("theme-toggle");
const deviceDark = window.matchMedia("(prefers-color-scheme: dark)");

function isDark() {
  return root.dataset.theme ? root.dataset.theme === "dark" : deviceDark.matches;
}

function labelThemeButton() {
  themeButton.textContent = isDark() ? "Light mode" : "Dark mode";
}

themeButton.hidden = false;
labelThemeButton();
deviceDark.addEventListener("change", labelThemeButton);

themeButton.addEventListener("click", () => {
  root.dataset.theme = isDark() ? "light" : "dark";
  labelThemeButton();
  try {
    localStorage.setItem("theme", root.dataset.theme);
  } catch (e) {
    // Storage is blocked: the choice still applies until the page is closed.
  }
});

const copyButton = document.getElementById("copy-email");
if (copyButton && navigator.clipboard) {
  copyButton.hidden = false;
  copyButton.setAttribute("aria-live", "polite");
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copyButton.dataset.email);
      copyButton.textContent = "Address copied";
    } catch (e) {
      copyButton.textContent = "Couldn’t copy. Select the address instead.";
    }
    setTimeout(() => { copyButton.textContent = "Copy address"; }, 2500);
  });
}

document.getElementById("year").textContent = new Date().getFullYear();
