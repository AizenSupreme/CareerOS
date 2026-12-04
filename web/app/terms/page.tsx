import type { Metadata } from "next";
import { SimplePage } from "@/components/simple-page";

export const metadata: Metadata = {
  title: "Terms of use (placeholder)",
};

export default function TermsPage() {
  return (
    <SimplePage
      title="Terms of use"
      intro="This is a placeholder, not a finished terms document. It exists so the sign-up form’s terms link goes somewhere real."
    >
      <p>
        <strong className="font-semibold text-ink">
          There is no service to use yet.
        </strong>{" "}
        CareerOS is an early preview built against a written specification. The
        registration screen does not create accounts, so no agreement is formed
        by submitting it.
      </p>
      <p>
        Before real accounts are enabled, this page will have to state: who
        operates the service, acceptable use, what the guidance does and does not
        promise, limits of liability, and how changes to the terms are announced.
      </p>
      <p>
        Career guidance in CareerOS is informational. It is not a guarantee of
        employment, salary or admission outcomes.
      </p>
    </SimplePage>
  );
}
