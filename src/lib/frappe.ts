export const DIAGNOSTIC_SECTORS = [
  "Salud",
  "Estética",
  "Servicios especializados",
  "Otro",
] as const;

export type DiagnosticSector = (typeof DIAGNOSTIC_SECTORS)[number];

export const DIAGNOSTIC_LEVELS = ["No lo tengo", "A mano", "Automatizado"] as const;

export type DiagnosticLevel = (typeof DIAGNOSTIC_LEVELS)[number];

export const DIAGNOSTIC_DIMENSIONS = [
  "captar",
  "convertir",
  "gestionar",
  "fidelizar",
] as const;

export type DiagnosticDimensionKey = (typeof DIAGNOSTIC_DIMENSIONS)[number];

export const DIAGNOSTIC_SLUG = "diagnostico-crecimiento";

export type UtmParams = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
};

export type DiagnosticAnswers = {
  sector: DiagnosticSector;
  captar: DiagnosticLevel;
  convertir: DiagnosticLevel;
  gestionar: DiagnosticLevel;
  fidelizar: DiagnosticLevel;
  full_name: string;
  email: string;
  whatsapp: string;
  company: string;
  privacy_consent: boolean;
  diagnostic_score: number;
  diagnostic_level: string;
  recommendation_key: string;
  primary_goal: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  page_path: string;
};

export type DiagnosticPayload = {
  slug: string;
  answers: DiagnosticAnswers;
  /** Campo honeypot: debe viajar vacío. */
  website: string;
  turnstile_token?: string;
};

export type DiagnosticSuccess = {
  ok: true;
  message: string;
  mock?: boolean;
};

export type DiagnosticErrorCode =
  | "validation"
  | "network"
  | "server"
  | "rate_limit"
  | "timeout"
  | "config";

export class DiagnosticError extends Error {
  readonly code: DiagnosticErrorCode;
  readonly status?: number;

  constructor(message: string, code: DiagnosticErrorCode, status?: number) {
    super(message);
    this.name = "DiagnosticError";
    this.code = code;
    this.status = status;
  }
}

export type SubmitDiagnosticOptions = {
  endpoint?: string;
  fetchImpl?: typeof fetch;
  signal?: AbortSignal;
  /** Pausa del modo demo local para que el estado de carga sea perceptible. */
  mockDelayMs?: number;
};

const HTML_TAG_RE = /<[^>]*>/g;

function safeText(value: unknown, maxLength = 280): string {
  if (typeof value !== "string") return "";
  return value.replace(HTML_TAG_RE, " ").replace(/\s+/g, " ").trim().slice(0, maxLength);
}

function parseServerMessages(value: unknown): string[] {
  if (typeof value !== "string" || !value.trim()) return [];
  try {
    const parsed: unknown = JSON.parse(value);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((item) => {
        if (typeof item === "string") {
          try {
            const inner: unknown = JSON.parse(item);
            if (inner && typeof inner === "object" && "message" in inner) {
              return safeText((inner as { message?: unknown }).message);
            }
          } catch {
            return safeText(item);
          }
        }
        if (item && typeof item === "object" && "message" in item) {
          return safeText((item as { message?: unknown }).message);
        }
        return "";
      })
      .filter(Boolean);
  } catch {
    return [];
  }
}

function extractFrappeError(data: unknown): string | null {
  if (!data || typeof data !== "object") return null;
  const record = data as Record<string, unknown>;

  const serverMessages = parseServerMessages(record._server_messages);
  if (serverMessages.length) return serverMessages.join(" ");

  // Solo se expone el mensaje final de una ValidationError explícita de Frappe;
  // errores internos, stack traces u otras excepciones no llegan al usuario.
  if (typeof record.exception === "string" && record.exception.trim()) {
    const lines = record.exception.trim().split(/\r?\n/);
    const lastLine = lines[lines.length - 1]?.trim() ?? "";
    const match = lastLine.match(/^(?:frappe\.exceptions\.)?ValidationError:\s*(.+)$/);
    if (match?.[1]) return safeText(match[1]);
  }

  if (typeof record.exc_type === "string" && record.exc_type.trim()) {
    return "No pudimos procesar la solicitud. Revisa los datos e inténtalo de nuevo.";
  }

  return null;
}

