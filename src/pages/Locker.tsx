import { useMemo, useRef, useState, type ChangeEvent } from "react";
import { Link } from "react-router";
import { Eyebrow, NextStop, Reveal } from "../components";
import {
  createDocumentRecord,
  DOCUMENT_CATEGORIES,
  type DocumentCategory,
  type LockerDocument,
} from "../services/locker";

const categoryDescriptions: Record<DocumentCategory, string> = {
  Identity: "Identity proofs and personal records",
  "Property papers": "Title deeds, land records and approvals",
  Agreements: "Sale, rental and legal agreements",
  Financial: "Loan, payment and tax documents",
  Other: "Anything else you want to keep organised",
};

const formatSize = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

export default function Locker() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [documents, setDocuments] = useState<LockerDocument[]>([]);
  const [category, setCategory] = useState<DocumentCategory>("Property papers");
  const [filter, setFilter] = useState<DocumentCategory | "All">("All");
  const [shareConsent, setShareConsent] = useState(false);
  const [notice, setNotice] = useState("");

  const visibleDocuments = useMemo(
    () => documents.filter((document) => filter === "All" || document.category === filter),
    [documents, filter],
  );

  function addFiles(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    if (!files.length) return;
    const added = files.map((file) => createDocumentRecord(file, category));
    setDocuments((current) => [...added, ...current]);
    setNotice(`${added.length} document ${added.length === 1 ? "record" : "records"} added to this preview. No file was uploaded.`);
    event.target.value = "";
  }

  function updateDocument(id: string, changes: Partial<Pick<LockerDocument, "name" | "category">>) {
    setDocuments((current) => current.map((document) =>
      document.id === id ? { ...document, ...changes } : document,
    ));
  }

  function removeDocument(id: string) {
    setDocuments((current) => current.filter((document) => document.id !== id));
    setNotice("Document record removed from this preview.");
  }

  function requestSharing() {
    if (!documents.length || !shareConsent) return;
    setNotice("Sharing is not connected in this prototype. No document or permission was sent.");
  }

  return (
    <div>
      <section className="pt-40 md:pt-48 pb-16 px-6 md:px-14 max-w-6xl mx-auto">
        <Reveal>
          <Eyebrow>Housing Locker · Your private space</Eyebrow>
          <h1 className="font-serif font-light text-6xl md:text-8xl leading-[.95]">
            Your papers. <em className="text-clay">In your hands.</em>
          </h1>
          <p className="mt-8 max-w-2xl text-ink/60 font-light leading-loose">
            Keep the important parts of your home journey organised. Add document records, group them by type and decide when you are ready to share.
          </p>
        </Reveal>
      </section>

      <section className="px-4 md:px-14 pb-28">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-12 gap-8">
            <div className="md:col-span-4">
              <div className="bg-ink text-bone p-7 md:p-8">
                <Eyebrow light>Private by design</Eyebrow>
                <h2 className="font-serif font-light text-3xl mt-4">Start your locker.</h2>
                <p className="text-bone/60 text-sm leading-loose mt-4">
                  Choose a category, then select files to create document records in this preview.
                </p>
                <label className="block mt-8 text-[9px] tracking-[.25em] uppercase text-bone/55" htmlFor="document-category">Document category</label>
                <select id="document-category" value={category} onChange={(event) => setCategory(event.target.value as DocumentCategory)} className="w-full mt-2 bg-transparent border border-bone/30 px-3 py-3 text-sm text-bone outline-none">
                  {DOCUMENT_CATEGORIES.map((item) => <option key={item} value={item} className="text-ink">{item}</option>)}
                </select>
                <button type="button" onClick={() => inputRef.current?.click()} className="w-full mt-5 bg-bone text-ink px-5 py-4 text-[10px] tracking-[.22em] uppercase hover:bg-clay hover:text-bone transition-colors">
                  Add documents ↗
                </button>
                <input ref={inputRef} type="file" multiple accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx,.xls,.xlsx" onChange={addFiles} className="sr-only" aria-label="Choose documents" />
                <p className="mt-4 text-[10px] text-bone/40 leading-relaxed">PDF, images and Office documents · multiple files supported</p>
              </div>

              <div className="mt-6 border border-ink/15 p-6">
                <p className="text-[9px] tracking-[.25em] uppercase text-clay">Access is yours to decide</p>
                <h3 className="font-serif text-2xl mt-3">No silent sharing.</h3>
                <p className="text-sm text-ink/55 leading-loose mt-3">A future connected locker should ask you before any person or service can access a document.</p>
                <label className="flex items-start gap-3 mt-5 text-sm text-ink/70 leading-relaxed">
                  <input type="checkbox" checked={shareConsent} onChange={(event) => setShareConsent(event.target.checked)} className="mt-1 size-4 accent-clay shrink-0" />
                  I explicitly consent to sharing my selected document records for a specific request.
                </label>
                <button type="button" onClick={requestSharing} disabled={!shareConsent || documents.length === 0} className="w-full mt-5 border border-ink/25 px-4 py-3 text-[9px] tracking-[.2em] uppercase disabled:opacity-30 hover:border-ink transition-colors">
                  Preview sharing permission
                </button>
                <p className="mt-3 text-[10px] text-ink/40 leading-relaxed">This control demonstrates consent only. It does not grant access or transmit files.</p>
              </div>
            </div>

            <div className="md:col-span-8">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/15 pb-5">
                <div>
                  <Eyebrow>Your documents</Eyebrow>
                  <h2 className="font-serif font-light text-4xl mt-2">The locker</h2>
                </div>
                <p className="text-[10px] tracking-[.2em] uppercase text-ink/45">{documents.length} {documents.length === 1 ? "record" : "records"}</p>
              </div>

              <div className="flex flex-wrap gap-2 py-5">
                {(["All", ...DOCUMENT_CATEGORIES] as const).map((item) => (
                  <button key={item} type="button" onClick={() => setFilter(item)} aria-pressed={filter === item} className={`px-3 py-2 text-[9px] tracking-[.15em] uppercase border transition-colors ${filter === item ? "bg-ink text-bone border-ink" : "border-ink/20 text-ink/55 hover:border-ink"}`}>
                    {item}
                  </button>
                ))}
              </div>

              {notice && <p role="status" className="mb-5 border-l-2 border-clay pl-4 py-2 text-sm text-ink/65">{notice}</p>}

              {visibleDocuments.length === 0 ? (
                <div className="border border-dashed border-ink/25 px-6 py-16 text-center">
                  <p className="font-serif text-3xl font-light">{documents.length ? "Nothing in this category yet." : "A place for the important things."}</p>
                  <p className="mt-3 text-sm text-ink/50 leading-loose max-w-md mx-auto">{documents.length ? "Choose another category or add a new document record." : "Your locker is empty. Add a document to see how your personal archive will be organised."}</p>
                  {!documents.length && <button type="button" onClick={() => inputRef.current?.click()} className="mt-7 text-[10px] tracking-[.2em] uppercase underline underline-offset-4">Choose a document</button>}
                </div>
              ) : (
                <div className="border-t border-ink/15">
                  {visibleDocuments.map((document) => (
                    <article key={document.id} className="grid sm:grid-cols-[1fr_auto] gap-5 border-b border-ink/15 py-6">
                      <div className="min-w-0">
                        <p className="text-[9px] tracking-[.2em] uppercase text-clay">{document.category} · {formatSize(document.size)}</p>
                        <label className="block mt-2">
                          <span className="sr-only">Document name</span>
                          <input value={document.name} onChange={(event) => updateDocument(document.id, { name: event.target.value })} className="w-full bg-transparent font-serif text-2xl font-light outline-none border-b border-transparent focus:border-ink/30" />
                        </label>
                        <p className="mt-2 text-[10px] text-ink/40">Added {new Date(document.addedAt).toLocaleDateString()} · Metadata only</p>
                      </div>
                      <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3">
                        <label>
                          <span className="sr-only">Change document category</span>
                          <select value={document.category} onChange={(event) => updateDocument(document.id, { category: event.target.value as DocumentCategory })} className="max-w-[150px] bg-transparent border border-ink/20 px-2 py-2 text-[10px] text-ink/65 outline-none">
                            {DOCUMENT_CATEGORIES.map((item) => <option key={item} value={item}>{item}</option>)}
                          </select>
                        </label>
                        <button type="button" onClick={() => removeDocument(document.id)} className="text-[9px] tracking-[.2em] uppercase text-ink/45 hover:text-clay">Remove</button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="mt-16 bg-clay/10 p-6 md:p-8">
            <p className="text-[9px] tracking-[.25em] uppercase text-clay">Prototype & security notice</p>
            <h2 className="font-serif text-2xl md:text-3xl font-light mt-3">No real documents are stored or uploaded.</h2>
            <p className="mt-3 max-w-3xl text-sm text-ink/60 leading-loose">
              This is a frontend demonstration. It reads only each selected file's name, type and size to create an in-memory record; the file contents are discarded. Records disappear when you leave or refresh this page. Do not select sensitive identity, financial or property documents here. A production locker requires authenticated private storage, encryption, server-side access controls, audit logs, malware scanning, retention rules and a tested consent workflow.
            </p>
          </div>
        </div>
      </section>

      <NextStop to="/experience" eyebrow="Continue your journey" title="The Experience" img="/img/heritage.webp" blurb="Arrange a private viewing, on your terms." />
    </div>
  );
}
