# Volunteer Form Deployment Setup

The volunteer form is configured to deliver submissions to:

`framezomania@gmail.com`

## 1. Configure Resend

1. Create a Resend account.
2. Add and verify `framezomaniafoundation.org`.
3. Add the SPF and DKIM records shown by Resend to the domain DNS.
4. Create an API key.

## 2. Add production environment variables

Add these values in the hosting/Lovable environment settings:

```env
RESEND_API_KEY=re_your_api_key
VOLUNTEER_RECEIVING_EMAIL=framezomania@gmail.com
VOLUNTEER_FROM_EMAIL=Framezomania Foundation <volunteer@framezomaniafoundation.org>
```

Do not add the real API key to GitHub.

## 3. Connect the website domain

In the hosting provider, add `framezomaniafoundation.org` as the custom domain. Then update the domain DNS records using the values provided by the hosting platform.

## 4. Test

Submit one volunteer registration after deployment and confirm:

- Email arrives at `framezomania@gmail.com`
- Reply sends to the volunteer's submitted email
- Optional photo/resume attachments arrive correctly
