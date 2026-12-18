import axios from 'axios';
import { API_BASE_URL } from '../utils/config';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
});

/**
 * Submits the contact form to the Spring Boot backend.
 * Throws a normalised Error with a user-safe message so the UI never has to
 * reach into Axios/Spring response internals.
 */
export async function submitContactForm(payload) {
  try {
    const { data } = await apiClient.post('/contact', payload);
    // A misconfigured URL can answer 200 with an HTML page. Only the API's own
    // success envelope counts as sent.
    if (data?.success !== true) {
      throw Object.assign(new Error('Your message was not sent. The server gave an unexpected reply.'), { handled: true });
    }
    return data;
  } catch (error) {
    if (error.handled) throw error;
    if (error.response) {
      const { status, data } = error.response;
      if (status === 400 && data?.data && typeof data.data === 'object') {
        // Field-level validation errors from GlobalExceptionHandler
        const err = new Error(data.message || 'Please check the form and try again.');
        err.fieldErrors = data.data;
        throw err;
      }
      if (status === 429) {
        throw new Error(data?.message || 'Too many requests. Please try again in a little while.');
      }
      throw new Error(data?.message || 'Your message was not sent. Please try again.');
    }
    throw new Error('We could not reach the server, so your message was not sent. Check your connection and try again.');
  }
}
