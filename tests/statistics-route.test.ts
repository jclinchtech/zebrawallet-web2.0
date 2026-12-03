import { describe, expect, it, vi } from "vitest";
import { GET } from "@/app/api/statistics/stream/route";

describe("retired statistics stream", () => {
  it("does not make upstream requests", async () => {
    const fetcher = vi.spyOn(globalThis, "fetch");
    const response = await GET();
    expect(response.status).toBe(410);
    expect(fetcher).not.toHaveBeenCalled();
    fetcher.mockRestore();
  });
});
