import { NextResponse } from "next/server";

const baseUrl = process.env.BASE_URL;

export async function GET() {
  try {
    const response = await fetch(`${baseUrl}/device/`);
    const result = await response.json();
    return new Response(JSON.stringify(result), {
      status: 200,
    });
  } catch (error) {
    return new Response((error as Error).message, {
      status: 500,
    });
  }
}

export async function POST(request: Request) {
  try {
    if (!baseUrl) {
      throw new Error("BASE_URL is not defined in .env. Please check your .env file and restart the server.");
    }

    const body = await request.json();
    const response = await fetch(`${baseUrl}/device/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      throw new Error(`Failed to add device: HTTP ${response.status} - ${await response.text()}`);
    }

    const newDevice = await response.json();
    return new Response(JSON.stringify(newDevice), {
      status: 201,
      headers: { "Content-Type": "application/json" },
      statusText: "Device added successfully",
    });
  } catch (error) {
    return new Response((error as Error).message, {
      status: 500,
    });
  }
}