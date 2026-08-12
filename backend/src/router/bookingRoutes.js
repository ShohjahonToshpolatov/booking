import { Router } from "express";
import bookingController, {
  createRoom,
  getRoomByID,
  getRooms,
} from "../controllers/bookingController.js";
import { validate } from "../middleware/validate.middleware.js";
import {
  createBookingSchema,
  updateBookingSchema,
  idParamSchema,
} from "../validation/booking.validation.js";

const router = Router();

router.get("/rooms", getRooms);
router.get("/rooms:id", getRoomByID);
router.post("/rooms", createRoom);

router.get("/bookings", bookingController.getAll);
router.post(
  "/bookings",
  validate(createBookingSchema, "body"),
  bookingController.create,
);

router.get(
  "/bookings/:id",
  validate(idParamSchema, "params"),
  bookingController.getID,
);
router.put(
  "/bookings/:id",
  validate(idParamSchema, "params"),
  validate(updateBookingSchema, "body"),
  bookingController.update,
);
router.delete(
  "/bookings/:id",
  validate(idParamSchema, "params"),
  bookingController.delete,
);

export default router;
