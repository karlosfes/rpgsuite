// Spindle sandboxes cannot use native alert/confirm/prompt. Keep the answer
// inside the frame and resolve cancellation (including Android Back) safely.
function ask(kind, message, initial = "") {
  return new Promise((resolve) => {
    const dialog = document.createElement("dialog");
    dialog.className = "suite-sheet";
    const title = document.createElement("label");
    title.textContent = String(message);
    dialog.append(title);
    const input = document.createElement("input");
    if (kind === "prompt") {
      input.value = initial ?? "";
      title.append(input);
      input.autofocus = true;
      input.onkeydown = (e) => {
        if (e.key === "Enter" && !e.isComposing) dialog.close("ok");
      };
    }
    const actions = document.createElement("div");
    actions.className = "suite-actions";
    for (const action of kind === "alert" ? ["OK"] : ["Cancel", "OK"]) {
      const b = document.createElement("button");
      b.textContent = action;
      b.onclick = () => dialog.close(action.toLowerCase());
      actions.append(b);
    }
    dialog.append(actions);
    dialog.onclose = () => {
      const yes = dialog.returnValue === "ok";
      dialog.remove();
      resolve(kind === "prompt" ? (yes ? input.value : null) : yes);
    };
    document.body.append(dialog);
    dialog.showModal();
  });
}
export function installControls() {
  window.suiteDialog = Object.fromEntries(
    ["prompt", "confirm", "alert"].map((k) => [
      k,
      (...args) => ask(k, ...args),
    ]),
  );
  const sheet = document.getElementById("suite-tools");
  const grid = sheet.querySelector(".suite-actions");
  const tools = document.getElementById("suite-open");
  tools.onclick = () => {
    grid.replaceChildren();
    const items = document.querySelectorAll(
      "#rpg-buttons-container > [data-rpgd]",
    );
    for (const item of items) {
      if (getComputedStyle(item).display === "none") continue;
      const button = document.createElement("button");
      const name = item.querySelector(".rpg-dock-name")?.textContent.trim();
      button.textContent = name || item.title || item.id;
      button.onclick = (event) => {
        event.stopPropagation();
        sheet.close();
        document
          .querySelectorAll("#rpg-inventory-modal,#rpg-quest-modal")
          .forEach((m) => m.classList.remove("visible"));
        item.click();
      };
      grid.append(button);
    }
    sheet.showModal();
  };
  sheet.querySelector(".suite-close").onclick = () => sheet.close();
}
