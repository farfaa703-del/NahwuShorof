const ARABIC_RE =
  /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;

const MOJIBAKE_MARKERS = /[ÙØÃÂ]/;

const WINDOWS_1252_TO_BYTE: Record<number, number> = {
  0x20ac: 0x80, 0x201a: 0x82, 0x0192: 0x83, 0x201e: 0x84,
  0x2026: 0x85, 0x2020: 0x86, 0x2021: 0x87, 0x02c6: 0x88,
  0x2030: 0x89, 0x0160: 0x8a, 0x2039: 0x8b, 0x0152: 0x8c,
  0x017d: 0x8e, 0x2018: 0x91, 0x2019: 0x92, 0x201c: 0x93,
  0x201d: 0x94, 0x2022: 0x95, 0x2013: 0x96, 0x2014: 0x97,
  0x02dc: 0x98, 0x2122: 0x99, 0x0161: 0x9a, 0x203a: 0x9b,
  0x0153: 0x9c, 0x017e: 0x9e, 0x0178: 0x9f,
};

function decodeMojibakeRun(run: string): string {
  if (!MOJIBAKE_MARKERS.test(run)) return run;

  let candidate = run;

  // Two or three passes cover the common case where UTF-8 was decoded
  // incorrectly more than once.
  for (let pass = 0; pass < 3; pass += 1) {
    if (!MOJIBAKE_MARKERS.test(candidate)) break;

    try {
      const bytes: number[] = [];

      for (const character of candidate) {
        const code = character.codePointAt(0)!;
        const byte = WINDOWS_1252_TO_BYTE[code] ?? code;

        if (byte < 0 || byte > 255) return run;
        bytes.push(byte);
      }

      const decoded = new TextDecoder("utf-8", { fatal: true }).decode(
        new Uint8Array(bytes)
      );

      if (decoded === candidate) break;
      if (ARABIC_RE.test(decoded)) return decoded;
      if (!MOJIBAKE_MARKERS.test(decoded)) break;

      candidate = decoded;
    } catch {
      return run;
    }
  }

  return run;
}

/**
 * Repairs common UTF-8 text that was incorrectly decoded as Latin-1 or
 * Windows-1252. Proper Arabic and unrelated Unicode characters are preserved.
 * It only changes a run when the recovered result contains Arabic characters.
 */
export function repairMojibake(value: string): string {
  if (!MOJIBAKE_MARKERS.test(value)) return value;

  let output = "";
  let run = "";

  for (const character of value) {
    const code = character.codePointAt(0)!;
    const isWindows1252 =
      code <= 0xff || Object.prototype.hasOwnProperty.call(WINDOWS_1252_TO_BYTE, code);

    const isStandaloneNbsp = code === 0x00a0 && !run.endsWith("Â");

    if (isWindows1252 && !isStandaloneNbsp) {
      run += character;
    } else {
      output += decodeMojibakeRun(run);
      run = "";
      output += character;
    }
  }

  output += decodeMojibakeRun(run);
  return output;
}

export function containsArabic(value: string): boolean {
  return ARABIC_RE.test(repairMojibake(value));
}

/** Recursively repairs every string in data returned by Supabase. */
export function repairDatabaseText<T>(value: T): T {
  if (typeof value === "string") {
    return repairMojibake(value) as T;
  }

  if (Array.isArray(value)) {
    return value.map((item) => repairDatabaseText(item)) as T;
  }

  if (value && typeof value === "object") {
    const repaired = Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([key, item]) => [
        key,
        repairDatabaseText(item),
      ])
    );
    return repaired as T;
  }

  return value;
}
