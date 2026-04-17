import { createDB } from "@/db";
import { ServiceContainer } from "@/shared/factories/services";
import { AuthService } from "@/shared/factories/services/auth";
import { CabinetService } from "@/shared/factories/services/cabinet";
import { ErrorService } from "@/shared/factories/services/error";
import { FeedbackService } from "@/shared/factories/services/Feedback";
import { Hash } from "@/shared/factories/services/hash";
import { JWT } from "@/shared/factories/services/jwt";
import { OrderService } from "@/shared/factories/services/order";
import { PaymentRecordService } from "@/shared/factories/services/paymentRecord";
import { SessionService } from "@/shared/factories/services/session";
import { SocketService } from "@/shared/factories/services/socket";
import { UserService } from "@/shared/factories/services/user";

const DEFAULT_DATABASE_URL =
  "postgresql://postgres:test123456@localhost:5432/postgres";
const connectionString = process.env.PGDB_URL || DEFAULT_DATABASE_URL;
const db = createDB(connectionString);
const jwt = new JWT(
  process.env.ACCESS_TOKEN_SECRET || "default_access_token_secret",
  process.env.REFRESH_TOKEN_SECRET || "default_refresh_token_secret",
  // 15 Seconds
  15,
  // 7 Days
  60 * 60 * 24 * 7,
);
const sessionService = new SessionService(db, "session_id", jwt);
const hash = new Hash(10);
const authService = new AuthService(hash, db);
const cabinetService = new CabinetService(db);
const errorService = new ErrorService(jwt);
const userService = new UserService(hash, db);
const socketService = new SocketService(db);
const orderService = new OrderService(db);
const paymentRecordService = new PaymentRecordService(db);
const feedbackService = new FeedbackService(db);
export const serviceContainer = new ServiceContainer(
  db,
  jwt,
  sessionService,
  authService,
  cabinetService,
  errorService,
  userService,
  socketService,
  orderService,
  paymentRecordService,
  feedbackService,
);
