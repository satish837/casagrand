# CASAGRAND Frontend (S3/CloudFront) + Vercel Lead API

This project can be hosted as a static frontend on S3/CloudFront while sending
lead form submissions to a backend endpoint hosted on Vercel.

## Environment variable

Set this in your frontend build/deploy environment:

- `NEXT_PUBLIC_LEAD_API_URL=https://your-vercel-app.vercel.app`

The frontend app will automatically post lead data to:

- `https://your-vercel-app.vercel.app/api/salesforce`

You can also set a full endpoint URL directly:

- `NEXT_PUBLIC_LEAD_API_URL=https://your-vercel-app.vercel.app/api/salesforce`

