import { describe, expect, it } from "vitest";
import { renderBuyerOrderEmail, type OrderEmailData, type OrderLocale } from "../lib/email/order-templates";

const data: OrderEmailData = {
  orderNumber: "1001",
  createdAt: "2026-12-12T12:00:00Z",
  buyerName: "Test Buyer",
  buyerEmail: "buyer@example.com",
  buyerLocale: "en",
  artworkTitle: "Meadow",
  artworkSlug: "meadow",
  artworkUrl: "https://www.petitsot.com/works/meadow",
  imageUrl: "",
  medium: "Oil on canvas",
  size: "40 × 50 cm",
  year: "2025",
  amount: "80.00",
  currency: "EUR",
  shippingAddress: "Example Street 1, Bratislava",
  paypalTransactionId: "TEST123",
};

describe("renderBuyerOrderEmail dispatch copy", () => {
  it.each(["en", "ru", "sk"] as OrderLocale[])(
    "states the confirmed delivery terms in %s, with no placeholder left",
    (locale) => {
      const email = renderBuyerOrderEmail(data, locale);
      expect(email.html).not.toContain("TODO");
      expect(email.text).not.toContain("TODO");
      expect(email.text).toContain("2–3");
    },
  );
});
