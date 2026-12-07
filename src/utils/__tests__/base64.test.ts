import { arrayBufferToBase64, scriptString } from "../base64";

test("arrayBufferToBase64 matches Buffer's encoding, including padding", () => {
    for (const s of ["", "a", "ab", "abc", "x".repeat(20000)]) {
        const bytes = new TextEncoder().encode(s);
        expect(arrayBufferToBase64(bytes.buffer)).toBe(
            Buffer.from(s).toString("base64"),
        );
    }
});

test("scriptString can't break out of an inline <script>", () => {
    const evil = `";alert(1)//</script><script>alert(2)</script>`;
    const literal = scriptString(evil);
    expect(literal).not.toContain("</script");
    // eslint-disable-next-line no-eval
    expect(eval(literal)).toBe(evil);
});
