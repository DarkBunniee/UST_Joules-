const cds = require("@sap/cds");

module.exports = cds.service.impl(async function () {
  const { Employees } = this.entities;

  // Robust UUID generator: prefer cds.utils.uuid(), fallback to Node's crypto.randomUUID()
  const { randomUUID } = require("crypto");
  function makeId() {
    if (cds.utils && typeof cds.utils.uuid === "function")
      return cds.utils.uuid();
    if (typeof randomUUID === "function") return randomUUID();
    return undefined;
  }

  // Reusable simple email validator
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Before CREATE: set ID, validate unique employeeId, email format, default status
  this.before("CREATE", "Employees", async (req) => {
    const data = req.data;

    // Ensure ID is set for UUID primary key across databases
    if (!data.ID) data.ID = makeId();

    // Ensure employeeId uniqueness
    if (data.employeeId) {
      const existing = await SELECT.one
        .from(Employees)
        .where({ employeeId: data.employeeId });
      if (existing) {
        req.error(409, `employeeId '${data.employeeId}' already exists`);
      }
    }

    // Basic email validation
    if (data.email && !emailRegex.test(data.email)) {
      req.error(400, `'${data.email}' is not a valid email`);
    }

    // Default status
    if (!data.status) data.status = "Active";
  });

  // Before UPDATE: validate unique employeeId when it's modified and email format
  this.before("UPDATE", "Employees", async (req) => {
    const data = req.data;
    // Determine the key ID for the UPDATE (supports OData param object or raw value)
    let keyId;
    if (req.params && req.params.length) {
      const k = req.params[0];
      keyId = k && (k.ID || k.id || k);
    }

    if (data.employeeId) {
      const existing = await SELECT.one
        .from(Employees)
        .where({ employeeId: data.employeeId });
      // If we found a different record with the same employeeId, it's a conflict
      if (existing && existing.ID !== keyId) {
        req.error(409, `employeeId '${data.employeeId}' already exists`);
      }
    }

    if (data.email && !emailRegex.test(data.email)) {
      req.error(400, `'${data.email}' is not a valid email`);
    }
  });

  // Action handler: respond (exposed via OData action) - simple mapping for quick responses
  this.on("respond", async (req) => {
    const msg = req.data && req.data.msg ? req.data.msg.toLowerCase() : "";

    const mappings = {
      "leave policy":
        "Our leave policy includes annual leave, sick leave and special leave. See /help/leave for details.",
      payroll:
        "Payroll runs monthly. For payroll-related queries please contact payroll@ust.com or see /help/payroll.",
      onboarding:
        "Onboarding process includes paperwork, system access, and orientation. Check /help/onboarding to get started.",
      "employee benefits":
        "Employee benefits include health insurance, pension, and wellness programs. Visit /help/benefits.",
    };

    for (const key of Object.keys(mappings)) {
      if (msg.includes(key)) return mappings[key];
    }

    // graceful fallback
    return "I'm sorry, I don't have an exact answer for that yet. Please contact HR or try a different question.";
  });
});
