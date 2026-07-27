import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import { readFile, unlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import ffmpegPath from "ffmpeg-static";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 120;

const MAX_BYTES = 100 * 1024 * 1024;

const VIDEO_EXTENSIONS = [
  ".mp4",
  ".webm",
  ".mov",
  ".mkv",
  ".avi",
  ".m4v",
  ".mpeg",
  ".mpg",
];

const OUTPUT_FORMATS = {
  mp3: {
    ext: "mp3",
    contentType: "audio/mpeg",
    args: ["-vn", "-acodec", "libmp3lame", "-q:a", "2"],
  },
  m4a: {
    ext: "m4a",
    contentType: "audio/mp4",
    args: ["-vn", "-acodec", "aac", "-b:a", "192k"],
  },
};

function getExtension(filename) {
  const index = filename.lastIndexOf(".");
  return index >= 0 ? filename.slice(index).toLowerCase() : "";
}

function isVideoFile(file) {
  const ext = getExtension(file.name);
  if (VIDEO_EXTENSIONS.includes(ext)) {
    return true;
  }
  return file.type.startsWith("video/");
}

function runFfmpeg(args) {
  return new Promise((resolve, reject) => {
    if (!ffmpegPath) {
      reject(new Error("FFmpeg binary is unavailable."));
      return;
    }

    const child = spawn(ffmpegPath, args, { windowsHide: true });
    let stderr = "";

    child.stderr.on("data", (chunk) => {
      stderr += chunk.toString();
    });

    child.on("error", (error) => {
      reject(error);
    });

    child.on("close", (code) => {
      if (code === 0) {
        resolve();
        return;
      }
      reject(new Error(stderr.slice(-800) || `FFmpeg exited with code ${code}`));
    });
  });
}

async function cleanup(...paths) {
  await Promise.allSettled(paths.filter(Boolean).map((path) => unlink(path)));
}

export async function POST(request) {
  const inputPath = join(tmpdir(), `useful-video-${randomUUID()}`);
  let outputPath = "";

  try {
    if (!ffmpegPath) {
      return NextResponse.json(
        { error: "Audio conversion is unavailable on this server." },
        { status: 500 },
      );
    }

    const formData = await request.formData();
    const file = formData.get("file");
    const formatValue = String(formData.get("format") ?? "mp3").toLowerCase();
    const format = formatValue in OUTPUT_FORMATS ? formatValue : "mp3";
    const output = OUTPUT_FORMATS[format];

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file uploaded." }, { status: 400 });
    }

    if (!isVideoFile(file)) {
      return NextResponse.json(
        {
          error:
            "Please upload a common video file (MP4, WebM, MOV, MKV, AVI).",
        },
        { status: 400 },
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "File is too large. Maximum size is 100 MB." },
        { status: 400 },
      );
    }

    await writeFile(inputPath, Buffer.from(await file.arrayBuffer()));
    outputPath = `${inputPath}.${output.ext}`;

    await runFfmpeg(["-y", "-i", inputPath, ...output.args, outputPath]);

    const audioBytes = await readFile(outputPath);
    await cleanup(inputPath, outputPath);

    const baseName = file.name.replace(/\.[^.]+$/, "") || "audio";
    const filename = `${baseName}.${output.ext}`;

    return new NextResponse(audioBytes, {
      status: 200,
      headers: {
        "Content-Type": output.contentType,
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Video to audio conversion failed:", error);
    await cleanup(inputPath, outputPath);
    return NextResponse.json(
      {
        error:
          "Could not extract audio from this video. Try another file or format.",
      },
      { status: 500 },
    );
  }
}
