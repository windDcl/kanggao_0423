import { API_ORIGIN } from "@/lib/config";

export const formatDate = (value: string | null) => {
  if (!value) {
    return "未发布";
  }
  const date = new Date(value);
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
    .format(date)
    .replaceAll("/", ".");
};

export const resolveAssetUrl = (value: string | null | undefined) => {
  if (!value) {
    return "";
  }
  if (value.startsWith("http://") || value.startsWith("https://")) {
    return value;
  }
  if (value.startsWith("/uploads")) {
    return `${API_ORIGIN}${value}`;
  }
  return value;
};
