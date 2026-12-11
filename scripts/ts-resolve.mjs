// Lets plain Node follow the extensionless relative imports used in src/.
export async function resolve(specifier, context, next) {
  if (!specifier.startsWith(".") || /\.(ts|mjs|js|json)$/.test(specifier)) return next(specifier, context);
  try {
    return await next(`${specifier}.ts`, context);
  } catch {
    return next(`${specifier}/index.ts`, context);
  }
}
