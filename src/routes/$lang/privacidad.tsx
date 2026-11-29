import { createFileRoute } from "@tanstack/react-router";

import { useI18n } from "@/lib/i18n";
import { buildSeo, type Locale } from "@/lib/seo";

type Section = {
  title: string;
  body?: string[];
  items?: string[];
  link?: { href: string; label: string };
};

const SEO = {
  es: {
    title: "Privacidad de Landres Orca | LANDRES",
    description:
      "Política de privacidad de Landres Orca, el conector privado de Google para el asistente de IA de Landres Creative.",
  },
  en: {
    title: "Landres Orca privacy | LANDRES",
    description:
      "Privacy policy for Landres Orca, the private Google connector for the Landres Creative AI assistant.",
  },
} as const;

const SECTIONS: Record<Locale, Section[]> = {
  es: [
    {
      title: "Quién es el responsable",
      body: [
        "Landres Creative (Luis Alexis Hernández) es el responsable de esta aplicación y de esta política. Contacto: landres.creative@gmail.com.",
        "Esta política cubre «Landres Orca», un conector privado que autoriza a un asistente de IA instalado en tu equipo a usar tu propia cuenta de Google.",
      ],
    },
    {
      title: "Qué es y qué no es",
      body: [
        "Landres Orca no es un servicio público, no tiene registro de usuarios y no ofrece cuentas a terceros. Es una aplicación de escritorio que tú autorizas en tu equipo para que tu asistente trabaje con tus datos.",
        "No está afiliada a Google. Google y los nombres de sus servicios son marcas de Google LLC.",
      ],
    },
    {
      title: "Qué datos de Google usa",
      items: [
        "Gmail: leer mensajes, hilos y metadatos, y crear borradores o enviar correos cuando se lo pides.",
        "Calendar: leer, crear y editar eventos y calendarios.",
        "Drive: leer y escribir los archivos y carpetas que le indiques.",
      ],
      body: [
        "Solo se accede a los permisos que aceptas en la pantalla de consentimiento de Google. Puedes conceder unos y negar otros.",
      ],
    },
    {
      title: "Para qué se usan",
      body: [
        "Para delegar tareas de tu propio trabajo: resumir correo, preparar respuestas, ordenar la agenda, buscar o crear archivos y redactar documentos.",
        "Los datos no se usan para publicidad, elaboración de perfiles ni venta a terceros.",
      ],
    },
    {
      title: "Dónde se guarda y quién lo procesa",
      body: [
        "Los tokens de acceso se guardan en tu equipo, en el almacén local que usa Orca; no hay un servidor propio de Landres Creative que los reciba.",
        "El contenido que el asistente lee o redacta puede enviarse al proveedor de modelos de IA que tú configures. Ese proveedor lo eliges tú y se rige por su propia política de privacidad.",
      ],
    },
    {
      title: "Uso limitado de las APIs de Google",
      body: [
        "El uso de la información recibida de las APIs de Google se ajusta a la Política de Datos de Usuario de los Servicios de las APIs de Google, incluidos los requisitos de Uso Limitado. No se vende, no se usa para publicidad y no se comparte salvo lo descrito aquí o por obligación legal.",
      ],
    },
    {
      title: "Conservación y eliminación",
      body: [
        "Los datos se conservan mientras el conector siga autorizado. Puedes revocar el acceso cuando quieras desde tu cuenta de Google y borrar los tokens locales; al revocarlos, la aplicación deja de acceder de inmediato.",
      ],
      link: {
        href: "https://myaccount.google.com/permissions",
        label: "Revocar el acceso en tu cuenta de Google",
      },
    },
    {
      title: "Seguridad",
      body: [
        "Los tokens viven en el perfil local de tu equipo, la comunicación con Google va por HTTPS y el acceso queda limitado a esa máquina. Ningún sistema es infalible: activa la verificación en dos pasos en tu cuenta.",
      ],
    },
    {
      title: "Tus derechos",
      body: [
        "Puedes pedir acceso, corrección o eliminación de los datos escribiendo a landres.creative@gmail.com. También puedes reclamar ante la autoridad de protección de datos que te corresponda.",
      ],
    },
    {
      title: "Cambios",
      body: [
        "Cualquier cambio se publicará en esta página con su fecha. Última actualización: 28 de noviembre de 2026.",
      ],
    },
  ],
  en: [
    {
      title: "Who is responsible",
      body: [
        "Landres Creative (Luis Alexis Hernández) is responsible for this application and this policy. Contact: landres.creative@gmail.com.",
        "This policy covers “Landres Orca”, a private connector that lets an AI assistant installed on your computer use your own Google account.",
      ],
    },
    {
      title: "What it is and what it is not",
      body: [
        "Landres Orca is not a public service, has no user sign-up and offers no accounts to third parties. It is a desktop application you authorize on your own computer so your assistant can work with your data.",
        "It is not affiliated with Google. Google and its service names are trademarks of Google LLC.",
      ],
    },
    {
      title: "Which Google data it uses",
      items: [
        "Gmail: read messages, threads and metadata, and create drafts or send email when you ask it to.",
        "Calendar: read, create and edit events and calendars.",
        "Drive: read and write the files and folders you point it to.",
      ],
      body: [
        "Only the permissions you accept on Google's consent screen are granted. You can allow some and deny others.",
      ],
    },
    {
      title: "What it is used for",
      body: [
        "To delegate tasks in your own work: summarizing email, preparing replies, organizing your calendar, finding or creating files, and drafting documents.",
        "The data is not used for advertising, profiling or sale to third parties.",
      ],
    },
    {
      title: "Where it is stored and who processes it",
      body: [
        "Access tokens are stored on your computer, in the local store Orca uses; Landres Creative has no server of its own that receives them.",
        "Content the assistant reads or drafts may be sent to the AI model provider you configure. You choose that provider and it is governed by its own privacy policy.",
      ],
    },
    {
      title: "Limited Use of Google APIs",
      body: [
        "Landres Orca's use of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements. The data is not sold, not used for advertising, and not shared except as described here or as required by law.",
      ],
    },
    {
      title: "Retention and deletion",
      body: [
        "Data is retained while the connector remains authorized. You can revoke access at any time from your Google account and delete the local tokens; once revoked, the application stops accessing your data immediately.",
      ],
      link: {
        href: "https://myaccount.google.com/permissions",
        label: "Revoke access in your Google account",
      },
    },
    {
      title: "Security",
      body: [
        "Tokens live in your computer's local profile, communication with Google uses HTTPS, and access is limited to that machine. No system is infallible: enable two-step verification on your account.",
      ],
    },
    {
      title: "Your rights",
      body: [
        "You can request access to, correction of, or deletion of your data by writing to landres.creative@gmail.com. You may also complain to your local data protection authority.",
      ],
    },
    {
      title: "Changes",
      body: [
        "Any change will be published on this page with its date. Last updated: November 28, 2026.",
      ],
    },
  ],
};

