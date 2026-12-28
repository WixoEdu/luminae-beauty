export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Se escapa "<" para que el contenido del CMS no pueda cerrar la etiqueta.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}
