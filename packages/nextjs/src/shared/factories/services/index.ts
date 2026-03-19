import type { DB } from "@/db";
import type { AuthService } from "@/shared/factories/services/auth";
import type { CabinetService } from "@/shared/factories/services/cabinet";
import type { ErrorService } from "@/shared/factories/services/error";
import type { FeedbackService } from "@/shared/factories/services/Feedback";
import type { JWT } from "@/shared/factories/services/jwt";
import type { OrderService } from "@/shared/factories/services/order";
import type { PaymentRecordService } from "@/shared/factories/services/paymentRecord";
import type { SessionService } from "@/shared/factories/services/session";
import type { SocketService } from "@/shared/factories/services/socket";
import type { UserService } from "@/shared/factories/services/user";

export class ServiceContainer {
  // Database
  db: DB;

  // Session
  jwt: JWT;
  session: SessionService;

  // Others
  error: ErrorService;
  auth: AuthService;
  cabinet: CabinetService;
  socket: SocketService;
  user: UserService;
  order: OrderService;
  paymentRecord: PaymentRecordService;
  feedback: FeedbackService;

  constructor(
    db: DB,
    jwtService: JWT,
    sessionService: SessionService,
    authService: AuthService,
    cabinetService: CabinetService,
    errorService: ErrorService,
    userService: UserService,
    socketService: SocketService,
    orderService: OrderService,
    paymentRecordService: PaymentRecordService,
    feedbackService: FeedbackService,
  ) {
    this.db = db;

    this.jwt = jwtService;
    this.session = sessionService;

    this.auth = authService;
    this.cabinet = cabinetService;
    this.error = errorService;
    this.user = userService;
    this.socket = socketService;
    this.order = orderService;
    this.paymentRecord = paymentRecordService;
    this.feedback = feedbackService;
  }
}
