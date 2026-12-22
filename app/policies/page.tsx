import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy & Terms — Noah Yahney",
  alternates: { canonical: "/policies" },
};

export default function Policies() {
  return (
    <article className="wrap policies">
      <h1>Privacy <em>&amp; Terms</em></h1>
      <h2>Event inquiries</h2>
      <p>When you send an inquiry, Formspree delivers your contact information and event details to Noah so he can respond and help plan your event. Please share only the information needed to discuss your booking.</p>
      <h2>Site usage</h2>
      <p>This site uses Vercel for hosting, traffic analytics and performance measurement. Site analytics record interactions such as opening the gallery and submitting an inquiry. Event data sent to analytics excludes the contents of your form.</p>
      <h2>Google Maps and video playback</h2>
      <p>The Google rating and review count, when available, come from Google Maps. This site requests those figures through its server. Videos play directly on this site. Selecting a video loads it from the site’s hosting provider.</p>
      <p>By using the Google Maps features of this site, you agree to the <a href="https://policies.google.com/terms">Google Terms of Service</a> and <a href="https://maps.google.com/help/terms_maps/">Google Maps additional terms</a>. Google’s use of information is described in the <a href="https://policies.google.com/privacy">Google Privacy Policy</a>.</p>
      <h2>Questions</h2>
      <p>For questions about your information or use of the photos and videos on this site, email <a href="mailto:noahyahney@gmail.com">noahyahney@gmail.com</a>.</p>
    </article>
  );
}
