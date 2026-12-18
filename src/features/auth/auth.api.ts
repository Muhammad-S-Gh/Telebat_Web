import { api } from '#app/lib/api';
import type { LoginPayload } from '#app/features/auth/types/login.payload';
import type { RegisterPayload } from '#app/features/auth/types/register.payload';
import type { VerifyPhonePayload } from '#app/features/auth/types/verify-phone.payload';

// Register a new customer.
export async function register(payload: RegisterPayload) {
    const response = await api.post('/auth/register', payload);
    return response.data;
}

// Verify the customer's phone number.
export async function verifyPhone(payload: VerifyPhonePayload) {
    const response = await api.post('/auth/verify-code', payload);
    return response.data;
}

// Authenticate the customer and save the Sanctum token.
export async function login(payload: LoginPayload) {
    const response = await api.post('/auth/login', payload);
    const token = response.data.data.token;
    localStorage.setItem('telebat_token', token);
    return response.data.data;
}

// Log out and remove the saved token.
export async function logout() {
    await api.post('/auth/logout');
    localStorage.removeItem('telebat_token');
}
