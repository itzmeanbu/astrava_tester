# Astrava test site

A fake website with nothing on it except a lock screen. It asks your Astrava portal "paid or locked?" and shows green (open), amber (due) or red (locked). When locked or due it has a **Pay now** button that opens Razorpay. Use it to test the whole payment flow as many times as you want.

It holds NO Razorpay key. The only secret is the app key, and it lives in Vercel settings, never in the web page.

## Put it online (no terminal)
1. GitHub (your own account) -> New repository -> name it `astrava-test-site` -> Create.
2. **Add file -> Upload files**. Drag in everything from this folder (`index.html`, `package.json`, `vercel.json`, and the whole `api` folder). Keep the `api` folder as a folder. Click **Commit changes**.
3. Vercel (your own account) -> **Add New -> Project** -> pick `astrava-test-site` -> Framework Preset: **Other** -> do NOT add anything else yet -> **Deploy**.
4. Vercel -> your project -> **Settings -> Environment Variables**. Add two (tick Production, Preview and Development):
   * `ASTRAVA_API_URL` = `https://astrava-api.onrender.com`
   * `ASTRAVA_APP_KEY` = the key you copy from the portal (see below)
5. **Deployments -> latest -> ... -> Redeploy** (needed after adding variables).

## Set up the test client in the portal
1. Portal -> Clients -> add a client with email `testsubject@gmail.com` and the password you chose. Add a phone number (10 digits) so Razorpay fills it in.
2. Add a website for that client, and a plan (for example Rs 10 monthly). Attach the plan to the website.
3. Clients -> that client -> **App access** -> **Create key**. Copy it NOW (you cannot see it again) and paste it into Vercel as `ASTRAVA_APP_KEY`, then redeploy.

## Test again and again
Change the **next due date** on the client's subscription in the portal, then press **Check again** on the test site:
* due date in the future -> green OPEN
* due date today or a day or two ago (inside grace days) -> amber DUE
* due date older than the grace days -> red LOCKED

Set grace days to 0 or 1 so locking is quick.
After a payment, the due date moves one month forward, so set it back for the next test. **Use a different date each time.** If you set a date that was already paid before, the site stays green because that period is paid.

## Before paying works
* Portal Razorpay mode = test, and Render has the `rzp_test_` keys.
* The Razorpay webhook must be set up (Razorpay Dashboard in Test Mode -> Settings -> Webhooks -> URL `https://astrava-api.onrender.com/api/webhooks/razorpay`, same secret as `RAZORPAY_WEBHOOK_SECRET`). Without it the payment stays "waiting". The portal also has a re-check button for payments.
* Test payment: use Razorpay's test card or test UPI.
