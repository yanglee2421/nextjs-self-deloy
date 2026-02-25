import jsonwebtoken from "jsonwebtoken";
import { cookies } from "next/headers";
import { calculateErrorMessage } from "@/shared/error";

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

export const signJwt = (payload: object) => {
  return jsonwebtoken.sign(payload, JWT_SECRET, {
    expiresIn: "7d",
  });
};

export const verifyJwt = async (jwt: string) => {
  try {
    const result = await Promise.try(() =>
      jsonwebtoken.verify(jwt, JWT_SECRET),
    );

    return result;
  } catch (error) {
    console.error(error);

    throw new Error(calculateErrorMessage(error, "Failed to verify JWT"), {
      cause: 401,
    });
  }
};

export const decodeJwt = (jwt: string) => {
  return jsonwebtoken.decode(jwt);
};

export const getJwtFromAuthorizationHeader = (authorizationHeader: string) => {
  if (!authorizationHeader) {
    throw new Error("Authorization header is missing", { cause: 401 });
  }

  const [scheme, jwt] = authorizationHeader.split(" ");

  if (scheme !== "Bearer") {
    throw new Error("Invalid authorization header format", { cause: 401 });
  }

  if (!jwt) {
    throw new Error("jwt is missing in authorization header", { cause: 401 });
  }

  return jwt;
};

export const getJwtFromCookie = async () => {
  const cookieStore = await cookies();
  const jwt = cookieStore.get("token")?.value;

  if (!jwt) {
    throw new Error("jwt cookie is missing", { cause: 401 });
  }

  return jwt;
};

export const getJwtFromRequest = async (request: Request) => {
  const authorizationHeader = request.headers.get("authorization");
  let jwt: string | null = null;

  if (authorizationHeader) {
    jwt = getJwtFromAuthorizationHeader(authorizationHeader);
  } else {
    jwt = await getJwtFromCookie();
  }

  return jwt;
};

export const verifyJwtFromRequest = async (request: Request) => {
  const jwt = await getJwtFromRequest(request);
  const result = await verifyJwt(jwt);

  return result;
};
