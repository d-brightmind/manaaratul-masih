type Channel = "email" | "sms" | "whatsapp" | "push";

export interface NotificationPayload {
  to: string;
  subject: string;
  message: string;
  channel: Channel;
}

export async function queueNotification(payload: NotificationPayload) {
  return {
    id: crypto.randomUUID(),
    status: "queued",
    ...payload
  };
}
