// Static file server for Deno Deploy
import { serveDir } from "https://deno.land/std@0.208.0/http/file_server.ts";
import { withSecurityHeaders } from "./security_headers.ts";

Deno.serve(async (req) => {
  const url = new URL(req.url);

  if (url.pathname === "/") {
    const file = await Deno.readFile("./index.html");
    return withSecurityHeaders(
      new Response(file, {
        headers: {
          "content-type": "text/html; charset=utf-8",
          "Cache-Control": "no-cache, must-revalidate",
        },
      }),
    );
  }

  const response = await serveDir(req, {
    fsRoot: ".",
    showDirListing: false,
  });
  const secured = withSecurityHeaders(response);
  const headers = new Headers(secured.headers);
  const contentType = headers.get("content-type") || "";
  const path = url.pathname;

  if (contentType.includes("text/html")) {
    headers.set("Cache-Control", "no-cache, must-revalidate");
  } else if (
    path.endsWith(".css") ||
    path.endsWith(".js") ||
    path.endsWith(".svg") ||
    path.endsWith(".webp") ||
    path.endsWith(".jpg") ||
    path.endsWith(".jpeg") ||
    path.endsWith(".png") ||
    path.endsWith(".woff2")
  ) {
    headers.set("Cache-Control", "public, max-age=86400");
  }

  return new Response(secured.body, {
    status: secured.status,
    statusText: secured.statusText,
    headers,
  });
});
