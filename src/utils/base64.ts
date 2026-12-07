// btoa is global on Hermes (RN >= 0.74) and the web. Chunked so large PDFs
// don't overflow String.fromCharCode's argument limit.
export function arrayBufferToBase64(buffer: ArrayBuffer): string {
    const bytes = new Uint8Array(buffer);
    let binary = "";
    for (let i = 0; i < bytes.length; i += 8192) {
        binary += String.fromCharCode(...bytes.subarray(i, i + 8192));
    }
    return btoa(binary);
}

// A value inlined into a <script> tag as a JS string literal: JSON-quoted,
// with "<" escaped so a "</script>" inside it can't close the tag.
export function scriptString(value: unknown): string {
    return JSON.stringify(String(value ?? "")).replace(/</g, "\\u003c");
}
