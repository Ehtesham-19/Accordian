let accordianItem = document.querySelectorAll(".accordian-item");
accordianItem.forEach((item) => {
  let title = item.querySelector(".accordian-title");
  let content = item.querySelector(".accordian-content");
  title.addEventListener("click", () => {
    for (let i = 0; i < accordianItem.length; i++) {
      if (accordianItem[i] != item) {
        accordianItem[i].classList.remove("active");
      } else {
        item.classList.toggle("active");
      }
    }
  });
});
