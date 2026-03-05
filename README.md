# training.corp CRM

Small CRM demo app used for AI-agent issue-to-PR training labs.

## Bot routing

For the OpenClaw issue bot, issue titles must start with a run prefix:

`[bot:<runid>]`

Example:

`[bot:amber-otter-42] Fix export CSV row limit`

## Development

```bash
npm install
npm test
npm run lint
npm run build
```