function responseMessage(data: unknown): string | null {
  if (!data || typeof data !== "object") return null;
  const message = (data as { message?: unknown }).message;
  if (typeof message === "string" && message.trim()) return safeText(message, 500);
  if (message && typeof message === "object" && "message" in message) {
    const inner = safeText((message as { message?: unknown }).message, 500);
    if (inner) return inner;
  }
  return null;
}

export function readUtmParams(search = ""): UtmParams {
  const params = new URLSearchParams(search);
  const read = (key: keyof UtmParams): string | undefined => {
    const value = params.get(key)?.trim();
    return value ? value.slice(0, 140) : undefined;
  };
  return {
    utm_source: read("utm_source"),
    utm_medium: read("utm_medium"),
    utm_campaign: read("utm_campaign"),
  };
}

/**
 * Envía el diagnóstico al endpoint REST de Frappe.
 *
 * - Si no hay endpoint configurado, entra explícitamente en modo demo local
 *   (no realiza red) para permitir revisar la experiencia sin backend.
 * - Los errores se traducen a mensajes seguros en español, sin exponer stack
 *   traces ni detalles internos del servidor.
 */
export async function submitDiagnostic(
  payload: DiagnosticPayload,
  options: SubmitDiagnosticOptions = {},
): Promise<DiagnosticSuccess> {
  const endpoint = (options.endpoint ?? "").trim();

  if (!endpoint) {
    console.info(
      "[Trazo] Modo demo local: PUBLIC_FRAPPE_API_ENDPOINT no está configurado; el diagnóstico se simula localmente.",
    );
    await new Promise<void>((resolve, reject) => {
      const timer = setTimeout(resolve, options.mockDelayMs ?? 650);
      options.signal?.addEventListener(
        "abort",
        () => {
          clearTimeout(timer);
          reject(new DiagnosticError("La solicitud tardó demasiado. Inténtalo de nuevo.", "timeout"));
        },
        { once: true },
      );
    });
    return {
      ok: true,
      mock: true,
      message: "Recibimos tu diagnóstico (modo demo local).",
    };
  }

  let response: Response;
  try {
    const fetchImpl = options.fetchImpl ?? fetch;
    response = await fetchImpl(endpoint, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      credentials: "omit",
      signal: options.signal,
    });
  } catch (error) {
    if (error instanceof DiagnosticError) throw error;
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new DiagnosticError(
        "La solicitud tardó demasiado. Revisa tu conexión e inténtalo de nuevo.",
        "timeout",
      );
    }
    throw new DiagnosticError(
      "No pudimos conectar con el formulario. Revisa tu conexión o escríbenos directamente.",
      "network",
    );
  }

  let data: unknown = null;
  const contentType = response.headers.get("content-type") ?? "";
  if (contentType.includes("json")) {
    try {
      data = await response.json();
    } catch {
      data = null;
    }
  }

  if (!response.ok) {
    const serverMessage = extractFrappeError(data);
    if (response.status === 429) {
      throw new DiagnosticError(
        "Recibimos demasiadas solicitudes en poco tiempo. Espera un momento o inténtalo de nuevo.",
        "rate_limit",
        response.status,
      );
    }
    if (response.status >= 500) {
      throw new DiagnosticError(
        "El servicio no respondió correctamente. Inténtalo de nuevo en unos minutos o escríbenos directamente.",
        "server",
        response.status,
      );
    }
    throw new DiagnosticError(
      serverMessage || "No pudimos enviar el diagnóstico. Revisa los campos e inténtalo de nuevo.",
      "validation",
      response.status,
    );
  }

  const returnedError = extractFrappeError(data);
  if (returnedError) {
    throw new DiagnosticError(returnedError, "validation", response.status);
  }

  return {
    ok: true,
    message:
      responseMessage(data) ||
      "Recibimos tu diagnóstico. Te contactaremos para compartirte el siguiente paso.",
  };
}
