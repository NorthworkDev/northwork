const applicationForm = document.getElementById("application-form");
const applicationStatus = document.getElementById("application-status");

applicationForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(applicationForm);
  const role = applicationForm.dataset.role;
  const fields = [
    ["Role", role],
    ["First Name", formData.get("firstName")],
    ["Last Name", formData.get("lastName")],
    ["Email", formData.get("email")],
    ["Country", formData.get("country")],
    ["Phone", formData.get("phone")],
    ["Location (City)", formData.get("city")]
  ];
  const body = fields.map(([label, value]) => `${label}: ${value || ""}`).join("\n");
  const query = new URLSearchParams({
    subject: `Career Application: ${role}`,
    body
  });

  applicationStatus.textContent = "Your email app should open with the application details. Send the email to complete your application.";
  window.location.href = `mailto:dickergol@gmail.com?${query.toString()}`;
});
