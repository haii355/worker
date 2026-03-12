async function handleRequest(request) {
  const cf = request.cf || {}

  const ip = request.headers.get("CF-Connecting-IP") || "unknown"
  const timezone = cf.timezone || "UTC"
  const city = cf.city || "unknown"
  const country = cf.country || "unknown"

  const now = new Date()

  const localTime = new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    dateStyle: "full",
    timeStyle: "long"
  }).format(now)

  return new Response(JSON.stringify({
    status: "ok",
    ip: ip,
    location: {
      city: city,
      country: country,
      timezone: timezone
    },
    time: localTime,
    unix: Math.floor(now.getTime() / 1000)
  }), {
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store"
    }
  })
}

addEventListener("fetch", event => {
  event.respondWith(handleRequest(event.request))
})
