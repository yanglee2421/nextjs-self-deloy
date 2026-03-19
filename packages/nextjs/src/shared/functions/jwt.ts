export const getJWTFromAuthorizationHeader = (authorizationHeader?: string) => {
  if (!authorizationHeader) {
    throw new Error("Authorization header is missing.");
  }

  const [type, token] = authorizationHeader.split(" ");

  if (type !== "Bearer") {
    throw new Error("Invalid authorization header format. Expected 'Bearer <token>'.");
  }

  if (!token) {
    throw new Error("Token missing in authorization header");
  }

  return token;
};
