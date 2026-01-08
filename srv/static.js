const cds = require("@sap/cds");
const express = require("express");
const path = require("path");

module.exports = async function () {
  const app = this.app || this;
  const buildPath = path.join(__dirname, "..", "app", "build");

  // Serve React build statically if present (production)
  app.use("/", express.static(buildPath));

  // Note: during local dev, use `npm run start` in `app/` to launch Vite dev server.
};
