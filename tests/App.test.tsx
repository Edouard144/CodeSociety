import { act } from "react";
import { createRoot, hydrateRoot, type Root } from "react-dom/client";
import { renderToString } from "react-dom/server";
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

  it("hydrates the prerendered homepage and keeps the menu interactive", async () => {
    await act(async () => root.unmount());
    container.innerHTML = renderToString(<App />);
    expect(container.textContent).toContain("TUYUBAHE Edouard");
    expect(container.querySelector(".nav-join")?.getAttribute("href")).toBe(
      "https://discord.gg/AhUb9sYtF",
    );
    const onRecoverableError = vi.fn();
    await act(async () => {
      root = hydrateRoot(container, <App />, { onRecoverableError });
    });
    await act(async () =>
      container.querySelector<HTMLButtonElement>(".menu-toggle")!.click(),
    );
    expect(
      container.querySelector(".menu-toggle")?.getAttribute("aria-expanded"),
    ).toBe("true");
    expect(onRecoverableError).not.toHaveBeenCalled();
  });

  it("provides working section destinations and a direct Discord action", () => {
    const localLinks = Array.from(
      container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'),
    );
    for (const link of localLinks) {
      expect(
        container.querySelector(link.getAttribute("href")!),
      ).not.toBeNull();
    }
    for (const selector of [
      ".nav-join",
      ".hero-actions .magnetic-link",
      ".community-section .magnetic-link",
    ]) {
      const link = container.querySelector<HTMLAnchorElement>(selector)!;
      expect(link.getAttribute("href")).toBe("https://discord.gg/AhUb9sYtF");
      expect(link.textContent).toContain("Join our Discord");
    }
    expect(container.querySelector('a[href*="x.com"]')).toBeNull();
    expect(container.querySelector('a[href*="instagram.com"]')).toBeNull();
  });

  it("closes the mobile menu when Discord is selected", async () => {
    const button = container.querySelector<HTMLButtonElement>(".menu-toggle")!;
    await act(async () => button.click());
    const link = container.querySelector<HTMLAnchorElement>(".nav-join")!;
    link.addEventListener("click", (event) => event.preventDefault());
    await act(async () => link.click());
    expect(button.getAttribute("aria-expanded")).toBe("false");
  });

  it("tracks the current section for assistive technology", async () => {
    const sections =
      container.querySelectorAll<HTMLElement>("main section[id]");
    for (const section of sections) {
      vi.spyOn(section, "getBoundingClientRect").mockReturnValue({
        top: section.id === "home" || section.id === "about" ? -20 : 500,
      } as DOMRect);
    }
    vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
      callback(0);
      return 1;
    });
    await act(async () => window.dispatchEvent(new Event("scroll")));
    expect(
      container
        .querySelector('.nav a[aria-current="location"]')
        ?.getAttribute("href"),
    ).toBe("#about");
  });

  it("separates community guidance from software projects", async () => {
    await act(async () => root.unmount());
    vi.mocked(fetch).mockResolvedValueOnce({
      ok: true,
      json: async () => [
        {
          name: ".github",
          description: "Guidelines",
          html_url: "https://github.com/KodeSociety/.github",
          language: null,
          stargazers_count: 1,
        },
        {
          name: "example-tool",
          description: "A useful tool",
          html_url: "https://github.com/KodeSociety/example-tool",
          language: "TypeScript",
          stargazers_count: 0,
        },
        {
          name: "bad-link",
          description: "Wrong destination",
          html_url: "https://example.com/",
          language: null,
          stargazers_count: 0,
        },
      ],
    } as Response);
    root = createRoot(container);
    await act(async () => root.render(<App />));
    expect(container.querySelectorAll(".repo-card")).toHaveLength(1);
    expect(container.querySelector(".repo-card h3")?.textContent).toBe(
      "example-tool",
    );
    expect(
      container.querySelector(".contribution-guide")?.getAttribute("href"),
    ).toBe("https://github.com/KodeSociety/.github");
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
      "TUYUBAHE Edouard",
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
