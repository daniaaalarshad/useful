import { PDFDocument } from "pdf-lib";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BYTES = 20 * 1024 * 1024;
const MAX_PAGE_POINTS = 14400;

function getImageKind(file) {
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();

  if (
    name.endsWith(".jpg") ||
    name.endsWith(".jpeg") ||
    type === "image/jpeg"
  ) {
    return "jpg";
  }

  if (name.endsWith(".png") || type === "image/png") {
    return "png";
  }

  return null;
}

function fitPageSize(width, height) {
  const maxSide = Math.max(width, height);
  if (maxSide <= MAX_PAGE_POINTS) {
    return { width, height };
  }

  const scale = MAX_PAGE_POINTS / maxSide;
  return {
    width: width * scale,
    height: height * scale,
  };
}

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file uploaded." }, { status: 400 });
    }

    const kind = getImageKind(file);
    if (!kind) {
      return NextResponse.json(
        { error: "Only JPEG and PNG files are supported." },
        { status: 400 },
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "File is too large. Maximum size is 20 MB." },
        { status: 400 },
      );
    }

    const bytes = await file.arrayBuffer();
    const pdfDoc = await PDFDocument.create();
    const image =
      kind === "png"
        ? await pdfDoc.embedPng(bytes)
        : await pdfDoc.embedJpg(bytes);

    const size = fitPageSize(image.width, image.height);
    const page = pdfDoc.addPage([size.width, size.height]);
    page.drawImage(image, {
      x: 0,
      y: 0,
      width: size.width,
      height: size.height,
    });

    const pdfBytes = await pdfDoc.save();
    const baseName = file.name.replace(/\.(jpe?g|png)$/i, "") || "image";
    const filename = `${baseName}.pdf`;

    return new NextResponse(Buffer.from(pdfBytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Image to PDF conversion failed:", error);
    return NextResponse.json(
      { error: "Could not convert this image. Please try another JPEG or PNG." },
      { status: 500 },
    );
  }
}
