// lib/helpers/redirectHelper.js

export function encodedRedirect(type, path, message) {
  const encodedMsg = encodeURIComponent(message);
  return {
    redirect: `${path}?${type}=${encodedMsg}`,
  };
}
