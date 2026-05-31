import Button from "@/components/ui/Button";
import Wrapper from "./layout/Wrapper";

export default function ContactedSection({ data }) {
  if (!data) return null;

  const steps = [
    {
      number: data.step1number,
      title: data.step1title,
      text: data.verifytext,
    },
    {
      number: data.discussnumber,
      title: data.discusstitle,
      text: data.discusstext,
    },
    {
      number: data.agreenumber,
      title: data.agreetitle,
      text: data.agreetext,
    },
  ];

  return (
    <section className="py-20 max-sm:py-10">
      <Wrapper>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <span className="w-6 h-px bg-secondary" />
              <span className="text-xs font-medium tracking-widest uppercase text-secondary">
                {data.contactedeyebrow}
              </span>
            </div>
            <h2 className="text-main text-4xl sm:text-5xl  leading-tight">
              {data.contactedtitle}
            </h2>
            <p className="text-text text-base leading-relaxed">
              {data.contacteddescription}
            </p>
            <div className="flex items-center gap-3 flex-wrap">
              <Button
                label={data.contactedcta1label}
                href="/for-individual-customers/how-can-we-help"
                variant="primary"
              />
              <Button
                label={data.contactedcta2label}
                href="/for-individual-customers/faq"
                variant="ghost"
              />
            </div>
          </div>

          <div className="flex flex-col">
            {steps.map((step, index) => (
              <div key={index} className="flex gap-6">
                <div className="flex flex-col items-center shrink-0 w-8">
                  <span className="text-sm  text-secondary tabular-nums">
                    {step.number}
                  </span>
                  {index < steps.length - 1 && (
                    <div className="w-px flex-1 bg-[#eef1f6] my-2" />
                  )}
                </div>
                <div
                  className={`flex flex-col gap-2 ${index < steps.length - 1 ? "pb-10" : ""}`}
                >
                  <h3 className="text-base  text-main">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-text">
                    {step.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Wrapper>
    </section>
  );
}
