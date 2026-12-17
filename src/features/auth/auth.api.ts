import { api } from '../../lib/api';

export interface RegisterPayload {
    first_name: string;
    last_name: string;
    email: string;
    phone_number: string;
    password: string;
    password_confirmation: string;
}

export interface LoginPayload {
    phone_number: string;
    password: string;
}

// Register a new customer. The backend sends the phone verification code.
export async function register(payload: RegisterPayload) {
    const response = await api.post('/auth/register', payload);
    return response.data;
}

// Verify the phone number using the code sent during registration.
export async function verifyPhone(payload: { email: string; phone_number: string; phone_number_otp_code: string }) {
    const response = await api.post('/auth/verify-code', payload);
    return response.data;
}

// Log in and save the Sanctum token for future API requests.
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
