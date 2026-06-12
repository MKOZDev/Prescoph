// WhyPresco.js
import Headline from "../ui/Headline";
import FeatureGrid from "./FeatureGrid";
import Wrapper from "./layout/Wrapper";

export default function WhyPresco({ data, items }) {
  if (!data) return null;

  return (
    <section className="py-20 max-sm:py-10">
      <Wrapper>
        <Headline
          eyebrow={data.whytitle}
          title={data.whysubtitle}
          className="max-w-[760px]"
        />
        <p className="text-xl text-text max-w-[760px] mt-[-20px] mb-12 max-sm:mb-10 max-sm:mt-[-10px] max-sm:text-base">
          {data.whydescription}
        </p>
        <FeatureGrid items={items} />
      </Wrapper>
    </section>
  );
}
