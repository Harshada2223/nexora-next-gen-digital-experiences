import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { NexoraProvider } from "@/context/NexoraContext";
import { Navbar } from "@/components/layout/Navbar";
import HomePage from "@/app/page";
import OnboardingPage from "@/app/onboarding/page";
import StudioPage from "@/app/studio/page";
import AccessibilityPage from "@/app/accessibility/page";

async function renderWithProvider(ui: React.ReactElement) {
  const result = render(<NexoraProvider>{ui}</NexoraProvider>);
  await waitFor(() => {
    expect(global.fetch).toHaveBeenCalled();
  });
  return result;
}

describe("NEXORA Interactive UI & Accessibility Components", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.dataset.theme = "dark";
    document.documentElement.dataset.layout = "card";
    document.documentElement.dataset.contrast = "standard";

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ source: "demo-store" }),
    }) as unknown as typeof fetch;
  });

  it("renders Navbar with accessible navigation links and theme toggle", async () => {
    await renderWithProvider(<Navbar />);
    expect(
      screen.getByRole("navigation", { name: "Primary Navigation" })
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Studio" })).toHaveAttribute(
      "href",
      "/studio"
    );

    const toggleBtn = screen.getByRole("button", {
      name: /switch to light theme/i,
    });
    fireEvent.click(toggleBtn);
    expect(document.documentElement.dataset.theme).toBe("light");
  });

  it("renders HomePage hero and applies live Neural Canvas persona switches", async () => {
    await renderWithProvider(<HomePage />);
    expect(
      screen.getByText(/One Platform\. Infinite Personalized Experiences\./i)
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Accessibility Max/i }));
    expect(document.documentElement.dataset.contrast).toBe("high");
    expect(document.documentElement.dataset.layout).toBe("simplified");
    expect(document.documentElement.dataset.motion).toBe("reduced");
  });

  it("validates OnboardingPage name input and progresses through steps", async () => {
    await renderWithProvider(<OnboardingPage />);
    const nameInput = screen.getByLabelText(/Your Name \*/i);
    fireEvent.change(nameInput, { target: { value: "   " } });
    fireEvent.click(screen.getByRole("button", { name: /Continue/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(
      /Please enter your name/i
    );

    fireEvent.change(nameInput, { target: { value: "Maya" } });
    fireEvent.click(screen.getByRole("button", { name: /Continue/i }));
    expect(
      screen.getByText(/2\. Core Interests & Focus Domains/i)
    ).toBeInTheDocument();
  });

  it("mutates global DOM tokens immediately from StudioPage", async () => {
    await renderWithProvider(<StudioPage />);
    fireEvent.click(screen.getByRole("button", { name: /Light Minimal/i }));
    expect(document.documentElement.dataset.theme).toBe("light");

    fireEvent.click(screen.getByRole("button", { name: /^compact$/i }));
    expect(document.documentElement.dataset.layout).toBe("compact");
  });

  it("supports ARIA live announcement testing on AccessibilityPage", async () => {
    await renderWithProvider(<AccessibilityPage />);
    fireEvent.click(
      screen.getByRole("button", { name: /Trigger Announcement/i })
    );
    expect(
      screen.getByText(/Last announcement: NEXORA status check:/i)
    ).toBeInTheDocument();
  });
});
