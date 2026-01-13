// modal.js
export class Modal {
  constructor({ openBtnId, modalId, closeBtnId, submitBtnId, inputIds, onSubmit }) {
    this.modal = document.getElementById(modalId);
    this.openBtn = document.getElementById(openBtnId);
    this.closeBtn = document.getElementById(closeBtnId);
    this.submitBtn = document.getElementById(submitBtnId);
    this.inputIds = inputIds;
    this.onSubmit = onSubmit; // callback function when submit
    this.init();
  }

  init() {
    // Open modal
    console.log(this.openBtn);
    if(this.openBtn == null){
      return;
    }
    this.openBtn.addEventListener("click", () => this.open());

    // Close modal
    this.closeBtn.addEventListener("click", () => this.close());

    // Close if clicked outside
    this.modal.addEventListener("click", (e) => {
      if (e.target === this.modal) this.close();
    });


    // Handle submit
    this.submitBtn.addEventListener("click", () => this.submit());
  }

  open() {
    this.modal.style.display = "block";
  }

  close() {
    this.modal.style.display = "none";
  }

submit() {
    if (this.modal.style.display !== "block") return;

  const data = {};
  let hasEmpty = false;

  this.inputIds.forEach(id => {
    const input = this.modal.querySelector(`#${id}`);
    if (!input) return;

    const value = input.value.trim();
    if (!value) hasEmpty = true;

    data[id] = value;
  });

  if (hasEmpty) {
    alert("Please fill in all fields before submitting!");
    return;
  }

  this.onSubmit?.(data);
  this.resetInputs();
  this.close();
}

resetInputs() {
  this.inputIds.forEach(id => {
    const input = this.modal.querySelector(`#${id}`);
    if (input) input.value = "";
  });
}

}
