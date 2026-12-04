// close the menu on mobile after clicking a link
var menu = document.getElementById("menu");
var links = document.querySelectorAll("#menu a[href^='#']");

for (var i = 0; i < links.length; i++) {
  links[i].addEventListener("click", function () {
    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
}
