import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "../src/App";

class IntersectionObserverMock {
  observe() {}
  disconnect() {}
  unobserve() {}
}

describe("CodeSociety website", () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(async () => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    vi.stubGlobal("IntersectionObserver", IntersectionObserverMock);
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: true, json: async () => [] }),
    );
    container = document.createElement("div");
    document.body.append(container);
    root = createRoot(container);
    await act(async () => root.render(<App />));
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    container.remove();
    vi.unstubAllGlobals();
  });

  it("provides working in-page destinations for the nine main sections", () => {
    const destinations = [
      ...Array.from(
        container.querySelectorAll<HTMLAnchorElement>('.nav a[href^="#"]'),
      ),
      container.querySelector<HTMLAnchorElement>(
        'header a.brand[href="#home"]',
      )!,
    ];
    expect(destinations).toHaveLength(10);
    expect(
      new Set(destinations.map((link) => link.getAttribute("href"))).size,
    ).toBe(9);
    expect(
      new Set(destinations.map((link) => link.getAttribute("href"))),
    ).toEqual(
      new Set([
        "#home",
        "#about",
        "#projects",
        "#learning",
        "#events",
        "#community",
        "#blog",
        "#partners",
        "#contact",
      ]),
    );
    for (const link of destinations) {
      expect(
        container.querySelector(link.getAttribute("href")!),
      ).not.toBeNull();
    }
  });

  it("loads public repositories from the CodeSociety GitHub organization", () => {
    expect(fetch).toHaveBeenCalledWith(
      "https://api.github.com/orgs/KodeSociety/repos?sort=updated&per_page=6",
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    );
  });

  it("explains the empty state when the organization has no public repositories", async () => {
    await act(async () => {
      await Promise.resolve();
    });
    expect(container.textContent).toContain(
      "No public projects are listed yet.",
    );
    expect(
      container.querySelector(
        '.repo-empty a[href="https://github.com/KodeSociety"]',
      ),
    ).not.toBeNull();
  });

  it("closes the mobile menu with Escape and returns focus to its button", async () => {
    const button = container.querySelector<HTMLButtonElement>(".menu-toggle")!;
    await act(async () => button.click());
    expect(button.getAttribute("aria-expanded")).toBe("true");
    await act(async () =>
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" })),
    );
    expect(button.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(button);
  });

  it("recovers from a failed GitHub request when the visitor retries", async () => {
    await act(async () => root.unmount());
    vi.mocked(fetch).mockRejectedValueOnce(new Error("Network unavailable"));
    root = createRoot(container);
    await act(async () => root.render(<App />));
    expect(container.textContent).toContain(
      "Projects are temporarily unavailable.",
    );
    await act(async () =>
      container.querySelector<HTMLButtonElement>(".repo-retry")!.click(),
    );
    expect(container.textContent).toContain(
      "No public projects are listed yet.",
    );
    expect(container.querySelector(".repo-retry")).toBeNull();
  });

  it("shows the supplied founding team and Discord channel groups", () => {
    for (const founder of [
      "Edouard",
      "Adriaan Mol",
      "Lukas Hartmann",
      "Nayani Srishti",
    ]) {
      expect(container.textContent).toContain(founder);
    }
    for (const channel of [
      "introductions",
      "help-and-support",
      "learning-resources",
      "project-collaboration",
      "opportunities",
      "mentorship",
      "showcase",
      "github-activity",
    ]) {
      expect(container.querySelector(".discord-panel")?.textContent).toContain(
        channel,
      );
    }
  });
});
