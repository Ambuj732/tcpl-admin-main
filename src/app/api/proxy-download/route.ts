import { NextResponse } from "next/server";
import path from "path";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const encodedUrl = searchParams.get("url");

  if (!encodedUrl) {
    return NextResponse.json({ error: "Missing URL" }, { status: 400 });
  }

  const fileUrl = decodeURIComponent(encodedUrl);

  if (!fileUrl.startsWith("http://") && !fileUrl.startsWith("https://")) {
    return NextResponse.json({ error: "Invalid URL protocol" }, { status: 400 });
  }

  try {
    const response = await fetch(fileUrl);

    if (!response.ok) {
      return NextResponse.json({ error: "Failed to fetch file" }, { status: 500 });
    }

    const arrayBuffer = await response.arrayBuffer();
    const contentType =
      response.headers.get("content-type") || "application/octet-stream";

    const fileName =
      path.basename(new URL(fileUrl).pathname) || "service_providers.xlsx";

    return new Response(arrayBuffer, {
      headers: {
        "Content-Type": contentType,
        "Content-Disposition": `attachment; filename="${fileName}"`,
      },
    });
  } catch (error) {
    return NextResponse.json({ error: "Download failed" }, { status: 500 });
  }
}

// import { NextResponse } from "next/server";
// import path from "path";

// export async function GET(request: Request) {
//   const { searchParams } = new URL(request.url);
//   const encodedUrl = searchParams.get("url");

//   if (!encodedUrl) {
//     return NextResponse.json({ error: "Missing URL" }, { status: 400 });
//   }

//   const fileUrl = decodeURIComponent(encodedUrl);

//   if (!fileUrl.startsWith("http://") && !fileUrl.startsWith("https://")) {
//     return NextResponse.json({ error: "Invalid URL protocol" }, { status: 400 });
//   }

//   try {
//     const response = await fetch(fileUrl);

//     if (!response.ok) {
//       return NextResponse.json(
//         { error: "Failed to fetch file" },
//         { status: 500 }
//       );
//     }

//     const arrayBuffer = await response.arrayBuffer();
//     const contentType =
//       response.headers.get("content-type") || "application/octet-stream";

//     const fileName =
//       path.basename(new URL(fileUrl).pathname) || "downloaded-file";

//     return new Response(arrayBuffer, {
//       headers: {
//         "Content-Type": contentType,
//         "Content-Disposition": `attachment; filename="${fileName}"`,
//       },
//     });
//   } catch (error) {
//     console.error("Download error:", error);
//     return NextResponse.json(
//       { error: "Download failed" },
//       { status: 500 }
//     );
//   }
// }

