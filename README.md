# Run Pop-Commerce

## Prerequisites

- Node.js 20 or newer
- npm

## Development

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Create the local environment file:

   ```bash
   cp .env.example .env.local
   ```

3. Open `.env.local` and replace the example values with your Stripe, PayPal,
   Gmail, Google reCAPTCHA, and optional Mailchimp credentials.

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the URL shown in the terminal. It is normally:

   ```text
   http://localhost:3000
   ```

   If port 3000 is occupied, Next.js automatically uses another port such as
   3001.
