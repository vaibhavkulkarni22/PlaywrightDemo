import { setDefaultTimeout } from '@cucumber/cucumber';

// increase default step timeout to 60s for Playwright operations
setDefaultTimeout(60 * 1000);
