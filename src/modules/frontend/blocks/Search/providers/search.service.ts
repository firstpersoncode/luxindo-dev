// import axios from 'axios'

export const search = async (params: any): Promise<any> => {
  try {
    Object.keys(params).forEach((key) => {
      if (
        !params[key] ||
        (Array.isArray(params[key]) && !params[key].length) ||
        params[key] === '0' ||
        params[key] === 'any' ||
        params[key] === 'all'
      )
        delete params[key]
      else if (Array.isArray(params[key])) params[key] = params[key].join('|')
    })

    const qs =
      '?' +
      Object.keys(params)
        .map((key) => key + '=' + encodeURIComponent(params[key]))
        .join('&')

    // const res = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_APP_URL}/api/modules/search${qs}`)
    // const res = await axios.get(`/api/modules/search${qs}`)
    // return res.data
    const res = await fetch(`/api/modules/search${qs}`, { next: { revalidate: 3600 } })
    const data = await res.json()
    return data
  } catch (err) {
    console.error(err)
    return { docs: [] }
  }
}
