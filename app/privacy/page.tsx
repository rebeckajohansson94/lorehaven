// the privacy policy, required by Google to let anyone sign in, and by GDPR since we save names and emails.
export default function PrivacyPage() {
  return (
    <section className="flex flex-col gap-6 max-w-2xl mx-auto py-24 px-6">
      <p className="text-sm italic text-gold">Privacy policy</p>
      <h1 className="text-5xl">How Lorehaven handles your data</h1>

      <p className="text-beige">
        Lorehaven is a student project made by Rebecka Johansson at
        Yrkeshögskolan i Borås. This page explains what is saved when you use
        the app, and why.
      </p>

      <h2 className="text-3xl">What is saved</h2>
      <p className="text-beige">
        When you sign in with Google, Lorehaven saves your name, email address
        and profile picture. It also saves the books you add to your shelves and
        the reviews you write. Lorehaven never sees or saves your Google
        password.
      </p>

      <h2 className="text-3xl">Why it is saved</h2>
      <p className="text-beige">
        Your data is only used to keep you signed in, show your shelves and show
        your reviews. Your name is shown next to your reviews. Your email
        address is never shown to other users.
      </p>

      <h2 className="text-3xl">Where it is stored</h2>
      <p className="text-beige">
        The app runs on Vercel, and the database is hosted by TiDB Cloud in
        Frankfurt, within the EU. Your data is never sold or shared with anyone
        else.
      </p>

      <h2 className="text-3xl">Removing your data</h2>
      <p className="text-beige">
        If you want your account and everything connected to it removed, send an
        email to rebeckaemmajohansson@gmail.com and it will be deleted.
      </p>
    </section>
  );
}
