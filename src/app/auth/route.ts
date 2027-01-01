import { NextResponse } from "next/server";

export async function GET() {
  const clientId = process.env.GITHUB_CLIENT_ID;
  const scope = "repo,user";
  const githubAuthUrl = "https://github.com/login/oauth/authorize";
  const url = `${githubAuthUrl}?client_id=${clientId}&scope=${scope}`;
  return NextResponse.redirect(url);
}
