import usePageMeta from "../utils/usePageMeta.js";

const PrivacyPolicy = () => {
  usePageMeta("Privacy Policy | Niraj Bhusal",
    "How bhusalniraj.com.np uses cookies, Google AdSense, browser storage and the contact form.");

  return (
    <section className="privacy-policy" style={{ maxWidth: 820, margin: "0 auto", padding: "12rem 2rem 6rem", fontSize: "1.6rem", lineHeight: 1.7 }}>
      <h1>Privacy Policy</h1>
      <p><em>Last updated: 7 December 2026</em></p>

      <h2>Who I am</h2>
      <p>This website (bhusalniraj.com.np) is run by Niraj Bhusal, Lalitpur, Nepal. Contact: nirajbhusal551@gmail.com.</p>

      <h2>Advertising and cookies</h2>
      <p>This site uses Google AdSense to show ads. Google and its partners use cookies to serve ads based on your previous visits to this and other websites. Google's use of advertising cookies lets it and its partners show ads based on your visits to this site and/or other sites on the internet.</p>
      <p>You can opt out of personalised advertising at <a href="https://adssettings.google.com" target="_blank" rel="noreferrer">Google Ads Settings</a>, or opt out of some third-party vendors' cookies at <a href="https://www.aboutads.info/choices/" target="_blank" rel="noreferrer">aboutads.info</a>. Learn more in <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noreferrer">how Google uses data from sites that use its services</a>.</p>

      <h2>Data stored in your browser</h2>
      <p>The CGPA Calculator and MCQ Practice tools save your entries, results and theme choice in your own browser (localStorage and IndexedDB). This data never leaves your device and is not sent to me. You can delete it any time by clearing your browser's site data.</p>

      <h2>Contact form</h2>
      <p>When you send a message through the contact form, your name, email, phone (optional) and message are delivered to me by Web3Forms. I use them only to reply to you.</p>

      <h2>Third-party links</h2>
      <p>This site links to other websites (GitHub, LinkedIn, etc.). I'm not responsible for their privacy practices.</p>

      <h2>Changes</h2>
      <p>I may update this policy. Changes will appear on this page with a new date.</p>
    </section>
  );
};

export default PrivacyPolicy;