export async function POST(request: Request) {
  const { customerId, amount, itemId } = await request.json();

  if (!customerId || !amount || !itemId) {
    return Response.json({ message: "Missing required fields" }, { status: 400 });
  }

  const projectId = process.env.RC_PROJECT_ID;
  const secretKey = process.env.RC_SECRET_KEY;

  if (!projectId || !secretKey) {
    return Response.json({ message: "Server misconfigured" }, { status: 500 });
  }

  const url = `https://api.revenuecat.com/v2/projects/${projectId}/customers/${customerId}/virtual_currencies/transactions`;

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${secretKey}`,
    },
    body: JSON.stringify({
      adjustments: { GEM: -amount },
    }),
  });

  if (!res.ok) {
    const error = await res.text();
    console.error("RevenueCat spend error:", error);
    return Response.json(
      { message: "Failed to spend gems" },
      { status: res.status }
    );
  }

  const data = await res.json();
  return Response.json(data);
}
