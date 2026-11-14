import meta from "./meta.js";

const registerGlobal = (bindEvents) => {
  if (!bindEvents || typeof globalThis === "undefined") return;

  globalThis.ks ??= {};
  globalThis.ks.domPrimitive ??= {};

  globalThis.ks.domPrimitive.bindings = {
    meta,
    bindEvents
  };
};

export default registerGlobal;
