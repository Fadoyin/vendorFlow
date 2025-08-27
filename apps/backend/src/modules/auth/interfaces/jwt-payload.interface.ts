export interface JwtPayload {
  sub: string; // User ID
  email: string;
  role: string;
  tenantId?: string;
  iat?: number; // Issued at
  exp?: number; // Expiration time
}
