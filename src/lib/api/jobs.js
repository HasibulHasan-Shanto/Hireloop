const BASE_URL = process.env.NEXT_PUBLIC_API_URL

export const getJobs = async (query) => {
    const res = await fetch(`${BASE_URL}/jobs?${query}`)
    return res.json()
}

export const getSingleJobs = async (id) => {
    const res = await fetch(`${BASE_URL}/jobs/${id}`)
    return res.json()
}