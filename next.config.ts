import type { NextConfig } from "next";
import dns from "node:dns";

// on some networks Node tries IPv6 first and the requests to Hardcover fail, so IPv4 is used first.
dns.setDefaultResultOrder("ipv4first");

const nextConfig: NextConfig = {};

export default nextConfig;
