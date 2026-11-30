import { ImageResponse } from "next/og";
import { siteCopy } from "@/data/content/shared";


export const runtime = "edge";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title =
    searchParams.get("title")?.trim().slice(0, 100) ||
    siteCopy["app_social_image_route"]["property_default_title"];
  const description =
    searchParams
      .get("description")
      ?.trim()
      .replace(/\s+/g, " ")
      .slice(0, 180) ||
    siteCopy["app_social_image_route"]["property_default_description"];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px 76px",
          backgroundColor: "#f4f7fc",
          color: "#010d20",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 66,
              height: 66,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 16,
              backgroundColor: "#014bb8",
              color: "#ffffff",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            {siteCopy["app_social_image_route"]["text_001"]}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
            <span style={{ fontSize: 25, fontWeight: 700 }}>{siteCopy["app_social_image_route"]["text_002"]}</span>
            <span
              style={{
                color: "#45617f",
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: 2,
              }}
            >
              {siteCopy["app_social_image_route"]["text_003"]}</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              width: 90,
              height: 6,
              borderRadius: 4,
              backgroundColor: "#014bb8",
            }}
          />
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div
              style={{
                maxWidth: 1010,
                fontSize: 56,
                fontWeight: 700,
                lineHeight: 1.12,
                letterSpacing: -2,
              }}
            >
              {title}
            </div>
            <div
              style={{
                maxWidth: 1000,
                color: "#45617f",
                fontSize: 22,
                lineHeight: 1.35,
              }}
            >
              {description}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {siteCopy["app_social_image_route"]["list_service_labels"].map((item) => (
            <div
              key={item}
              style={{
                border: "1px solid #c9d7ea",
                borderRadius: 22,
                padding: "10px 18px",
                color: "#29415e",
                fontSize: 18,
              }}
            >
              {item}
            </div>
          ))}
          <div
            style={{
              marginLeft: "auto",
              color: "#45617f",
              fontSize: 18,
            }}
          >
            {siteCopy["app_social_image_route"]["text_004"]}</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: {
        "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
      },
    },
  );
}
