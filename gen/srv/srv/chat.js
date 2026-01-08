const cds = require("@sap/cds");
const express = require("express");

module.exports = async function () {
  const app = this.app || this; // in CAP, `this` in bootstrap is the express app

  // Lightweight keyword-based responder. This endpoint is intentionally simple and
  // designed so an LLM or external skill-kit can be swapped in later.
  // Use express.json() middleware for parsing JSON payloads
  app.post("/chat/respond", express.json(), async (req, res) => {
    try {
      const msg =
        req.body && req.body.message ? req.body.message.toLowerCase() : "";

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
        if (msg.includes(key)) return res.json({ reply: mappings[key] });
      }

      // default fallback
      return res.json({
        reply:
          "Sorry, I don't have an answer for that yet. Try asking about onboarding, payroll or leave policy.",
      });
    } catch (err) {
      return res.status(500).json({ error: "internal server error" });
    }
  });

  // Expose health-check route for chatbot backend
  app.get("/chat/health", (req, res) => res.send({ status: "ok" }));
};
