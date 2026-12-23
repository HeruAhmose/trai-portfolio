export function createAuditTargetPool({ command, useSession, forbiddenTargetId }) {
  const owned = new Set();
  let current = null;
  async function close() {
    if (!current) return;
    const targetId = current;
    if (!owned.has(targetId) || targetId === forbiddenTargetId)
      throw new Error("Refusing to close a non-owned audit tab");
    useSession(null);
    const result = await command("Target.closeTarget", { targetId }, null);
    if (result?.success !== true) throw new Error("Failed to close previous audit tab");
    owned.delete(targetId);
    current = null;
  }
  async function rotate() {
    await close();
    const { targetId } = await command("Target.createTarget", { url: "about:blank" }, null);
    if (!targetId || targetId === forbiddenTargetId || owned.has(targetId))
      throw new Error("Browser did not return a new owned audit tab ID");
    current = targetId;
    owned.add(targetId);
    await command("Target.activateTarget", { targetId }, null);
    const { sessionId } = await command("Target.attachToTarget", { targetId, flatten: true }, null);
    if (!sessionId) throw new Error("Browser did not attach an audit tab session");
    useSession(sessionId);
    await command("Page.enable", {}, sessionId);
    await command("Runtime.enable", {}, sessionId);
    await command("Network.enable", {}, sessionId);
    await command("Page.setLifecycleEventsEnabled", { enabled: true }, sessionId);
    return { targetId, sessionId };
  }
  return { rotate, close };
}
