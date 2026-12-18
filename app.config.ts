import type { CliOptions } from "dt-app";

/**
 * Satellite Ops
 * The environment URL is read from DT_APP_ENVIRONMENT_URL
 * (set in the shell or in the GitHub "poc" environment).
 */
const config: CliOptions = {
  environmentUrl: process.env.DT_APP_ENVIRONMENT_URL ?? "",
  app: {
    name: "Satellite Ops",
    version: "0.5.0",
    description: "3D mission control for NMS satellite terminals, with demo and live modes",
    id: "my.satellite.ops",
    scopes: [
      { name: "storage:metrics:read", comment: "Terminal, chassis and host metrics" },
      { name: "storage:buckets:read", comment: "Read Grail buckets" },
      { name: "storage:events:read", comment: "Davis problems for server health" },
      { name: "storage:entities:read", comment: "Host names via entityName()" },
      { name: "storage:smartscape:read", comment: "smartscapeNodes for server health" },
      { name: "storage:files:read", comment: "Terminal coordinates lookup table" },
      { name: "storage:logs:read", comment: "Default template scope" },
    ],
  },
};

module.exports = config;
