import type { Content } from "@prismicio/client"
import { PrismicRichText, type SliceComponentProps } from "@prismicio/react"

type TextBlockProps = SliceComponentProps<Content.TextBlockSlice>

export default function TextBlock({ slice }: TextBlockProps) {
  return (
    <section>
      <PrismicRichText field={slice.primary.text} />
    </section>
  )
}