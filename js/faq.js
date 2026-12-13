document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll(".faq__item");

  const setAnswerState = (item, open) => {
    const button = item.querySelector(".faq__question");
    const answer = item.querySelector(".faq__answer");
    if (!button || !answer) return;

    button.setAttribute("aria-expanded", String(open));

    if (open) {
      item.classList.add("is-open");
      answer.style.maxHeight = `${answer.scrollHeight}px`;
    } else {
      answer.style.maxHeight = `${answer.scrollHeight}px`;
      requestAnimationFrame(() => {
        item.classList.remove("is-open");
        answer.style.maxHeight = "0px";
      });
    }
  };

  items.forEach((item) => {
    const button = item.querySelector(".faq__question");
    const answer = item.querySelector(".faq__answer");
    if (!button || !answer) return;

    if (item.classList.contains("is-open")) {
      answer.style.maxHeight = `${answer.scrollHeight}px`;
    }

    button.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");
      setAnswerState(item, !isOpen);
    });
  });

  window.addEventListener("resize", () => {
    items.forEach((item) => {
      if (item.classList.contains("is-open")) {
        const answer = item.querySelector(".faq__answer");
        if (answer) {
          answer.style.maxHeight = `${answer.scrollHeight}px`;
        }
      }
    });
  });
});