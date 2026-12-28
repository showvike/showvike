import { NextRequest, userAgent } from "next/server";
import { isIP } from "node:net";
import { visits } from "@/lib/visits";

export async function POST(request: NextRequest) {
  const h = request.headers;
  const agent = userAgent(request);
  if (process.env.NODE_ENV !== "production" || agent.isBot)
    return new Response(null, { status: 204 });
  if (
    h.get("origin") !== `${request.nextUrl.protocol}//${h.get("host")}` ||
    h.get("content-type") !== "application/json" ||
    Number(h.get("content-length") ?? Infinity) > 8192
  )
    return new Response(null, { status: 400 });
  const body = await request.json().catch(() => null);
  if (
    body?.consent !== true ||
    typeof body.visitorId !== "string" ||
    !/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(body.visitorId)
  )
    return new Response(null, { status: 400 });
  function geo(key: string) {
    const raw =
      process.env.VERCEL === "1" ? h.get("x-vercel-" + key)?.slice(0, 256) : "";
    try {
      return decodeURIComponent(raw || "");
    } catch {
      return "";
    }
  }
  const ip = geo("forwarded-for");
  const field = (key: string) =>
    typeof body[key] === "string" ? body[key].slice(0, 256) : "";
  try {
    const db = await visits();
    const visitorId = body.visitorId;
    const returning = await db.findOne(
      { visitorId },
      { projection: { _id: 1 } },
    );
    await db.insertOne({
      visitorId,
      time: new Date(),
      details: {
        IP: isIP(ip) ? ip : "",
        City: geo("ip-city"),
        Region: geo("ip-country-region"),
        Country: geo("ip-country"),
        Latitude: geo("ip-latitude"),
        Longitude: geo("ip-longitude"),
        "Network timezone": geo("ip-timezone"),
        Device: agent.device.type || (agent.browser.name ? "Desktop" : ""),
        OS: agent.os.name || "",
        "OS version": agent.os.version || "",
        Browser: agent.browser.name || "",
        "Browser version": agent.browser.version || "",
        "User agent": (h.get("user-agent") || "").slice(0, 1024),
        Screen: field("screen"),
        Viewport: field("viewport"),
        "Pixel ratio": field("ratio"),
        Language: field("language"),
        Timezone: field("timezone"),
        "Color scheme": field("scheme"),
        Referrer: field("referrer"),
        Page: "/",
        Visit: returning ? "Returning" : "First",
        ...Object.fromEntries(
          ["source", "medium", "campaign", "term", "content", "id"].map((k) => [
            "utm_" + k,
            field("utm_" + k),
          ]),
        ),
      },
    });
    return new Response(null, { status: 204 });
  } catch {
    return new Response(null, { status: 503 });
  }
}
