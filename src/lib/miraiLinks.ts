import { MiraiProduct } from "@/data/mirai";

const allowedHosts = [
  "uvam.ai",
  "www.uvam.ai",
  "mirai.uvam.ai",
  "projects.uvam.ai",
  "hrms.uvam.ai",
  "campus.uvam.ai",
  "crm.uvam.ai",
  "localhost",
  "127.0.0.1"
];

function readPublicEnv(key?: string) {
  if (!key) return "";
  return process.env[key] || "";
}

export function getSafeMiraiUrl(key?: string) {
  const value = readPublicEnv(key);
  if (!value) return "";

  try {
    const url = new URL(value);
    const isAllowed =
      url.protocol === "https:" ||
      (url.protocol === "http:" &&
        (url.hostname === "localhost" || url.hostname === "127.0.0.1"));

    if (!isAllowed) return "";
    if (!allowedHosts.some((host) => url.hostname === host || url.hostname.endsWith(`.${host}`))) {
      return "";
    }

    return url.toString();
  } catch {
    return "";
  }
}

export function getMiraiLinks(product: MiraiProduct) {
  return {
    appUrl: getSafeMiraiUrl(product.appEnvKey),
    trialUrl: getSafeMiraiUrl(product.trialEnvKey)
  };
}
