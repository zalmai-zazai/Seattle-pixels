import PricingPlans from "../common/PricingPlans";

function Pricing() {
  return (
    <>
      <div className="grid place-items-center bg-base-100 w-full py-20 lg:py-28">
        <div className="max-w-7xl w-full px-4 sm:px-6 lg:px-8 content-center justify-center">
          <div className="text-center">
            <span className="section-eyebrow">Packages</span>
            <h2 className="section-title">Pick the package that fits</h2>
          </div>
          <p className="text-lg text-base-content/70 text-center mt-4 max-w-3xl mx-auto">
            Every business is unique. Get a personalized quote tailored to your
            specific needs and goals.
          </p>
          <PricingPlans />
        </div>
      </div>
    </>
  );
}

export default Pricing;
