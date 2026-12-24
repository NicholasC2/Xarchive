import { db } from '#/db/db'
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { betterAuth } from 'better-auth'
import { tanstackStartCookies } from 'better-auth/tanstack-start'
import { Resend } from 'resend'
import { getUserPlugin } from './auth-get-user'
import "dotenv/config"

const resend = new Resend(process.env.RESEND_API_KEY)

async function sendVerificationEmail(
  user: typeof auth.$Infer.Session.user,
  url: string
) {
  const year = new Date().getFullYear()

  const email = `Xarchive.

Verify your email

Please click the link below to verify your email address and complete your Xarchive registration.

<a href="${url}">Verify Email</a>

If you didn't create an Xarchive account, you can safely ignore this email.

© ${year} Xarchive. All rights reserved.`

  const { error } = await resend.emails.send({
    from: 'Xarchive <xarchive@nicholasc.net>',
    to: user.email,
    subject: 'Verify your email | Xarchive',

    html: email,
    text: email
  })

  if (error) {
    throw new Error(error.message)
  }
}

if(!process.env.BETTER_AUTH_GOOGLE_CLIENT_ID || !process.env.BETTER_AUTH_GOOGLE_SECRET) {
  throw "missing google enviroment vars"
}

export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
  },
  emailVerification: {
    sendOnSignUp: true,

    sendVerificationEmail: async ({ user, url }) => {
      // @ts-ignore
      await sendVerificationEmail(user, url)
    },
  },
  socialProviders: {
    google: {
      clientId: process.env.BETTER_AUTH_GOOGLE_CLIENT_ID,
      clientSecret: process.env.BETTER_AUTH_GOOGLE_SECRET
    }
  },
  user: {
    changeEmail: {
      enabled: true,
    },
    additionalFields: {
      bio: {
        type: 'string',
        defaultValue: "",
        input: true
      }
    }
  },
  database: drizzleAdapter(db, {
    provider: "pg",
  }),
  plugins: [
    tanstackStartCookies(),
    getUserPlugin()
  ],
})
