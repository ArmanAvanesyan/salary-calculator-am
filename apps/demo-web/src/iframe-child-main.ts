import { mountIframeChild } from "@salary/iframe-host";

const params = new URLSearchParams(location.search);
const parents = params
  .get("parents")
  ?.split(",")
  .map((o) => o.trim())
  .filter(Boolean) ?? [];

mountIframeChild({ allowedParentOrigins: parents });
