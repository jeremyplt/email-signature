"use client";

import { useState, useRef } from "react";

export default function Home() {
  const [name, setName] = useState("Jeremy Pitault");
  const [title, setTitle] = useState("App Developer & Creator");
  const [email, setEmail] = useState("contact@jeremypitault.com");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("jeremypitault.com");
  const [avatarUrl, setAvatarUrl] = useState("https://github.com/jeremyplt.png");
  const [primaryColor, setPrimaryColor] = useState("#3b82f6");
  const [socials, setSocials] = useState({
    youtube: "https://youtube.com/@jeremypitault",
    twitter: "https://twitter.com/jeremypitault",
    github: "https://github.com/jeremyplt",
    linkedin: "",
  });
  const [template, setTemplate] = useState<"modern" | "minimal" | "bold">("modern");

  const signatureRef = useRef<HTMLDivElement>(null);

  const generateHtml = () => {
    const socialLinks = Object.entries(socials)
      .filter(([_, url]) => url)
      .map(([platform, url]) => {
        const icons: Record<string, string> = { youtube: "▶", twitter: "𝕏", github: "⌥", linkedin: "in" };
        return `<a href="${url}" style="color:${primaryColor};text-decoration:none;margin-right:8px;font-size:12px">${icons[platform] || platform}</a>`;
      }).join("");

    if (template === "modern") {
      return `<table cellpadding="0" cellspacing="0" style="font-family:Arial,sans-serif;font-size:14px;color:#333">
  <tr>
    <td style="padding-right:16px;vertical-align:top">
      ${avatarUrl ? `<img src="${avatarUrl}" width="80" height="80" style="border-radius:50%;border:2px solid ${primaryColor}" />` : ""}
    </td>
    <td style="border-left:3px solid ${primaryColor};padding-left:16px">
      <p style="margin:0;font-size:16px;font-weight:bold;color:#1a1a1a">${name}</p>
      <p style="margin:2px 0 8px;font-size:13px;color:#666">${title}</p>
      ${email ? `<p style="margin:2px 0;font-size:12px"><a href="mailto:${email}" style="color:${primaryColor};text-decoration:none">${email}</a></p>` : ""}
      ${phone ? `<p style="margin:2px 0;font-size:12px;color:#666">${phone}</p>` : ""}
      ${website ? `<p style="margin:2px 0;font-size:12px"><a href="https://${website}" style="color:${primaryColor};text-decoration:none">${website}</a></p>` : ""}
      ${socialLinks ? `<p style="margin:8px 0 0">${socialLinks}</p>` : ""}
    </td>
  </tr>
</table>`;
    }

    if (template === "minimal") {
      return `<table cellpadding="0" cellspacing="0" style="font-family:Arial,sans-serif;font-size:13px;color:#333">
  <tr><td>
    <p style="margin:0;font-weight:bold">${name}</p>
    <p style="margin:0;color:#666;font-size:12px">${title}</p>
    <p style="margin:4px 0 0;font-size:12px">
      ${email ? `<a href="mailto:${email}" style="color:${primaryColor};text-decoration:none">${email}</a>` : ""}
      ${website ? ` | <a href="https://${website}" style="color:${primaryColor};text-decoration:none">${website}</a>` : ""}
    </p>
  </td></tr>
</table>`;
    }

    // bold
    return `<table cellpadding="0" cellspacing="0" style="font-family:Arial,sans-serif;background:${primaryColor};border-radius:8px;padding:16px">
  <tr>
    <td style="padding-right:16px">
      ${avatarUrl ? `<img src="${avatarUrl}" width="70" height="70" style="border-radius:50%;border:3px solid white" />` : ""}
    </td>
    <td>
      <p style="margin:0;font-size:18px;font-weight:bold;color:white">${name}</p>
      <p style="margin:2px 0 8px;font-size:13px;color:rgba(255,255,255,0.8)">${title}</p>
      <p style="margin:0;font-size:12px;color:white">
        ${email ? `<a href="mailto:${email}" style="color:white;text-decoration:none">${email}</a>` : ""}
        ${phone ? ` | ${phone}` : ""}
      </p>
    </td>
  </tr>
</table>`;
  };

  const copyHtml = () => {
    navigator.clipboard.writeText(generateHtml());
  };

  const copyRich = () => {
    const html = generateHtml();
    const blob = new Blob([html], { type: "text/html" });
    navigator.clipboard.write([new ClipboardItem({ "text/html": blob })]);
  };

  return (
    <main className="min-h-screen p-6 md:p-10">
      <div className="max-w-5xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold">Email Signature Generator</h1>

        <div className="grid grid-cols-2 gap-6">
          {/* Editor */}
          <div className="space-y-4">
            <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 space-y-3">
              <h2 className="font-semibold">Details</h2>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="w-full rounded border px-3 py-2 dark:bg-gray-800" />
              <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" className="w-full rounded border px-3 py-2 dark:bg-gray-800" />
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full rounded border px-3 py-2 dark:bg-gray-800" />
              <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone" className="w-full rounded border px-3 py-2 dark:bg-gray-800" />
              <input type="text" value={website} onChange={(e) => setWebsite(e.target.value)} placeholder="Website" className="w-full rounded border px-3 py-2 dark:bg-gray-800" />
              <input type="text" value={avatarUrl} onChange={(e) => setAvatarUrl(e.target.value)} placeholder="Avatar URL" className="w-full rounded border px-3 py-2 dark:bg-gray-800" />
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 space-y-3">
              <h2 className="font-semibold">Style</h2>
              <div className="flex items-center gap-3">
                <input type="color" value={primaryColor} onChange={(e) => setPrimaryColor(e.target.value)} className="w-10 h-10 rounded cursor-pointer" />
                <span className="text-sm text-gray-500">Primary color</span>
              </div>
              <div className="flex gap-2">
                {(["modern", "minimal", "bold"] as const).map((t) => (
                  <button key={t} onClick={() => setTemplate(t)}
                    className={`px-4 py-2 rounded-lg text-sm capitalize ${template === t ? "bg-blue-600 text-white" : "bg-gray-100 dark:bg-gray-800"}`}>
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 space-y-3">
              <h2 className="font-semibold">Social Links</h2>
              {Object.entries(socials).map(([platform, url]) => (
                <input key={platform} type="url" value={url}
                  onChange={(e) => setSocials({ ...socials, [platform]: e.target.value })}
                  placeholder={`${platform} URL`} className="w-full rounded border px-3 py-2 dark:bg-gray-800 text-sm" />
              ))}
            </div>
          </div>

          {/* Preview */}
          <div className="space-y-4">
            <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800">
              <h2 className="font-semibold mb-4">Preview</h2>
              <div ref={signatureRef} className="p-4 bg-white rounded-lg" dangerouslySetInnerHTML={{ __html: generateHtml() }} />
            </div>

            <div className="flex gap-3">
              <button onClick={copyHtml} className="flex-1 py-2 bg-blue-600 text-white rounded-lg font-medium">
                Copy HTML
              </button>
              <button onClick={copyRich} className="flex-1 py-2 bg-gray-800 text-white rounded-lg font-medium">
                Copy Rich Text
              </button>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800">
              <h3 className="text-sm font-semibold mb-2">HTML Code</h3>
              <pre className="text-xs bg-gray-100 dark:bg-gray-800 p-3 rounded overflow-x-auto max-h-40">
                {generateHtml()}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
