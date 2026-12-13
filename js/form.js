document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const statusEl = form.querySelector(".contact-form__status");
  const submitBtn = form.querySelector('button[type="submit"]');

  const setStatus = (text, state) => {
    if (!statusEl) return;
    statusEl.textContent = text;
    statusEl.dataset.state = state || "";
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const nameInput = form.querySelector('[name="name"]');
    const contactInput = form.querySelector('[name="contact"]');
    const messageInput = form.querySelector('[name="message"]');

    const name = nameInput ? nameInput.value.trim() : "";
    const contact = contactInput ? contactInput.value.trim() : "";
    const message = messageInput ? messageInput.value.trim() : "";

    if (!name || !contact) {
      setStatus("Заполните имя и контакт для связи (Telegram или телефон).", "error");
      return;
    }

    const endpoint = form.getAttribute("action") || "https://formspree.io/f/xqpbprnd";
    const originalBtnText = submitBtn ? submitBtn.textContent : "";

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Отправляю...";
    }
    setStatus("Отправляю заявку...", "loading");

    try {
      const formData = new FormData(form);
      formData.set("name", name);
      formData.set("contact", contact);
      formData.set("message", message);

      const response = await fetch(endpoint, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        form.reset();
        setStatus(
          "Заявка отправлена! Отвечу в ближайшее время — или напишите напрямую в Telegram @fertjdv.",
          "success"
        );
      } else {
        const data = await response.json().catch(() => ({}));
        const errorText =
          Array.isArray(data.errors) && data.errors.length
            ? data.errors.map((item) => item.message).join(", ")
            : "Не удалось отправить заявку. Попробуйте ещё раз или напишите в Telegram @fertjdv.";
        setStatus(errorText, "error");
      }
    } catch (error) {
      setStatus(
        "Ошибка сети при отправке. Проверьте интернет или напишите напрямую в Telegram @fertjdv.",
        "error"
      );
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText || "Отправить заявку";
      }
    }
  });
});