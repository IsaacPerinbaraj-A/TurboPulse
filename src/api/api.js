import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const submitServiceRequest = async (data) => {
  try {
    const response = await api.post('/services/request', data)
    return response.data
  } catch (error) {
    throw error.response?.data || { message: 'Network error occurred' }
  }
}

export default api
