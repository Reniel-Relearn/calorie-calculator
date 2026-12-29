export const origins = Object.freeze({
  production: "https://caloriecheck.vercel.app",
  staging: "https://calorie-calculator-git-feature-0dd8a4-reniel-relearn-qg-x-plai.vercel.app",
});

export function releaseEnabled(environment, origin, flag) {
  return flag === "enabled" && Object.hasOwn(origins, environment) && origins[environment] === origin;
}

export function validId(value) {
  return typeof value === "string" && /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(value);
}

export async function liveBuild(url, signal, request = fetch) {
  const response = await request(url, { signal, cache: "no-store", credentials: "same-origin", redirect: "error" });
  if (!response.ok || !response.headers.get("content-type")?.startsWith("application/json")) throw Error();
  const metadata = await response.json();
  if (!validId(metadata?.buildId) || Object.keys(metadata).length !== 1) throw Error();
  return metadata.buildId;
}

export function releaseSource(client, environment, running) {
  return {
    environment, running,
    async read(signal) {
      const {data, error} = await client.from("app_releases")
        .select("environment,build_id,revision,enabled").eq("environment", environment)
        .abortSignal(signal).maybeSingle();
      if (error) throw Error();
      return data;
    },
    live: signal => liveBuild("/version.json", signal),
    subscribe(notify) {
      const channel = client.channel("release-" + environment + "-" + crypto.randomUUID(), {
        config: { postgres_changes_options: { wait: true } },
      });
      for (const event of ["INSERT", "UPDATE"]) {
        channel.on("postgres_changes", {
          event, schema: "public", table: "app_releases", filter: "environment=eq." + environment,
        }, ({ new: row }) => {
          if (row?.environment === environment && validId(row.revision)) notify(row.revision);
        });
      }
      channel.subscribe(status => {
        if (status === "SUBSCRIBED" || status === "CHANNEL_ERROR" || status === "TIMED_OUT") notify();
      });
      return () => { void client.removeChannel(channel); };
    },
  };
}
