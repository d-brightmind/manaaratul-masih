export async function queueNotification(payload) {
    return {
        id: crypto.randomUUID(),
        status: "queued",
        ...payload
    };
}
