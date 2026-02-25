import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

export const signJwt = (payload: object) => {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: "7d",
  });
};

export const verifyJwt = async (token: string) => {
  const result = await Promise.try(() => jwt.verify(token, JWT_SECRET));

  return result;
};

export const decodeJwt = (token: string) => {
  return jwt.decode(token);
};

export const authorizeHeaderToJwt = (authorizationHeader: string) => {
  if (!authorizationHeader) {
    throw new Error("Authorization header is missing", { cause: 401 });
  }

  const [scheme, token] = authorizationHeader.split(" ");

  if (scheme !== "Bearer") {
    throw new Error("Invalid authorization header format", { cause: 401 });
  }

  if (!token) {
    throw new Error("Token is missing in authorization header", { cause: 401 });
  }

  return token;
};
