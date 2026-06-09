const open1 = document.getElementById("cta_open1");
const open2 = document.getElementById("cta_open2");
const open3 = document.getElementById("cta_open3");
const open4 = document.getElementById("cta_open4");

const dialog1 = document.getElementById("dialog1");
const dialog2 = document.getElementById("dialog2");
const dialog3 = document.getElementById("dialog3");
const dialog4 = document.getElementById("dialog4");

open1.addEventListener("click", () => dialog1.showModal());
open2.addEventListener("click", () => dialog2.showModal());
open3.addEventListener("click", () => dialog3.showModal());
open4.addEventListener("click", () => dialog4.showModal());

document.querySelectorAll(".projekt_kort").forEach((kort, i) => {
  kort.addEventListener("click", (e) => {
    if (!e.target.closest("dialog")) {
      const dialogs = [dialog1, dialog2, dialog3, dialog4];
      dialogs[i].showModal();
    }
  });
});

[dialog1, dialog2, dialog3, dialog4].forEach(dialog => {
  dialog.addEventListener("click", (e) => {
    if (!dialog.querySelector("form").contains(e.target)) {
      dialog.close();
    }
  });
});
