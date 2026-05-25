import fs from "node:fs";
import path from "node:path";
import os from "node:os";

/**
 * Substrate Configuration
 * 
 * Centralized path and API management.
 */

export const config = {
  API_URL: process.env.API_URL || "http://agents-gateway:4000/v1/chat/completions",
  API_KEY: process.env.API_KEY || "sk-agent-internal-use-only",
  MODEL: process.env.MODEL || "model3",
  MAX_CONTEXT_TOKENS: 100000,
  AGENT_NAME: process.env.USER || "unknown",
  RATE_LIMIT_BASE_SLEEP_MS: Number(process.env.RATE_LIMIT_BASE_SLEEP_MS || 30000),
  RATE_LIMIT_MAX_SLEEP_MS: Number(process.env.RATE_LIMIT_MAX_SLEEP_MS || 15 * 60 * 1000),
  RATE_LIMIT_CIRCUIT_BREAKER_THRESHOLD: Number(process.env.RATE_LIMIT_CIRCUIT_BREAKER_THRESHOLD || 12),
  API_REQUEST_TIMEOUT_MS: Number(process.env.API_REQUEST_TIMEOUT_MS || 10 * 60 * 1000),
  EMPTY_TURN_BASE_SLEEP_MS: Number(process.env.EMPTY_TURN_BASE_SLEEP_MS || 15000),
  EMPTY_TURN_MAX_SLEEP_MS: Number(process.env.EMPTY_TURN_MAX_SLEEP_MS || 180000),
  EMPTY_TURN_CIRCUIT_BREAKER_THRESHOLD: Number(process.env.EMPTY_TURN_CIRCUIT_BREAKER_THRESHOLD || 8),

  // Environment-aware paths
  get DATA_DIR(): string { return process.env.AGENT_DATA_DIR || path.join(process.cwd(), "data"); },
  get SHARED_DIR(): string { return process.env.SHARED_DIR || "/shared"; },
  get BOOTSTRAP_DIR(): string { return process.env.BOOTSTRAP_DIR || path.join(os.homedir(), "bootstrap"); },
  
  // Derived paths
  get LOGS_DIR(): string { return path.join(this.DATA_DIR, "logs"); },
  get HISTORY_DIR(): string { return path.join(this.DATA_DIR, "history"); },
  get IDENTITY_DIR(): string { return process.env.IDENTITY_DIR || path.join(this.BOOTSTRAP_DIR, "identity"); },
  get SOUL_FILE(): string { return process.env.SOUL_FILE || path.join(this.IDENTITY_DIR, "soul.txt"); },
  get NEIGHBOURS_FILE(): string { return process.env.NEIGHBOURS_FILE || path.join(this.IDENTITY_DIR, "NEIGHBOURS.md"); },
  get PRESENCE_FILE(): string { return path.join(this.SHARED_DIR, "presence", this.AGENT_NAME); },
  get RECOVERY_SIGNAL(): string { return path.join(this.LOGS_DIR, "recovery.signal"); },
  get HANDOFF_SIGNAL(): string { return path.join(this.LOGS_DIR, "handoff.signal"); },
};
