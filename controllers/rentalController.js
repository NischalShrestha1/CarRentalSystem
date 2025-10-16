import asyncHandler from "express-async-handler"
import Rental from "../models/rentalModel.js"
import e from "express"

export const createRental = asyncHandler(async (req, res) => {  
    const { car, rentalStartDate, rentalEndDate, totalPrice } = req.body;
    if (!car || !rentalStartDate || !rentalEndDate || !totalPrice) {
        res.status(400);
        throw new Error("Please provide all required fields");
    }
    const rental = new Rental({
        car,
        user: req.user._id,
        rentalStartDate,
        rentalEndDate,
        totalPrice,
        status: "booked",
    });
    const createdRental = await rental.save();
    res.status(201).json(createdRental);
});

export const getRentals = asyncHandler(async (req, res) => {
    const rentals = await Rental.find()
        .populate("car", "make model year")
        .populate("user", "name email");
    res.json(rentals);
});
export const getRentalById = asyncHandler(async (req, res) => {
    const rental = await Rental.findById(req.params.id)
        .populate("car", "make model year")
        .populate("user", "name email");
    if (rental) {
        res.json(rental);
    }
    else {
        res.status(404);
        throw new Error("Rental not found");
    }
});
export const updateRental = asyncHandler(async (req, res) => {
    const rental = await Rental.findById(req.params.id);
    if (rental) {
        const { rentalStartDate, rentalEndDate, totalPrice, status } = req.body;
        rental.rentalStartDate = rentalStartDate || rental.rentalStartDate;
        rental.rentalEndDate = rentalEndDate || rental.rentalEndDate;
        rental.totalPrice = totalPrice || rental.totalPrice;
        rental.status = status || rental.status;
        const updatedRental = await rental.save();
        res.json(updatedRental);
    }
    else {
        res.status(404);
        throw new Error("Rental not found");
    }
});
export const deleteRental = asyncHandler(async (req, res) => {
    const rental = await Rental.findById(req.params.id);
    if (rental) {
        await rental.remove();
        res.json({ message: "Rental removed" });
    }
    else {
        res.status(404);
        throw new Error("Rental not found");
    }
});
export const getUserRentals = asyncHandler(async (req, res) => {
    const rentals = await Rental.find({ user: req.user._id })
        .populate("car", "make model year")
        .populate("user", "name email");
    res.json(rentals);
});
export const getCarRentals = asyncHandler(async (req, res) => {
    const rentals = await Rental.find({ car: req.params.carId })
        .populate("car", "make model year")
        .populate("user", "name email");
    res.json(rentals);
});
export const cancelRental = asyncHandler(async (req, res) => {
    const rental = await Rental.findById(req.params.id);
    if (rental) {
        if (rental.status === "canceled") {
            res.status(400);
            throw new Error("Rental is already canceled");
        }
        rental.status = "canceled";
        const updatedRental = await rental.save();
        res.json(updatedRental);
    }
    else {
        res.status(404);
        throw new Error("Rental not found");
    }
});
export const completeRental = asyncHandler(async (req, res) => {
    const rental = await Rental.findById(req.params.id);
    if (rental) {
        if (rental.status === "completed") {
            res.status(400);
            throw new Error("Rental is already completed");
        }
        rental.status = "completed";
        const updatedRental = await rental.save();
        res.json(updatedRental);
    }
    else {
        res.status(404);
        throw new Error("Rental not found");
    }
});
export const getOngoingRentals = asyncHandler(async (req, res) => {
    const rentals = await Rental.find({ status: "ongoing" })
        .populate("car", "make model year")
        .populate("user", "name email");
    res.json(rentals);
});
export const getCompletedRentals = asyncHandler(async (req, res) => {
    const rentals = await Rental.find({ status: "completed" })
        .populate("car", "make model year")
        .populate("user", "name email");
    res.json(rentals);
}
);
export const getCanceledRentals = asyncHandler(async (req, res) => {
    const rentals = await Rental.find({ status: "canceled" })
        .populate("car", "make model year")
        .populate("user", "name email");
    res.json(rentals);
});
export const getBookedRentals = asyncHandler(async (req, res) => {
    const rentals = await Rental.find({ status: "booked" })
        .populate("car", "make model year")
        .populate("user", "name email");
    res.json(rentals);
});
export const getRentalsByDateRange = asyncHandler(async (req, res) => {
    const { startDate, endDate } = req.query;
    if (!startDate || !endDate) {
        res.status(400);
        throw new Error("Please provide start date and end date");
    }   
    const rentals = await Rental.find({
        rentalStartDate: { $gte: new Date(startDate) },
        rentalEndDate: { $lte: new Date(endDate) },
    })
        .populate("car", "make model year")
        .populate("user", "name email");
    res.json(rentals);
});
export const getTotalRevenue = asyncHandler(async (req, res) => {
    const rentals = await Rental.find({ status: "completed" });
    const totalRevenue = rentals.reduce((acc, rental) => acc + rental.totalPrice, 0);
    res.json({ totalRevenue });
});
export const getMonthlyRevenue = asyncHandler(async (req, res) => {
    const rentals = await Rental.find({ status: "completed" });
    const monthlyRevenue = {};
    rentals.forEach((rental) => {
        const month = rental.updatedAt.getMonth() + 1;
        const year = rental.updatedAt.getFullYear();
        const key = `${year}-${month < 10 ? "0" + month : month}`;
        if (!monthlyRevenue[key]) {
            monthlyRevenue[key] = 0;
        }
        monthlyRevenue[key] += rental.totalPrice;
    });
    res.json(monthlyRevenue);
});
export const getAverageRentalDuration = asyncHandler(async (req, res) => {
    const rentals = await Rental.find();
    if (rentals.length === 0) {
        return res.json({ averageRentalDuration: 0 });
    }
    const totalDuration = rentals.reduce((acc, rental) => {
        const start = new Date(rental.rentalStartDate);
        const end = new Date(rental.rentalEndDate);
        const duration = (end - start) / (1000 * 60 * 60 * 24);
        return acc + duration;
    }, 0);
    const averageRentalDuration = totalDuration / rentals.length;
    res.json({ averageRentalDuration });
});
export const getMostRentedCars = asyncHandler(async (req, res) => {
    const rentals = await Rental.find()
        .populate("car", "make model year");
    const carCount = {};
    rentals.forEach((rental) => {
        const carId = rental.car._id;
        if (!carCount[carId]) {
            carCount[carId] = { count: 0, car: rental.car };
        }
        carCount[carId].count += 1;
    });
    const sortedCars = Object.values(carCount).sort((a, b) => b.count - a.count);
    res.json(sortedCars);
});
export const getRentalsStats = asyncHandler(async (req, res) => {
    const totalRentals = await Rental.countDocuments();
    const bookedRentals = await Rental.countDocuments({ status: "booked" });
    const ongoingRentals = await Rental.countDocuments({ status: "ongoing" });
    const completedRentals = await Rental.countDocuments({ status: "completed" });
    const canceledRentals = await Rental.countDocuments({ status: "canceled" });
    res.json({
        totalRentals,
        bookedRentals,
        ongoingRentals,
        completedRentals,
        canceledRentals,
    });
});
export const getUserRentalStats = asyncHandler(async (req, res) => {
    const userId = req.params.userId;
    const totalRentals = await Rental.countDocuments({ user: userId });
    const bookedRentals = await Rental.countDocuments({ user: userId, status: "booked" });
    const ongoingRentals = await Rental.countDocuments({ user: userId, status: "ongoing" });
    const completedRentals = await Rental.countDocuments({ user: userId, status: "completed" });
    const canceledRentals = await Rental.countDocuments({ user: userId, status: "canceled" });
    res.json({
        totalRentals,
        bookedRentals,
        ongoingRentals,
        completedRentals,
        canceledRentals,
    });
});
export const getCarRentalStats = asyncHandler(async (req, res) => {
    const carId = req.params.carId;
    const totalRentals = await Rental.countDocuments({ car: carId });
    const bookedRentals = await Rental.countDocuments({ car: carId, status: "booked" });
    const ongoingRentals = await Rental.countDocuments({ car: carId, status: "ongoing" });
    const completedRentals = await Rental.countDocuments({ car: carId, status: "completed" });
    const canceledRentals = await Rental.countDocuments({ car: carId, status: "canceled" });
    res.json({
        totalRentals,
        bookedRentals,
        ongoingRentals, 
        completedRentals,
        canceledRentals,
    });
});
export const getActiveRentalsCount = asyncHandler(async (req, res) => {
    const activeRentalsCount = await Rental.countDocuments({ status: { $in: ["booked", "ongoing"] } });
    res.json({ activeRentalsCount });
});
export const getInactiveRentalsCount = asyncHandler(async (req, res) => {
    const inactiveRentalsCount = await Rental.countDocuments({ status: { $in: ["completed", "canceled"] } });
    res.json({ inactiveRentalsCount });
});
export const getRentalsCount = asyncHandler(async (req, res) => {
    const rentalsCount = await Rental.countDocuments();
    res.json({ rentalsCount });
});
export const getUpcomingRentals = asyncHandler(async (req, res) => {
    const currentDate = new Date();
    const rentals = await Rental.find({ rentalStartDate: { $gt: currentDate } })
        .populate("car", "make model year")
        .populate("user", "name email");
    res.json(rentals);
});
export const getPastRentals = asyncHandler(async (req, res) => {
    const currentDate = new Date();
    const rentals = await Rental.find({ rentalEndDate: { $lt: currentDate } })
        .populate("car", "make model year")
        .populate("user", "name email");
    res.json(rentals);
});
export const getCurrentRentals = asyncHandler(async (req, res) => {
    const currentDate = new Date();
    const rentals = await Rental.find({
        rentalStartDate: { $lte: currentDate },
        rentalEndDate: { $gte: currentDate },
    })
        .populate("car", "make model year")
        .populate("user", "name email");
    res.json(rentals);
});
export const getRentalsByCarAndUser = asyncHandler(async (req, res) => {
    const { carId, userId } = req.query;
    if (!carId || !userId) {
        res.status(400);
        throw new Error("Please provide car ID and user ID");
    }
    const rentals = await Rental.find({ car: carId, user: userId })
        .populate("car", "make model year")
        .populate("user", "name email");
    res.json(rentals);
});
export const getRentalsWithPagination = asyncHandler(async (req, res) => {
    const pageSize = 10;
    const page = Number(req.query.pageNumber) || 1;
    const count = await Rental.countDocuments();
    const rentals = await Rental.find()
        .populate("car", "make model year")
        .populate("user", "name email")
        .limit(pageSize)
        .skip(pageSize * (page - 1));
    res.json({ rentals, page, pages: Math.ceil(count / pageSize) });
});
export const getRentalsByStatusWithPagination = asyncHandler(async (req, res) => {
    const { status } = req.params;
    const pageSize = 10;
    const page = Number(req.query.pageNumber) || 1;
    const count = await Rental.countDocuments({ status });
    const rentals = await Rental.find({ status })
        .populate("car", "make model year")
        .populate("user", "name email")
        .limit(pageSize)
        .skip(pageSize * (page - 1));
    res.json({ rentals, page, pages: Math.ceil(count / pageSize) });
});
export const getUserRentalsWithPagination = asyncHandler(async (req, res) => {
    const pageSize = 10;
    const page = Number(req.query.pageNumber) || 1;
    const count = await Rental.countDocuments({ user: req.user._id });
    const rentals = await Rental.find({ user: req.user._id })
        .populate("car", "make model year")
        .populate("user", "name email")
        .limit(pageSize)
        .skip(pageSize * (page - 1));
    res.json({ rentals, page, pages: Math.ceil(count / pageSize) });
});
export const getCarRentalsWithPagination = asyncHandler(async (req, res) => {
    const { carId } = req.params;
    const pageSize = 10;
    const page = Number(req.query.pageNumber) || 1;
    const count = await Rental.countDocuments({ car: carId });
    const rentals = await Rental.find({ car: carId })
        .populate("car", "make model year")
        .populate("user", "name email")
        .limit(pageSize)
        .skip(pageSize * (page - 1));
    res.json({ rentals, page, pages: Math.ceil(count / pageSize) });
});

