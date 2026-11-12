export const actions = {
  saveUser: (event, matchElement) => {
    const form = document.getElementById("userForm");
    const name = form?.querySelector("#userName")?.value.trim();
    const email = form?.querySelector("#userEmail")?.value.trim();
    const dept = form?.querySelector("#departmentSelect")?.value;
    const logBox = document.getElementById("form-log");

    if (!name || !email) {
      if (logBox) {
        logBox.innerHTML = `<strong>[Validation Alert]</strong> <span class="text-danger fw-bold">Please provide both Name and Email address.</span>`;
      }
      return;
    }

    if (logBox) {
      logBox.innerHTML = `<strong>[User Saved]</strong> <span class="text-success fw-bold">Created profile for "${name}" (${email}) &bull; [${dept}]</span>`;
    }
  },

  resetForm: (event, matchElement) => {
    const form = document.getElementById("userForm");
    if (form) form.reset();
    const logBox = document.getElementById("form-log");
    if (logBox) {
      logBox.innerHTML = `<strong>[Form Reset]</strong> <span class="text-warning fw-bold">Form inputs have been cleared.</span>`;
    }
  },

  departmentChanged: (event, matchElement) => {
    const dept = matchElement.value;
    const logBox = document.getElementById("form-log");
    if (logBox) {
      logBox.innerHTML = `<strong>[Dropdown Change]</strong> Department switched to: <span class="text-info fw-bold">${dept}</span>`;
    }
  }
};

export default actions;

