export function normalize(property: any) {
  property.images = property.images.map((image: any) => ({
    ...image,
    file: image.file ? { ...image.file, url: `/api/media/file/${image.file.filename}` } : null,
  }))

  const [locale] = property.properties_locales
  property.title = locale?.title
  const spaces = property.properties_spaces.map((space: any) => ({
    ...space.properties_spaces_locales[0],
  }))
  property.spaces = spaces
  const plans = property.properties_plans.map((plan: any) => ({
    ...plan.properties_plans_locales[0],
  }))
  property.plans = plans
}
