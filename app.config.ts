export default ({ config }: { config: Record<string, unknown> }) => ({
  ...config,
  extra: {
    ...(config.extra as Record<string, unknown> | undefined),
    posthogProjectToken: process.env.POSTHOG_PROJECT_TOKEN,
    posthogHost: process.env.POSTHOG_HOST,
  },
});
