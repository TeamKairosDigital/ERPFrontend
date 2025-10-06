export interface LoginRequest {
    email: string;
    password: string;
}

export interface LoginResponse {
    // Backend returns AccessToken + RefreshToken; we also accept 'token' fallback.
    accessToken?: string;
    refreshToken: string;
    token?: string; // legacy alias
}

export interface RegisterRequest {
    username: string;
    email: string;
    password: string;
    organizationName: string;
}
