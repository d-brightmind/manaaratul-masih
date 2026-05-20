import { describe, expect, it } from "vitest";
import { queueNotification } from "./notification.service.js";

describe("queueNotification", () => {
  it("returns a queued notification payload", async () => {
    const notification = await queueNotification({
      to: "parent@example.com",
      subject: "Fee reminder",
      message: "Your invoice is due soon.",
      channel: "email"
    });

    expect(notification.status).toBe("queued");
    expect(notification.to).toBe("parent@example.com");
    expect(notification.id).toBeTruthy();
  });
});
