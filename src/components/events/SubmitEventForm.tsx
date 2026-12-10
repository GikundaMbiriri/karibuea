"use client";

import Link from "next/link";
import { FormEvent, type ReactNode, useState } from "react";

const categories = [
  "Children & Family",
  "Food & Drink",
  "Conferences/Expos/Trade Shows",
  "Fashion & Shopping",
  "Free Events",
  "Galleries & Exhibits",
  "Lectures, Luncheons and Workshops",
  "Music & Concerts",
  "Outdoors",
  "Seasonal and Holiday Festivals",
  "Sports",
  "Theater & Dance",
  "Auto Racing",
  "Baseball",
  "Basketball",
  "Football",
  "Golf",
  "Hockey",
  "Run/Walk/Marathon",
  "Soccer",
  "Martial Arts",
  "Volleyball",
  "Cheerleading",
  "Wrestling",
  "Bowling",
  "Boxing",
  "Tennis",
  "Motor Sports",
  "Comedy",
  "Arts & Culture",
  "Mother's Day",
  "Nightlife",
  "Halloween",
  "Pet/Dog Friendly Events",
  "Galas",
  "Fundraising and Philanthropic Event",
  "Independence Day",
  "Father's Day",
  "Labor Day",
  "Health & Wellness",
  "eSports",
  "Valentine's Day",
  "St. Patrick's Day",
  "New Year's Eve",
  "Film & Television",
  "Robotics",
  "Rugby",
  "Weekend Picks",
  "LGBTQ+",
  "Tours",
  "Group Outings",
  "Historical",
  "Oktoberfest",
  "Festival/Party",
  "Plays and Musicals",
  "Easter",
  "Biking/Cycling",
];

