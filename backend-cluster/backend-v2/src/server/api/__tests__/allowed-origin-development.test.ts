import { isAllowedOrigin, isCredentialedOrigin } from "../allowed-origin";

const cfg = {
  dashboard: { url: "http://localhost:42600" },
  gitea: { hostname: "localhost" },
};

describe("dev-only domains", () => {
  const nodeEnv = process.env.NODE_ENV;
  afterEach(() => {
    process.env.NODE_ENV = nodeEnv;
  });

  const origins = [
    "https://dashboard.beancount-io.orb.local",
    "http://api.localhost:3000",
    "http://dashboard.test",
  ];

  it.each(origins)("trusts %s with the cookie in development", (origin) => {
    process.env.NODE_ENV = "development";
    expect(isAllowedOrigin(origin, cfg)).toBe(true);
    expect(isCredentialedOrigin(origin, cfg)).toBe(true);
  });

  it.each(origins)("refuses %s in production", (origin) => {
    process.env.NODE_ENV = "production";
    expect(isAllowedOrigin(origin, cfg)).toBe(false);
    expect(isCredentialedOrigin(origin, cfg)).toBe(false);
  });

  it("refuses a lookalike suffix and a non-canonical origin", () => {
    process.env.NODE_ENV = "development";
    expect(isAllowedOrigin("https://evilorb.local", cfg)).toBe(false);
    expect(isAllowedOrigin("https://a.orb.local/path", cfg)).toBe(false);
  });
});
