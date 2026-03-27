"use client";
// Contact page — replace [GHL_FORM_ID] with actual GHL form ID
export default function Contact() {
  return (
    <section className="py-20 px-4 max-w-xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Contact Us</h1>
      <iframe
        src="https://api.leadconnectorhq.com/widget/form/[GHL_FORM_ID]"
        style={{ width: "100%", minHeight: "500px", border: "none" }}
        id="inline-[GHL_FORM_ID]"
        data-layout="{'id':'INLINE'}"
        data-trigger-type="alwaysShow"
        data-activation-type="alwaysActivated"
        data-deactivation-type="neverDeactivate"
        data-form-id="[GHL_FORM_ID]"
        title="Contact Form"
      />
      <script src="https://link.msgsndr.com/js/form_embed.js" async />
    </section>
  );
}
