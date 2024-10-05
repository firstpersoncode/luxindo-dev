import NextImage from 'next/image'

export default function Image(props: any) {
  // return (
  //   <CKImage
  //     {...props}
  //     fill={props.fill ? 'true' : 'false'}
  //     sx={{
  //       ...props.style,
  //       ...(props.fill ? { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 } : {}),
  //       ...(props.width ? { width: props.width } : {}),
  //       ...(props.height ? { height: props.height } : {}),
  //       ...(props.objectFit ? { objectFit: props.objectFit } : {}),
  //     }}
  //     loading="lazy"
  //   />
  // )
  return (
    <NextImage
      {...props}
      src={
        process.env.NEXT_PUBLIC_BACKEND_APP_URL
          ? `${process.env.NEXT_PUBLIC_BACKEND_APP_URL}${props.src}`
          : props.src
      }
      unoptimized={!['prod', 'production'].includes(process.env.NODE_ENV)}
    />
  )
}
