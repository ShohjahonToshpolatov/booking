import { getData, setData } from "../helpers/file-data.js";

class BookingController {
  async getAll(req, res) {
    try {
      let bookings = await getData();
      const { status, roomId } = req.query;

      if (status) {
        bookings = bookings.filter((b) => b.status === status);
      }
      if (roomId) {
        bookings = bookings.filter((b) => b.roomId === Number(roomId));
      }

      return res.status(200).json({
        success: true,
        message: "Bronlar ro'yxati",
        data: bookings,
      });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  async getID(req, res) {
    try {
      const id = Number(req.params.id);
      const bookings = await getData();
      const booking = bookings.find((b) => b.id === id);

      if (!booking) {
        return res.status(404).json({
          success: false,
          message: "Bron topilmadi",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Bron topildi",
        data: booking,
      });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  async create(req, res) {
    try {
      const { roomId, customerName, checkIn, checkOut } = req.body;
      const bookings = await getData();

      const isOverlapped = bookings.some((b) => {
        if (b.roomId === Number(roomId) && b.status !== "cancelled") {
          const existingIn = new Date(b.checkIn);
          const existingOut = new Date(b.checkOut);
          const newIn = new Date(checkIn);
          const newOut = new Date(checkOut);

          return existingIn < newOut && existingOut > newIn;
        }
        return false;
      });

      if (isOverlapped) {
        return res.status(400).json({
          success: false,
          message: "Ushbu xona tanlangan sanalarda allaqachon band qilingan",
        });
      }

      const newBooking = {
        id: bookings.length ? bookings.at(-1).id + 1 : 1,
        roomId: Number(roomId),
        customerName,
        checkIn,
        checkOut,
        status: "active",
        createdAt: new Date().toISOString(),
      };

      bookings.push(newBooking);
      await setData(bookings);

      return res.status(201).json({
        success: true,
        message: "Xona muvaffaqiyatli bron qilindi",
        data: newBooking,
      });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  async update(req, res) {
    try {
      const id = Number(req.params.id);
      const bookings = await getData();
      const index = bookings.findIndex((b) => b.id === id);

      if (index === -1) {
        return res.status(404).json({
          success: false,
          message: "Bron topilmadi",
        });
      }

      bookings[index] = {
        ...bookings[index],
        ...req.body,
      };

      await setData(bookings);

      return res.status(200).json({
        success: true,
        message: "Bron ma'lumotlari yangilandi",
        data: bookings[index],
      });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  async delete(req, res) {
    try {
      const id = Number(req.params.id);
      const bookings = await getData();
      const index = bookings.findIndex((b) => b.id === id);

      if (index === -1) {
        return res.status(404).json({
          success: false,
          message: "Bron topilmadi",
        });
      }

      bookings.splice(index, 1);
      await setData(bookings);

      return res.status(200).json({
        success: true,
        message: "Bron o'chirildi",
        data: null,
      });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }
}
// Xonalar ro'yxati (Boshlang'ich mock xonalar)
let ROOMS = [
  {
    id: 101,
    type: "Standard Single",
    price: 50,
    rating: 4.8,
    badge: "Mashhur",
    image:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=600&q=80",
    features: ["1 kishilik", "Bepul Wi-Fi", "Konditsioner"],
  },
  {
    id: 102,
    type: "Double Luxury",
    price: 90,
    rating: 4.9,
    badge: "Luks",
    image:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&q=80",
    features: ["2 kishilik", "Balkon", "Basseyn"],
  },
  {
    id: 103,
    type: "Family Suite",
    price: 140,
    rating: 5.0,
    badge: "Oila uchun",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80",
    features: ["4 kishilik", "Nonushta", "Mini-bar"],
  },
];

export const createRoom = async (req, res) => {
  try {
    const { type, price, rating, badge, image, features } = req.body;

    const newRoom = {
      id: ROOMS.length ? ROOMS.at(-1).id + 1 : 101,
      type,
      price: Number(price),
      rating: Number(rating) || 5.0,
      badge: badge || "Yangi",
      image:
        image || "https://images.unsplash.com/photo-1631049307264-da0ec9d70304",
      features: features || [],
    };

    ROOMS.push(newRoom);

    res.status(201).json({
      success: true,
      message: "Yangi xona muvaffaqiyatli qo'shildi",
      data: newRoom,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getRooms = async (req, res) => {
  try {
    let { type, minPrice, maxPrice, search } = req.query;
    let filtered = [...ROOMS];

    if (type && type !== "all") {
      filtered = filtered.filter((room) => room.type === type);
    }

    if (minPrice) {
      filtered = filtered.filter((room) => room.price >= Number(minPrice));
    }

    if (maxPrice) {
      filtered = filtered.filter((room) => room.price <= Number(maxPrice));
    }

    if (search) {
      const query = search.toLowerCase();
      filtered = filtered.filter(
        (room) =>
          room.type.toLowerCase().includes(query) ||
          room.id.toString().includes(query),
      );
    }

    res.status(200).json({
      success: true,
      count: filtered.length,
      data: filtered,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getRoomByID = async (req, res) => {
  try {
    const id = req.url.split("/")[2];
    const room = ROOMS.find((r) => r.id === id);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Hona topilmadi",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Hona malumotlari topildi",
      data: room,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};
export default new BookingController();
