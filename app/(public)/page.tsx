// this page should be used only as a splash page to decide where a user should be navigated to
// when logged in --> to /heists
// when not logged in --> to /login

import { Clock8 } from "lucide-react"

export default function Home() {
  return (
    <div className="center-content">
      <div className="page-content">
        <h1>
          P<Clock8 className="logo" strokeWidth={2.75} />cket Heist
        </h1>
        <div>Tiny missions. Big office mischief.</div>
        <p>
          Welcome to Pocket Heist — the ultimate tool for coordinating sneaky
          office shenanigans. Assign covert missions to your colleagues, track
          their progress, and climb the ranks of workplace chaos. Whether
          you&apos;re hiding someone&apos;s stapler or orchestrating a full desk
          takeover, we&apos;ve got you covered.
        </p>
        <p>Sign in to view your active heists, or create an account to start plotting.</p>
      </div>
    </div>
  )
}