export const Route = createFileRoute("/$lang/privacidad")({
  head: ({ params }) => {
    const lang = params.lang as Locale;
    return buildSeo({
      lang,
      path: "/privacidad",
      type: "website",
      ...SEO[lang],
    });
  },
  component: PrivacyPage,
});

function PrivacyPage() {
  const { lang } = useI18n();
  const sections = SECTIONS[lang];
  const title = lang === "es" ? "Privacidad de" : "Privacy of";

  return (
    <main className="grain min-h-screen bg-canvas text-ink">
      <header className="px-6 pb-12 pt-36 md:pt-44">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            {lang === "es" ? "Legal" : "Legal"}
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-tight tracking-tight md:text-6xl">
            {title} <span className="italic text-accent">Landres Orca</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg font-light leading-relaxed text-ink/70">
            {lang === "es"
              ? "Cómo trata tus datos el conector de Google de tu asistente."
              : "How your assistant's Google connector handles your data."}
          </p>
        </div>
      </header>

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-4xl space-y-10">
          {sections.map((section) => (
            <article key={section.title} className="border-t border-ink/10 pt-8">
              <h2 className="font-serif text-2xl tracking-tight md:text-3xl">{section.title}</h2>

              {section.body?.map((paragraph) => (
                <p key={paragraph} className="mt-4 text-base leading-relaxed text-ink/75">
                  {paragraph}
                </p>
              ))}

              {section.items ? (
                <ul className="mt-4 space-y-2 text-base leading-relaxed text-ink/75">
                  {section.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              {section.link ? (
                <a
                  href={section.link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent underline-offset-4 hover:underline"
                >
                  {section.link.label}
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
