import Headline from "../ui/Headline";
import FeatureGrid from "./FeatureGrid";
import Wrapper from "./layout/Wrapper";

export default function CreateValue({ data, items }) {
  if (!data) return null;

  return (
    <section className="pb-20 max-sm:pb-10">
      <Wrapper>
        <Headline
          eyebrow={data.createValueSubtitle}
          title={data.createValueTitle}
          className="max-w-[760px]"
        />
        <p className="text-xl text-text max-w-[760px] mt-[-20px] mb-12 max-sm:mb-10 max-sm:mt-[-10px] max-sm:text-base">
          {data.createValueText}
        </p>
        <FeatureGrid items={items} cols={4} variant="steps" />
      </Wrapper>
    </section>
  );
}
