const {defineConfig, devices} = require('@playwright/test');
const regressions = /review-scripts\.spec\.cjs$/;
module.exports = defineConfig({
  testDir: './tests',
  timeout: 45000,
  retries: 0,
  forbidOnly: !!process.env.CI,
  reporter: [['list'], ['html', {open:'never'}]],
  use: {trace:'retain-on-failure'},
  webServer: {
    command:'python3 -m http.server 4173 --bind 127.0.0.1',
    url:'http://127.0.0.1:4173/',
    reuseExistingServer:false
  },
  projects: [
    {name:'regressions',testMatch:regressions},
    {name:'chromium',testIgnore:regressions,use:{...devices['Desktop Chrome']}},
    {name:'firefox',testIgnore:regressions,use:{...devices['Desktop Firefox']}},
    {name:'webkit-mobile',testIgnore:regressions,use:{...devices['iPhone 13']}}
  ]
});