export default function SubmitEventForm() {
  const [submitted, setSubmitted] = useState(false);
  const [allDay, setAllDay] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [description, setDescription] = useState("");
  const [imageName, setImageName] = useState("");

  function toggleCategory(cat: string) {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat],
    );
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (selectedCategories.length === 0) return;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="border border-[#00aee6]/30 bg-[#00aee6]/5 px-6 py-10 text-center sm:px-8 sm:py-12">
        <h2 className="mb-3 text-2xl font-extrabold uppercase tracking-wide text-[#00aee6]">
          Event Submitted
        </h2>
        <p className="mx-auto mb-8 max-w-md text-sm leading-relaxed text-[#00aee6]">
          Thanks! Your event was received and is usually approved within 72
          business hours.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/events"
            className="inline-flex bg-[#00aee6] px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-90"
          >
            Back to Events
          </Link>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="inline-flex border border-[#00aee6] px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-[#00aee6] transition-opacity hover:opacity-70"
          >
            Submit Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <BoxedField label="Event Name (Required)" htmlFor="eventName">
        <input
          id="eventName"
          name="eventName"
          type="text"
          required
          placeholder="Name of the event"
          className={boxInputClass}
        />
      </BoxedField>

      <label className="flex cursor-pointer items-center gap-2.5">
        <input
          type="checkbox"
          name="allDay"
          checked={allDay}
          onChange={(e) => setAllDay(e.target.checked)}
          className="h-4 w-4 shrink-0 accent-[#00aee6]"
        />
        <span className="text-[11px] font-bold uppercase tracking-widest text-[#00aee6] sm:text-xs">
          All Day Event
        </span>
      </label>

      <BoxedField label="Start Date (Required)" htmlFor="startDate">
        <DateInput id="startDate" name="startDate" required />
      </BoxedField>

      <BoxedField label="End Date (Required)" htmlFor="endDate">
        <DateInput id="endDate" name="endDate" required />
      </BoxedField>

      <BoxedField label="Start Time Date (Required)" htmlFor="startTimeDate">
        <DateInput id="startTimeDate" name="startTimeDate" required />
      </BoxedField>

      <fieldset>
        <legend className="mb-1 text-[11px] font-bold uppercase tracking-widest text-[#00aee6] sm:text-xs">
          Event Categories
        </legend>
        <p className="mb-4 text-sm text-[#00aee6]">
          Please select at least one category.
        </p>
        <ul className="columns-1 gap-x-8 sm:columns-2 lg:columns-3">
          {categories.map((cat) => (
            <li key={cat} className="mb-2.5 break-inside-avoid">
              <label className="flex cursor-pointer items-start gap-2.5">
                <input
                  type="checkbox"
                  name="categories"
                  value={cat}
                  checked={selectedCategories.includes(cat)}
                  onChange={() => toggleCategory(cat)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[#00aee6]"
                />
                <span className="text-sm leading-snug text-[#00aee6]">
                  {cat}
                </span>
              </label>
            </li>
          ))}
        </ul>
        {selectedCategories.length === 0 ? (
          <p className="mt-3 text-xs text-magenta">
            Select at least one category to continue.
          </p>
        ) : null}
      </fieldset>

      <UnderlineField
        label="Event Occurrence Description"
        hint="If the event repeats or has any special notes about date or time, please include those details here."
        htmlFor="occurrence"
      >
        <input
          id="occurrence"
          name="occurrence"
          type="text"
          placeholder="Ex. Held every Tuesday at 2pm until May 31"
          className={underlineInputClass}
        />
      </UnderlineField>

      <UnderlineField
        label="Event Description"
        hint="Max 1500 characters"
        htmlFor="description"
      >
        <textarea
          id="description"
          name="description"
          required
          rows={4}
          maxLength={1500}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter the description here."
          className={`${underlineInputClass} h-auto resize-y`}
        />
        <p className="mt-1 text-right text-xs text-[#00aee6]/70">
          {description.length}/1500
        </p>
      </UnderlineField>

      <div>
        <p className="mb-1 text-[11px] font-bold uppercase tracking-widest text-[#00aee6] sm:text-xs">
          Event Image
        </p>
        <p className="mb-3 text-sm text-[#00aee6]">
          Please upload a .jpg or .png image file that is at least 400 pixels
          wide. Please do not upload .tiff or .pdf files. Max file size is 1MB.
        </p>
        <div className="flex items-stretch border border-[#00aee6]/40">
          <span className="flex min-w-0 flex-1 items-center truncate px-3 text-sm text-black/40">
            {imageName || "No file chosen"}
          </span>
          <label className="cursor-pointer bg-[#00aee6] px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-90">
            Browse
            <input
              type="file"
              name="image"
              accept=".jpg,.jpeg,.png,image/jpeg,image/png"
              className="sr-only"
              onChange={(e) =>
                setImageName(e.target.files?.[0]?.name ?? "")
              }
            />
          </label>
        </div>
      </div>

      <UnderlineField label="Location" htmlFor="location">
        <input
          id="location"
          name="location"
          type="text"
          placeholder="Enter the location here."
          className={underlineInputClass}
        />
      </UnderlineField>

      <UnderlineField label="Street" htmlFor="street">
        <input
          id="street"
          name="street"
          type="text"
          placeholder="Street address"
          className={underlineInputClass}
        />
      </UnderlineField>

      <UnderlineField label="City" htmlFor="city">
        <input
          id="city"
          name="city"
          type="text"
          required
          placeholder="Event City"
          className={underlineInputClass}
        />
      </UnderlineField>

      <UnderlineField label="County" htmlFor="county">
        <input
          id="county"
          name="county"
          type="text"
          placeholder="County Name"
          className={underlineInputClass}
        />
      </UnderlineField>

      <UnderlineField label="Zip Code" htmlFor="zip">
        <input
          id="zip"
          name="zip"
          type="text"
          placeholder="Enter the Zip code here."
          className={underlineInputClass}
        />
      </UnderlineField>

      <UnderlineField
        label="Event Admission"
        hint="Enter the event admission price."
        htmlFor="admission"
      >
        <input
          id="admission"
          name="admission"
          type="text"
          placeholder="Enter the event admission price."
          className={underlineInputClass}
        />
      </UnderlineField>

      <UnderlineField label="Contact Name" htmlFor="contactName">
        <input
          id="contactName"
          name="contactName"
          type="text"
          placeholder="Your Contact Name"
          className={underlineInputClass}
        />
      </UnderlineField>

      <UnderlineField label="Contact Email (Required)" htmlFor="email">
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="email@domain.com"
          className={underlineInputClass}
        />
      </UnderlineField>

      <UnderlineField label="Contact Phone (Required)" htmlFor="phone">
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          placeholder="(254)"
          className={underlineInputClass}
        />
      </UnderlineField>

      <UnderlineField
        label="Facebook URL"
        hint="Include https:// in the URL. (ex. https://facebook.com)"
        htmlFor="facebook"
      >
        <input
          id="facebook"
          name="facebook"
          type="url"
          placeholder="https://"
          className={underlineInputClass}
        />
      </UnderlineField>

      <UnderlineField
        label="Twitter URL"
        hint="Include https:// in the URL. (ex. https://twitter.com)"
        htmlFor="twitter"
      >
        <input
          id="twitter"
          name="twitter"
          type="url"
          placeholder="https://"
          className={underlineInputClass}
        />
      </UnderlineField>

      <UnderlineField
        label="Event Website"
        hint="Include https:// in the URL. (ex. https://karibuonline.com)"
        htmlFor="website"
      >
        <input
          id="website"
          name="website"
          type="url"
          placeholder="https://"
          className={underlineInputClass}
        />
      </UnderlineField>

      <UnderlineField
        label="Event Ticket URL"
        hint="Include https:// in the URL. (ex. https://karibuonline.com)"
        htmlFor="tickets"
      >
        <input
          id="tickets"
          name="tickets"
          type="url"
          placeholder="https://"
          className={underlineInputClass}
        />
      </UnderlineField>

      <div
        role="group"
        aria-labelledby="captcha-label"
        className="mt-4 flex w-full max-w-[304px] items-center justify-between gap-4 rounded border border-[#d3d3d3] bg-[#f9f9f9] px-3 py-3 shadow-sm"
      >
        <label
          htmlFor="captcha"
          className="flex cursor-pointer items-center gap-3"
        >
          <input
            type="checkbox"
            required
            id="captcha"
            name="captcha"
            className="h-7 w-7 shrink-0 rounded-sm border-2 border-[#c1c1c1] bg-white accent-[#1a73e8]"
          />
          <span id="captcha-label" className="text-[14px] text-[#202124]">
            I&apos;m not a robot
          </span>
        </label>
        <div className="flex flex-col items-center text-center">
          <svg
            width="28"
            height="28"
            viewBox="0 0 64 64"
            aria-hidden
            className="mb-0.5"
          >
            <path fill="#1c3aa9" d="M32 6l22 12v16c0 14-9 26-22 30C19 60 10 48 10 34V18L32 6z" />
            <path fill="#4285f4" d="M32 12l16 9v12c0 10-7 19-16 22-9-3-16-12-16-22V21l16-9z" />
            <path fill="#fff" d="M28 34l-5-5 3-3 2 2 8-8 3 3-11 11z" />
          </svg>
          <span className="text-[10px] font-medium text-[#555]">reCAPTCHA</span>
          <span className="text-[8px] text-[#555]">Privacy · Terms</span>
        </div>
      </div>

      <div className="pt-4">
        <button
          type="submit"
          className="inline-flex bg-[#00aee6] px-6 py-3 text-xs font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-90"
        >
          Submit This Event
        </button>
      </div>
    </form>
  );
}

