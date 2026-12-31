export const REDACTED_VALUE = "[REDACTED]";

export type LogLevel = "debug" | "info" | "warn" | "error";

export interface LogEntry {
  timestamp: string;
  level: LogLevel;
  requestId: string;
  module: string;
  event: string;
  metadata?: Record<string, unknown>;
}

export interface LogOptions {
  requestId?: string;
  metadata?: Record<string, unknown>;
}

export interface Logger {
  debug: (event: string, options?: LogOptions) => LogEntry | null;
  info: (event: string, options?: LogOptions) => LogEntry | null;
  warn: (event: string, options?: LogOptions) => LogEntry | null;
  error: (event: string, options?: LogOptions) => LogEntry | null;
  child: (context: { requestId?: string; module?: string }) => Logger;
}

const LOG_LEVEL_PRIORITY: Record<LogLevel, number> = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40,
};

const SENSITIVE_KEY_TOKENS = [
  "password",
  "passwd",
  "senha",
  "token",
  "secret",
  "authorization",
  "cookie",
  "cpf",
  "cnpj",
  "apikey",
  "privatekey",
  "credential",
  "cvv",
  "cardnumber",
  "pan",
] as const;

const FORMATTED_CPF_PATTERN = /\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/g;
const AUTH_SCHEME_PATTERN = /\b(Bearer|Basic)\s+[A-Za-z0-9._~+/=-]+/gi;
const INLINE_SECRET_PAIR_PATTERN =
  /\b(password|passwd|senha|token|secret|authorization|cookie|cpf|api[_-]?key)\s*([=:])\s*([^\s;,&]+)/gi;

function normalizeKey(key: string): string {
  return key.toLowerCase().replace(/[^a-z0-9]/g, "");
}

export function isSensitiveKey(key: string): boolean {
  const normalized = normalizeKey(key);
  if (!normalized) {
    return false;
  }

  return SENSITIVE_KEY_TOKENS.some((token) => normalized.includes(token));
}

export function sanitizeLogString(value: string): string {
  return value
    .replace(AUTH_SCHEME_PATTERN, (_, scheme: string) => `${scheme} ${REDACTED_VALUE}`)
    .replace(FORMATTED_CPF_PATTERN, REDACTED_VALUE)
    .replace(
      INLINE_SECRET_PAIR_PATTERN,
      (_, field: string, separator: string) => `${field}${separator}${REDACTED_VALUE}`,
    );
}

function sanitizeInternal(value: unknown, seen: WeakSet<object>): unknown {
  if (value === null || value === undefined) {
    return value;
  }

  if (typeof value === "string") {
    return sanitizeLogString(value);
  }

  if (typeof value === "number" || typeof value === "boolean") {
    return value;
  }

  if (typeof value === "bigint") {
    return value.toString();
  }

  if (value instanceof Date) {
    return value.toISOString();
  }

  if (value instanceof Error) {
    if (seen.has(value)) {
      return "[Circular]";
    }
    seen.add(value);

    const serializedError: Record<string, unknown> = {
      name: value.name,
      message: sanitizeLogString(value.message),
    };

    const errorWithCode = value as Error & { code?: unknown };
    if (errorWithCode.code !== undefined) {
      serializedError.code = sanitizeInternal(errorWithCode.code, seen);
    }

    return serializedError;
  }

  if (typeof Headers !== "undefined" && value instanceof Headers) {
    const sanitizedHeaders: Record<string, unknown> = {};
    value.forEach((headerValue, headerKey) => {
      sanitizedHeaders[headerKey] = isSensitiveKey(headerKey)
        ? REDACTED_VALUE
        : sanitizeLogString(headerValue);
    });
    return sanitizedHeaders;
  }

  if (Array.isArray(value)) {
    if (seen.has(value)) {
      return "[Circular]";
    }
    seen.add(value);
    return value.map((item) => sanitizeInternal(item, seen));
  }

  if (value instanceof Map) {
    if (seen.has(value)) {
      return "[Circular]";
    }
    seen.add(value);
    const result: Record<string, unknown> = {};
    for (const [entryKey, entryValue] of value.entries()) {
      const stringKey = String(entryKey);
      result[stringKey] = isSensitiveKey(stringKey)
        ? REDACTED_VALUE
        : sanitizeInternal(entryValue, seen);
    }
    return result;
  }

  if (value instanceof Set) {
    if (seen.has(value)) {
      return "[Circular]";
    }
    seen.add(value);
    return Array.from(value).map((item) => sanitizeInternal(item, seen));
  }

  if (typeof value === "object") {
    if (seen.has(value)) {
      return "[Circular]";
    }
    seen.add(value);

    const sanitizedObject: Record<string, unknown> = {};
    for (const [key, nestedValue] of Object.entries(value as Record<string, unknown>)) {
      sanitizedObject[key] = isSensitiveKey(key)
        ? REDACTED_VALUE
        : sanitizeInternal(nestedValue, seen);
    }
    return sanitizedObject;
  }

  return String(value);
}

export function sanitizeLogData<T>(value: T): unknown {
  return sanitizeInternal(value, new WeakSet<object>());
}

function resolveConfiguredLogLevel(): LogLevel {
  const configured = process.env.LOG_LEVEL?.toLowerCase();
  if (
    configured === "debug" ||
    configured === "info" ||
    configured === "warn" ||
    configured === "error"
  ) {
    return configured;
  }
  return "info";
}

function shouldEmit(level: LogLevel): boolean {
  return LOG_LEVEL_PRIORITY[level] >= LOG_LEVEL_PRIORITY[resolveConfiguredLogLevel()];
}

export function formatLogEntry(params: {
  level: LogLevel;
  module: string;
  event: string;
  requestId?: string;
  metadata?: Record<string, unknown>;
  timestamp?: string;
}): LogEntry {
  const entry: LogEntry = {
    timestamp: params.timestamp ?? new Date().toISOString(),
    level: params.level,
    requestId: params.requestId?.trim() || "system",
    module: params.module,
    event: sanitizeLogString(params.event),
  };

  if (params.metadata && Object.keys(params.metadata).length > 0) {
    entry.metadata = sanitizeLogData(params.metadata) as Record<string, unknown>;
  }

  return entry;
}

function writeLogEntry(entry: LogEntry): void {
  const serialized = JSON.stringify(entry);
  switch (entry.level) {
    case "error":
      console.error(serialized);
      break;
    case "warn":
      console.warn(serialized);
      break;
    case "debug":
      console.debug(serialized);
      break;
    default:
      console.info(serialized);
      break;
  }
}

export function createLogger(
  moduleName: string,
  defaultContext?: { requestId?: string },
): Logger {
  const emit = (level: LogLevel, event: string, options?: LogOptions): LogEntry | null => {
    if (!shouldEmit(level)) {
      return null;
    }

    const entry = formatLogEntry({
      level,
      module: moduleName,
      event,
      requestId: options?.requestId ?? defaultContext?.requestId,
      metadata: options?.metadata,
    });

    writeLogEntry(entry);
    return entry;
  };

  return {
    debug: (event, options) => emit("debug", event, options),
    info: (event, options) => emit("info", event, options),
    warn: (event, options) => emit("warn", event, options),
    error: (event, options) => emit("error", event, options),
    child: (context) =>
      createLogger(context.module ?? moduleName, {
        requestId: context.requestId ?? defaultContext?.requestId,
      }),
  };
}

export const logger = createLogger("app");
