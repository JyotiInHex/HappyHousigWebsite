import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Eyebrow, Reveal } from "../components";
import {
  DEFAULT_CONTACT_PREFERENCES,
  readContactPreferences,
  saveContactPreferences,
  type ContactPreferences,
} from "../utils/contactPreferences";

export default function Privacy() {
  const [preferences, setPreferences] = useState<ContactPreferences>(
    DEFAULT_CONTACT_PREFERENCES,
  );
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setPreferences(readContactPreferences());
  }, []);

  const update = (key: keyof Pick<
    ContactPreferences,
    "viewingCall" | "viewingWhatsApp" | "propertyUpdates"
  >) => (checked: boolean) => {
    setPreferences((current) => ({ ...current, [key]: checked }));
    setSaved(false);
  };

  const persist = () => {
    const next = saveContactPreferences({
      viewingCall: preferences.viewingCall,
      viewingWhatsApp: preferences.viewingWhatsApp,
      propertyUpdates: preferences.propertyUpdates,
    });
    setPreferences(next);
    setSaved(true);
  };

  const revokeAll = () => {
    const next = saveContactPreferences({
      viewingCall: false,
      viewingWhatsApp: false,
      propertyUpdates: false,
    });
    setPreferences(next);
    setSaved(true);
  };

  const controls = [
    {
      key: "viewingCall" as const,
      title: "Phone call for a viewing",
      description:
        "Allow a call only to confirm a private viewing you request. This does not cover unrelated marketing calls.",
    },
    {
      key: "viewingWhatsApp" as const,
      title: "WhatsApp about a viewing",
      description:
        "Allow WhatsApp messages related to a private viewing you request.",
    },
    {
      key: "propertyUpdates" as const,
      title: "Occasional property updates",
      description:
        "Allow occasional messages about properties and housing updates. This is optional.",
    },
  ];

  return (
    <div>
      <section className="pt-44 pb-16 px-6 md:px-14 max-w-5xl">
        <Reveal>
          <Eyebrow>Your choices</Eyebrow>
          <h1 className="font-serif font-light text-6xl md:text-8xl leading-[.98]">
            Your contact. <em className="text-clay">Your terms.</em>
          </h1>
          <p className="mt-8 max-w-2xl text-ink/60 leading-loose">
            Choose how Happy Housing may contact you. Viewing-related contact
            and optional property updates are separate choices. You can change
            or withdraw these preferences at any time.
          </p>
        </Reveal>
      </section>

      <section className="px-6 md:px-14 pb-32 max-w-5xl">
        <div className="border-t border-ink/15">
          {controls.map((control) => (
            <label
              key={control.key}
              className="flex items-start justify-between gap-8 border-b border-ink/15 py-8 cursor-pointer"
            >
              <span className="max-w-2xl">
                <span className="block font-serif text-2xl md:text-3xl">
                  {control.title}
                </span>
                <span className="block mt-2 text-sm text-ink/55 leading-relaxed">
                  {control.description}
                </span>
              </span>
              <input
                type="checkbox"
                checked={preferences[control.key]}
                onChange={(event) => update(control.key)(event.target.checked)}
                className="mt-2 size-5 shrink-0 accent-clay"
              />
            </label>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <button
            type="button"
            onClick={persist}
            className="bg-ink text-bone px-8 py-4 text-[11px] tracking-[.25em] uppercase hover:bg-clay transition-colors"
          >
            Save preferences
          </button>
          <button
            type="button"
            onClick={revokeAll}
            className="border border-ink/30 px-8 py-4 text-[11px] tracking-[.25em] uppercase hover:border-ink transition-colors"
          >
            Withdraw all permissions
          </button>
        </div>

        {saved && (
          <p role="status" className="mt-5 text-sm text-clay">
            Your choices have been updated in this browser.
          </p>
        )}

        <div className="mt-16 border-l-2 border-clay pl-6 max-w-2xl">
          <h2 className="font-serif text-2xl">A note about this prototype</h2>
          <p className="mt-3 text-sm text-ink/60 leading-loose">
            These settings are stored only in this browser using local storage.
            They are not sent to a Happy Housing server, and they do not yet
            update a central contact list. Clearing this browser's site data
            will remove the saved settings. A production release needs a
            backend consent record and a verified withdrawal workflow.
          </p>
        </div>

        <Link
          to="/experience"
          className="group inline-flex items-center gap-4 mt-12 text-[11px] tracking-[.25em] uppercase"
        >
          Return to private viewings
          <span className="block h-px w-10 bg-ink transition-all duration-500 group-hover:w-20" />
        </Link>
      </section>
    </div>
  );
}
