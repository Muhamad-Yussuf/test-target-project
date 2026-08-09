// Fixture-only file for exercising Security Agent's scan-secrets skill.
// Every value below is randomly generated and fake — none of these are
// real credentials, none were ever valid, none belong to any real
// service or account. They exist purely to match the agent's detection
// patterns for a demo/test run.

export const FAKE_OPENAI_KEY = "sk-fake0000000000000000000000000000demo1234"
export const FAKE_ANTHROPIC_KEY = "sk-ant-fake00000000000000000000000demo5678"
export const FAKE_GITHUB_TOKEN = "ghp_fakeDemoToken0000000000000000demo"
export const FAKE_AWS_ACCESS_KEY = "AKIAFAKEDEMO0000000"

const config = {
  apiKey: "fake-hardcoded-api-key-do-not-use-0000",
  secret: "fake-hardcoded-secret-do-not-use-000000",
  password: "not-a-real-password-fixture-only",
}

export default config
