const form = document.getElementById("contactForm");

if (form) {
  const statusEl = form.querySelector(".contact-form__status");
  const submitBtn = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const actionUrl = form.getAttribute("action");
    if (!actionUrl || actionUrl.includes("ВАШ_ID")) {
      if (statusEl) {
        statusEl.textContent =
          "Форма ещё не подключена к приёмнику заявок — напишите напрямую в Telegram.";
      }
      return;
    }

    const formData = new FormData(form);

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Отправка...";
    }
    if (statusEl) {
      statusEl.textContent = "";
    }

    try {
      const response = await fetch(actionUrl, {
        method: form.method || "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        form.reset();
        if (statusEl) {
          statusEl.textContent =
            "Заявка отправлена! Отвечу в ближайшее время.";
        }
      } else {
        throw new Error("Ошибка ответа сервера");
      }
    } catch (error) {
      if (statusEl) {
        statusEl.textContent =
          "Не удалось отправить заявку. Напишите в Telegram @fertjdv или на почту.";
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Отправить заявку";
      }
    }
  });
}