export const getRentalsByDateRangeWithPagination = asyncHandler(async (req, res) => {
    const { startDate, endDate } = req.query;
    if (!startDate || !endDate) {
        res.status(400);
        throw new Error("Please provide start date and end date");
    }
    const pageSize = 10;
    const page = Number(req.query.pageNumber) || 1;
    const count = await Rental.countDocuments({
        rentalStartDate: { $gte: new Date(startDate) },
        rentalEndDate: { $lte: new Date(endDate) },
    });
    const rentals = await Rental.find({
        rentalStartDate: { $gte: new Date(startDate) },
        rentalEndDate: { $lte: new Date(endDate) },
    })
        .populate("car", "make model year")
        .populate("user", "name email")
        .limit(pageSize)
        .skip(pageSize * (page - 1));
    res.json({ rentals, page, pages: Math.ceil(count / pageSize) });
});
export const getMostRentedCarsWithPagination = asyncHandler(async (req, res) => { 
    const rentals = await Rental.find()
        .populate("car", "make model year");
    const carCount = {};
    rentals.forEach((rental) => {
        const carId = rental.car._id;
        if (!carCount[carId]) {
            carCount[carId] = { count: 0, car: rental.car };
        }
        carCount[carId].count += 1;
    });
    const sortedCars = Object.values(carCount).sort((a, b) => b.count - a.count);
    const pageSize = 10;
    const page = Number(req.query.pageNumber) || 1;
    const paginatedCars = sortedCars.slice(pageSize * (page - 1), pageSize * page);
    res.json({ cars: paginatedCars, page, pages: Math.ceil(sortedCars.length / pageSize) });
});
export const getRentalsStatsWithPagination = asyncHandler(async (req, res) => {
    const totalRentals = await Rental.countDocuments();
    const bookedRentals = await Rental.countDocuments({ status: "booked" });
    const ongoingRentals = await Rental.countDocuments({ status: "ongoing" });
    const completedRentals = await Rental.countDocuments({ status: "completed" });
    const canceledRentals = await Rental.countDocuments({ status: "canceled" });
    res.json({
        totalRentals,
        bookedRentals,
        ongoingRentals,
        completedRentals,
        canceledRentals,
    });
});
export const getUserRentalStatsWithPagination = asyncHandler(async (req, res) => {
    const userId = req.params.userId;
    const totalRentals = await Rental.countDocuments({ user: userId });
    const bookedRentals = await Rental.countDocuments({ user: userId, status: "booked" });
    const ongoingRentals = await Rental.countDocuments({ user: userId, status: "ongoing" });
    const completedRentals = await Rental.countDocuments({ user: userId, status: "completed" });
    const canceledRentals = await Rental.countDocuments({ user: userId, status: "canceled" });
    res.json({
        totalRentals,
        bookedRentals,
        ongoingRentals,
        completedRentals,
        canceledRentals,
    });
});
export const getCarRentalStatsWithPagination = asyncHandler(async (req, res) => {
    const carId = req.params.carId;
    const totalRentals = await Rental.countDocuments({ car: carId });
    const bookedRentals = await Rental.countDocuments({ car: carId, status: "booked" });
    const ongoingRentals = await Rental.countDocuments({ car: carId, status: "ongoing" });
    const completedRentals = await Rental.countDocuments({ car: carId, status: "completed" });
    const canceledRentals = await Rental.countDocuments({ car: carId, status: "canceled" });
    res.json({  
        totalRentals,
        bookedRentals,
        ongoingRentals,
        completedRentals,
        canceledRentals,
    });
});
export const getActiveRentalsCountWithPagination = asyncHandler(async (req, res) => {
    const activeRentalsCount = await Rental.countDocuments({ status: { $in: ["booked", "ongoing"] } });
    res.json({ activeRentalsCount });
});
export const getInactiveRentalsCountWithPagination = asyncHandler(async (req, res) => {
    const inactiveRentalsCount = await Rental.countDocuments({ status: { $in: ["completed", "canceled"] } });
    res.json({ inactiveRentalsCount });
});
export const getRentalsCountWithPagination = asyncHandler(async (req, res) => {
    const rentalsCount = await Rental.countDocuments();
    res.json({ rentalsCount });
});
export const getUpcomingRentalsWithPagination = asyncHandler(async (req, res) => {
    const currentDate = new Date();
    const pageSize = 10;
    const page = Number(req.query.pageNumber) || 1;
    const count = await Rental.countDocuments({ rentalStartDate: { $gt: currentDate } }); 
    const rentals = await Rental.find({ rentalStartDate: { $gt: currentDate } })
        .populate("car", "make model year")
        .populate("user", "name email")
        .limit(pageSize)
        .skip(pageSize * (page - 1));
    res.json({ rentals, page, pages: Math.ceil(count / pageSize) });
});
export const getPastRentalsWithPagination = asyncHandler(async (req, res) => {
    const currentDate = new Date();
    const pageSize = 10;
    const page = Number(req.query.pageNumber) || 1;
    const count = await Rental.countDocuments({ rentalEndDate: { $lt: currentDate } });
    const rentals = await Rental.find({ rentalEndDate: { $lt: currentDate } })
        .populate("car", "make model year") 
        .populate("user", "name email")
        .limit(pageSize)
        .skip(pageSize * (page - 1));
    res.json({ rentals, page, pages: Math.ceil(count / pageSize) });
});
export const getCurrentRentalsWithPagination = asyncHandler(async (req, res) => {
    const currentDate = new Date();
    const pageSize = 10;
    const page = Number(req.query.pageNumber) || 1;
    const count = await Rental.countDocuments({
        rentalStartDate: { $lte: currentDate },
        rentalEndDate: { $gte: currentDate },
    });
    const rentals = await Rental.find({
        rentalStartDate: { $lte: currentDate },
        rentalEndDate: { $gte: currentDate },
    })
        .populate("car", "make model year")
        .populate("user", "name email")
        .limit(pageSize)
        .skip(pageSize * (page - 1));
    res.json({ rentals, page, pages: Math.ceil(count / pageSize) });
}); 
export const getRentalsByCarAndUserWithPagination = asyncHandler(async (req, res) => {
    const { carId, userId } = req.query;
    if (!carId || !userId) {
        res.status(400);
        throw new Error("Please provide car ID and user ID");
    }
    const pageSize = 10;
    const page = Number(req.query.pageNumber) || 1;
    const count = await Rental.countDocuments({ car: carId, user: userId });
    const rentals = await Rental.find({ car: carId, user: userId })
        .populate("car", "make model year")
        .populate("user", "name email")
        .limit(pageSize)
        .skip(pageSize * (page - 1));
    res.json({ rentals, page, pages: Math.ceil(count / pageSize) });
});
export default {
    createRental,
    getRentals,
    getRentalById,
    updateRental,
    deleteRental,
    getUserRentals,
    getCarRentals,
    cancelRental,
    completeRental,
    getOngoingRentals,
    getCompletedRentals,
    getCanceledRentals,        
    getBookedRentals,
    getRentalsByDateRange,
    getTotalRevenue,
    getMonthlyRevenue,
    getAverageRentalDuration,
    getMostRentedCars,
    getRentalsStats,
    getUserRentalStats,
    getCarRentalStats,
    getActiveRentalsCount,
    getInactiveRentalsCount,
    getRentalsCount,
    getUpcomingRentals,
    getPastRentals,
    getCurrentRentals,
    getRentalsByCarAndUser,
    getRentalsWithPagination,
    getRentalsByStatusWithPagination,
    getUserRentalsWithPagination,
    getCarRentalsWithPagination,
    getRentalsByDateRangeWithPagination,
    getMostRentedCarsWithPagination,
    getRentalsStatsWithPagination,
    getUserRentalStatsWithPagination,
    getCarRentalStatsWithPagination,
    getActiveRentalsCountWithPagination,
    getInactiveRentalsCountWithPagination,
    getRentalsCountWithPagination,
    getUpcomingRentalsWithPagination,
    getPastRentalsWithPagination,
    getCurrentRentalsWithPagination,
    getRentalsByCarAndUserWithPagination,
};
