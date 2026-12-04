import type { Metadata } from "next";
import { SimplePage } from "@/components/simple-page";

export const metadata: Metadata = {
  title: "Privacy notice (placeholder)",
};

export default function PrivacyPage() {
  return (
    <SimplePage
      title="Privacy notice"
      intro="This is a placeholder, not a finished privacy notice. It exists so the sign-up form’s privacy link goes somewhere real."
    >
      <p>
        <strong className="font-semibold text-ink">
          CareerOS does not collect account data today.
        </strong>{" "}
        Accounts are not implemented: the registration screen validates input in
        your browser, sends only an email address to a placeholder endpoint, and
        stores nothing. No cookies are set and no analytics are loaded.
      </p>
      <p>
        Before real accounts are enabled, this page will have to state: what data
        is collected and why, how long it is kept, how you can review, correct or
        delete it, which processors receive it, and how to contact the operator.
      </p>
      <p>
        That work is tracked against SRS NFR-07 (collect only necessary data) and
        SRS §8 (security and privacy requirements).
      </p>
    </SimplePage>
  );
}
