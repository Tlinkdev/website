import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Header } from "@/components/layout/Header";
import { BrowserRouter } from "react-router-dom";

describe("Header Navigation", () => {
  it("renders the main logo", () => {
    render(
      <BrowserRouter>
        <Header />
      </BrowserRouter>
    );
    const logo = screen.getByAltText("T-Link Télécom");
    expect(logo).toBeInTheDocument();
  });

  it("contains the Support link", () => {
    render(
      <BrowserRouter>
        <Header />
      </BrowserRouter>
    );
    const supportLinks = screen.getAllByText("Support");
    expect(supportLinks.length).toBeGreaterThan(0);
    expect(supportLinks[0].closest('a')).toHaveAttribute('href', '/support');
  });

  it("contains the Contact link", () => {
    render(
      <BrowserRouter>
        <Header />
      </BrowserRouter>
    );
    const contactLink = screen.getByText("Contactez-nous");
    expect(contactLink).toBeInTheDocument();
    expect(contactLink.closest('a')).toHaveAttribute('href', '/contact?subject=Prise%20de%20contact');
  });
});