const boxInputClass =
  "h-11 w-full border border-[#00aee6]/45 bg-white px-3 text-sm text-ink outline-none placeholder:text-black/35 focus:border-[#00aee6]";

const underlineInputClass =
  "w-full border-0 border-b border-[#00aee6]/50 bg-transparent px-0 py-2.5 text-sm text-ink outline-none placeholder:text-black/35 focus:border-[#00aee6]";

function BoxedField({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-2 block text-[11px] font-bold uppercase tracking-widest text-[#00aee6] sm:text-xs"
      >
        {label}
      </label>
      {children}
    </div>
  );
}

function UnderlineField({
  label,
  hint,
  htmlFor,
  children,
}: {
  label: string;
  hint?: string;
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <div className="border-b border-transparent pb-1">
      <label
        htmlFor={htmlFor}
        className="mb-1 block text-[11px] font-bold uppercase tracking-widest text-[#00aee6] sm:text-xs"
      >
        {label}
      </label>
      {hint ? (
        <p className="mb-2 text-sm text-[#00aee6]">{hint}</p>
      ) : null}
      {children}
    </div>
  );
}

function DateInput({
  id,
  name,
  required,
}: {
  id: string;
  name: string;
  required?: boolean;
}) {
  return (
    <div className="relative">
      <input
        id={id}
        name={name}
        type="date"
        required={required}
        className={`${boxInputClass} pr-10 [color-scheme:light]`}
      />
      <span
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#00aee6]"
        aria-hidden
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <rect x="3" y="5" width="18" height="16" rx="1" />
          <path d="M3 9h18M8 3v4M16 3v4" />
        </svg>
      </span>
    </div>
  );
}
