
const BASE_URL = process.env.NEXT_PUBLIC_API_URL
export const createJob = async (data) => {
    const res = await fetch(`${BASE_URL}/post-job`, {
        method: 'POST',
        headers: {
            'content-type': 'application/json'
        },
        body: JSON.stringify(data)
    })
    return res.json()
}

export const updateJob = async (data, _id) => {
    const res = await fetch(`${BASE_URL}/jobs/${_id}`, {
        method: 'PATCH',
        headers: {
            'content-type': 'application/json'
        },
        body: JSON.stringify(data)
    })
    return res.json()
}

export const deleteJob = async (_id) => {
    const res = await fetch(`${BASE_URL}/jobs/${_id}`, {
        method: 'DELETE'
    })
    return res.json()
}