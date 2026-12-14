import { createBookingDto } from "../dtos/booking.dto.js";
import { createBookingService } from "../services/booking.service.js";

export async function createBookingController(req, res) {
  const bookingDto = createBookingDto({
    ...req.body,
    passenger: req.user.id || req.user._id.toString(),
  });
  const booking = await createBookingService(bookingDto);

  return res.status(201).json({ status: "success", data: booking });
}
