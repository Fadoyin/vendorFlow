export default function CallToAction() {
  return (
    <section id="contact" className="bg-revtrack-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-revtrack-text-primary sm:text-4xl">
            Ready to Transform Your Inventory & Vendor Management?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-revtrack-text-secondary">
            Join countless businesses already experiencing the power of streamlined operations. Sign up today!
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <a
              href="/auth"
              className="revtrack-button-secondary"
            >
              Talk to Sales
            </a>
            <a
              href="/auth"
              className="revtrack-button-primary"
            >
              Sign Up Today! <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
