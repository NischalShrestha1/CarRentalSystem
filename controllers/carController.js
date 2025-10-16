import asyncHandler from "express-async-handler"
import Car from "../models/carModel"

export const createCar = asyncHandler(async (req, res) => {
    const {make, year, model, color, rentalPricePerDay, status, seatcapacity, transmission, fueltype, description, location, laltitude, longitude, dailyprice} = req.body;
    if (!make || !year || !model || !color || !rentalPricePerDay || !location || !laltitude || !longitude || !dailyprice) {
        res.status(400);
        throw new Error("Please fill in all required fields");
    }
    const car = await Car.create({make, year, model, color, rentalPricePerDay, status, seatcapacity, transmission, fueltype, description, location, laltitude, longitude, dailyprice});
    if (car) {
        res.status(201).json(car);
    } else {
        res.status(400);
        throw new Error("Invalid car data");
    }   
});

export const getCars = asyncHandler(async (req, res) => {
    const cars = await Car.find({});
    res.json(cars);
}); 
export const getCarById = asyncHandler(async (req, res) => {
    const car = await Car.findById(req.params.id);
    if (car) {
        res.json(car);
    } else {
        res.status(404);
        throw new Error("Car not found");
    }
});
export const updateCar = asyncHandler(async (req, res) => {
    const car = await Car.findById(req.params.id);
    if (car) {
        const {make, year, model, color, rentalPricePerDay, status, seatcapacity, transmission, fueltype, description, location, laltitude, longitude, dailyprice} = req.body;
        car.make = make || car.make;
        car.year = year || car.year;
        car.model = model || car.model;
        car.color = color || car.color;
        car.rentalPricePerDay = rentalPricePerDay || car.rentalPricePerDay;
        car.status = status || car.status;
        car.seatcapacity = seatcapacity || car.seatcapacity;
        car.transmission = transmission || car.transmission;
        car.fueltype = fueltype || car.fueltype;
        car.description = description || car.description;
        car.location = location || car.location;
        car.laltitude = laltitude || car.laltitude;
        car.longitude = longitude || car.longitude;
        car.dailyprice = dailyprice || car.dailyprice;
        const updatedCar = await car.save();
        res.json(updatedCar);
    } else {
        res.status(404);
        throw new Error("Car not found");
    }  
});
export const deleteCar = asyncHandler(async (req, res) => {
    const car = await Car.findById(req.params.id);
    if (car) {
        await car.remove();
        res.json({message: "Car removed"});
    } else {
        res.status(404);
        throw new Error("Car not found");
    }  
});

export const getCarsByLocation = asyncHandler(async (req, res) => {
    const location = req.query.location;
    if (!location) {
        res.status(400);
        throw new Error("Please provide a location");
    }
    const cars = await Car.find({location: { $regex: location, $options: 'i' }});
    res.json(cars);
});
export const getCarsByStatus = asyncHandler(async (req, res) => {
    const status = req.query.status;
    if (!status) {
        res.status(400);
        throw new Error("Please provide a status");
    }
    const cars = await Car.find({status: status});
    res.json(cars);
});
export const getCarsByPriceRange = asyncHandler(async (req, res) => {
    const min = req.query.min ? Number(req.query.min) : 0;
    const max = req.query.max ? Number(req.query.max) : Number.MAX_SAFE_INTEGER;
    const cars = await Car.find({dailyprice: {$gte: min, $lte: max}});
    res.json(cars);
});

export const getCarsByMake = asyncHandler(async (req, res) => {
    const make = req.query.make;
    if (!make) {
        res.status(400);
        throw new Error("Please provide a make");
    }
    const cars = await Car.find({make: { $regex: make, $options: 'i' }});
    res.json(cars);
});
export const getCarsByYear = asyncHandler(async (req, res) => {
    const year = req.query.year ? Number(req.query.year) : null;   
    if (!year) {
        res.status(400);
        throw new Error("Please provide a year");
    }
    const cars = await Car.find({year: year});
    res.json(cars);
});
export const getCarsByModel = asyncHandler(async (req, res) => {
    const model = req.query.model;
    if (!model) {
        res.status(400);
        throw new Error("Please provide a model");
    }
    const cars = await Car.find({model: { $regex: model, $options: 'i' }});
    res.json(cars);
});
export const getCarsByColor = asyncHandler(async (req, res) => {
    const color = req.query.color;
    if (!color) {
        res.status(400);
        throw new Error("Please provide a color");
    }
    const cars = await Car.find({color: { $regex: color, $options: 'i' }});
    res.json(cars);
});

export const getCarsBySeatCapacity = asyncHandler(async (req, res) => {
    const seatcapacity = req.query.seatcapacity ? Number(req.query.seatcapacity) : null;
    if (!seatcapacity) {
        res.status(400);
        throw new Error("Please provide a seat capacity");
    }   
    const cars = await Car.find({seatcapacity: seatcapacity});
    res.json(cars);
});
export const getCarsByTransmission = asyncHandler(async (req, res) => {
    const transmission = req.query.transmission;
    if (!transmission) {
        res.status(400);
        throw new Error("Please provide a transmission type");
    }
    const cars = await Car.find({transmission: { $regex: transmission, $options: 'i' }});
    res.json(cars);
});
export const getCarsByFuelType = asyncHandler(async (req, res) => {
    const fueltype = req.query.fueltype;
    if (!fueltype) {
        res.status(400);
        throw new Error("Please provide a fuel type");
    }
    const cars = await Car.find({fueltype: { $regex: fueltype, $options: 'i' }});
    res.json(cars);
}); 
export const getCarsByDescription = asyncHandler(async (req, res) => {
    const description = req.query.description;
    if (!description) {
        res.status(400);
        throw new Error("Please provide a description");
    }
    const cars = await Car.find({description: { $regex: description, $options: 'i' }});
    res.json(cars);
});
export const getCarsByMultipleFilters = asyncHandler(async (req, res) => {
    const {location, status, minPrice, maxPrice, make, year, model, color, seatcapacity, transmission, fueltype} = req.query;
    let filter = {};
    if (location) {
        filter.location = { $regex: location, $options: 'i' };
    } 
    if (status) {
        filter.status = status;
    }   
    if (minPrice || maxPrice) {
        filter.dailyprice = {};
        if (minPrice) {
            filter.dailyprice.$gte = Number(minPrice);
        }
        if (maxPrice) {
            filter.dailyprice.$lte = Number(maxPrice);
        }   
    }
    if (make) {
        filter.make = { $regex: make, $options: 'i' };
    }   
    if (year) {
        filter.year = Number(year);
    }
    if (model) {
        filter.model = { $regex: model, $options: 'i' };
    }
    if (color) {
        filter.color = { $regex: color, $options: 'i' };
    }
    if (seatcapacity) {
        filter.seatcapacity = Number(seatcapacity);
    }
    if (transmission) {
        filter.transmission = { $regex: transmission, $options: 'i' };
    }   
    if (fueltype) {
        filter.fueltype = { $regex: fueltype, $options: 'i' };
    }
    const cars = await Car.find(filter);
    res.json(cars);
});
export const getCarCount = asyncHandler(async (req, res) => {
    const count = await Car.countDocuments();
    res.json({count});
});
export const getAvailableCarCount = asyncHandler(async (req, res) => {
    const count = await Car.countDocuments({status: 'available'});
    res.json({count});
});
export const getRentedCarCount = asyncHandler(async (req, res) => {
    const count = await Car.countDocuments({status: 'rented'});
    res.json({count});
}); 
export const getMaintenanceCarCount = asyncHandler(async (req, res) => {
    const count = await Car.countDocuments({status: 'maintenance'});
    res.json({count});
});
export const getDistinctMakes = asyncHandler(async (req, res) => {
    const makes = await Car.distinct("make");
    res.json(makes);
});
export const getDistinctModels = asyncHandler(async (req, res) => {
    const models = await Car.distinct("model");
    res.json(models);
});
export const getDistinctYears = asyncHandler(async (req, res) => {
    const years = await Car.distinct("year");
    res.json(years);
});
export const getDistinctColors = asyncHandler(async (req, res) => {
    const colors = await Car.distinct("color");
    res.json(colors);
});
export const getDistinctLocations = asyncHandler(async (req, res) => {
    const locations = await Car.distinct("location");
    res.json(locations);
});
export const getDistinctSeatCapacities = asyncHandler(async (req, res) => {
    const seatcapacities = await Car.distinct("seatcapacity");
    res.json(seatcapacities);
});
export const getDistinctTransmissions = asyncHandler(async (req, res) => {
    const transmissions = await Car.distinct("transmission");
    res.json(transmissions);
});
export const getDistinctFuelTypes = asyncHandler(async (req, res) => {
    const fueltypes = await Car.distinct("fueltype");
    res.json(fueltypes);
});
export const getDistinctStatuses = asyncHandler(async (req, res) => {
    const statuses = await Car.distinct("status");
    res.json(statuses);
});
export const getAverageRentalPrice = asyncHandler(async (req, res) => {
    const result = await Car.aggregate([
        { $group: { _id: null, averagePrice: { $avg: "$dailyprice" } } }
    ]);
    const averagePrice = result[0] ? result[0].averagePrice : 0;
    res.json({averagePrice});
});
export const getMinMaxRentalPrice = asyncHandler(async (req, res) => {
    const result = await Car.aggregate([
        { $group: { _id: null, minPrice: { $min: "$dailyprice" }, maxPrice: { $max: "$dailyprice" } } }
    ]);
    const minPrice = result[0] ? result[0].minPrice : 0;
    const maxPrice = result[0] ? result[0].maxPrice : 0;
    res.json({minPrice, maxPrice});
});
export const getTotalRevenue = asyncHandler(async (req, res) => {
    const result = await Car.aggregate([
        { $group: { _id: null, totalRevenue: { $sum: "$rentalPricePerDay" } } } 
    ]);
    const totalRevenue = result[0] ? result[0].totalRevenue : 0;
    res.json({totalRevenue});
});
export const getCarsSortedByPrice = asyncHandler(async (req, res) => {
    const sort = req.query.sort === 'desc' ? -1 : 1;
    const cars = await Car.find({}).sort({dailyprice: sort});
    res.json(cars);
});
export const getCarsSortedByYear = asyncHandler(async (req, res) => {
    const sort = req.query.sort === 'desc' ? -1 : 1;
    const cars = await Car.find({}).sort({year: sort});
    res.json(cars);
}); 
export const getCarsSortedByMake = asyncHandler(async (req, res) => {
    const sort = req.query.sort === 'desc' ? -1 : 1;
    const cars = await Car.find({}).sort({make: sort});
    res.json(cars);
});
export const getCarsSortedByModel = asyncHandler(async (req, res) => {
    const sort = req.query.sort === 'desc' ? -1 : 1;
    const cars = await Car.find({}).sort({model: sort});
    res.json(cars);
}); 
export const getCarsSortedByLocation = asyncHandler(async (req, res) => {
    const sort = req.query.sort === 'desc' ? -1 : 1;
    const cars = await Car.find({}).sort({location: sort});
    res.json(cars);
});
export const getCarsSortedByStatus = asyncHandler(async (req, res) => {
    const sort = req.query.sort === 'desc' ? -1 : 1;
    const cars = await Car.find({}).sort({status: sort});
    res.json(cars);
});
export const getCarsSortedByCreatedAt = asyncHandler(async (req, res) => {
    const sort = req.query.sort === 'desc' ? -1 : 1;
    const cars = await Car.find({}).sort({createdAt: sort});
    res.json(cars);
});
export const getCarsSortedByUpdatedAt = asyncHandler(async (req, res) => {
    const sort = req.query.sort === 'desc' ? -1 : 1;
    const cars = await Car.find({}).sort({updatedAt: sort});
    res.json(cars);
});
export const getLatestCars = asyncHandler(async (req, res) => {
    const limit = req.query.limit ? Number(req.query.limit) : 5;
    const cars = await Car.find({}).sort({createdAt: -1}).limit(limit);
    res.json(cars);
});
export const getOldestCars = asyncHandler(async (req, res) => {
    const limit = req.query.limit ? Number(req.query.limit) : 5;
    const cars = await Car.find({}).sort({createdAt: 1}).limit(limit);
    res.json(cars);
});
export const getRandomCars = asyncHandler(async (req, res) => {
    const limit = req.query.limit ? Number(req.query.limit) : 5;
    const cars = await Car.aggregate([{ $sample: { size: limit } }]);
    res.json(cars);
});
export const getCarsWithPagination = asyncHandler(async (req, res) => {
    const page = req.query.page ? Number(req.query.page) : 1;
    const limit = req.query.limit ? Number(req.query.limit) : 10;
    const skip = (page - 1) * limit;
    const cars = await Car.find({}).skip(skip).limit(limit);
    const total = await Car.countDocuments();
    res.json({
        cars,
        page,
        pages: Math.ceil(total / limit),
        total
    });
});
export const searchCars = asyncHandler(async (req, res) => {
    const keyword = req.query.keyword ? req.query.keyword : "";
    const cars = await Car.find({
        $or: [
            {make: { $regex: keyword, $options: 'i' }},
            {model: { $regex: keyword, $options: 'i' }},
            {color: { $regex: keyword, $options: 'i' }},
            {location: { $regex: keyword, $options: 'i' }},
            {transmission: { $regex: keyword, $options: 'i' }},
            {fueltype: { $regex: keyword, $options: 'i' }},
            {description: { $regex: keyword, $options: 'i' }},
        ]
    });
    res.json(cars);
});
export const uploadCarImage = asyncHandler(async (req, res) => {
    const car = await Car.findById(req.params.id);
    if (car) {
        if (req.file) {
            car.image = req.file.path;
            const updatedCar = await car.save();
            res.json(updatedCar);
        } else {
            res.status(400);
            throw new Error("Please upload an image");
        }
    } else {
        res.status(404);
        throw new Error("Car not found");
    }
});
export const deleteAllCars = asyncHandler(async (req, res) => {
    await Car.deleteMany({});
    res.json({message: "All cars deleted"});
});
export const deleteCarsByLocation = asyncHandler(async (req, res) => {
    const location = req.query.location;
    if (!location) {
        res.status(400);
        throw new Error("Please provide a location");
    }
    const result = await Car.deleteMany({location: { $regex: location, $options: 'i' }});
    res.json({message: `${result.deletedCount} cars deleted`});
});
export const deleteCarsByStatus = asyncHandler(async (req, res) => {
    const status = req.query.status;
    if (!status) {
        res.status(400);
        throw new Error("Please provide a status");
    }
    const result = await Car.deleteMany({status: status});
    res.json({message: `${result.deletedCount} cars deleted`});
});
export const deleteCarsByMake = asyncHandler(async (req, res) => {
    const make = req.query.make;
    if (!make) {
        res.status(400);
        throw new Error("Please provide a make");
    }  
    const result = await Car.deleteMany({make: { $regex: make, $options: 'i' }});
    res.json({message: `${result.deletedCount} cars deleted`});
});
export const deleteCarsByYear = asyncHandler(async (req, res) => {
    const year = req.query.year ? Number(req.query.year) : null;
    if (!year) {
        res.status(400);
        throw new Error("Please provide a year");
    }
    const result = await Car.deleteMany({year: year});
    res.json({message: `${result.deletedCount} cars deleted`});
});
export const deleteCarsByModel = asyncHandler(async (req, res) => {
    const model = req.query.model;
    if (!model) {
        res.status(400);
        throw new Error("Please provide a model");
    }
    const result = await Car.deleteMany({model: { $regex: model, $options: 'i' }});
    res.json({message: `${result.deletedCount} cars deleted`});
}
);
export const deleteCarsByColor = asyncHandler(async (req, res) => {
    const color = req.query.color;
    if (!color) {
        res.status(400);
        throw new Error("Please provide a color");
    }
    const result = await Car.deleteMany({color: { $regex: color, $options: 'i' }});
    res.json({message: `${result.deletedCount} cars deleted`});
});
export const deleteCarsBySeatCapacity = asyncHandler(async (req, res) => {
    const seatcapacity = req.query.seatcapacity ? Number(req.query.seatcapacity) : null;
    if (!seatcapacity) {
        res.status(400);
        throw new Error("Please provide a seat capacity");
    }
    const result = await Car.deleteMany({seatcapacity: seatcapacity});
    res.json({message: `${result.deletedCount} cars deleted`});
});
export const deleteCarsByTransmission = asyncHandler(async (req, res) => {
    const transmission = req.query.transmission;    
    if (!transmission) {
        res.status(400);
        throw new Error("Please provide a transmission type");
    }
    const result = await Car.deleteMany({transmission: { $regex: transmission, $options: 'i' }});
    res.json({message: `${result.deletedCount} cars deleted`});
});
export const deleteCarsByFuelType = asyncHandler(async (req, res) => {
    const fueltype = req.query.fueltype;
    if (!fueltype) {
        res.status(400);
        throw new Error("Please provide a fuel type");
    }   
    const result = await Car.deleteMany({fueltype: { $regex: fueltype, $options: 'i' }});
    res.json({message: `${result.deletedCount} cars deleted`});
}
);
export const deleteCarsByMultipleFilters = asyncHandler(async (req, res) => {
    const {location, status, minPrice, maxPrice, make, year, model, color, seatcapacity, transmission, fueltype} = req.query;
    let filter = {};    
    if (location) {
        filter.location = { $regex: location, $options: 'i' };
    }
    if (status) {
        filter.status = status;
    }   
    if (minPrice || maxPrice) {
        filter.dailyprice = {};
        if (minPrice) {
            filter.dailyprice.$gte = Number(minPrice);
        }
        if (maxPrice) {
            filter.dailyprice.$lte = Number(maxPrice);
        }
    }
    if (make) {
        filter.make = { $regex: make, $options: 'i' };
    }
    if (year) {
        filter.year = Number(year);
    }   
    if (model) {
        filter.model = { $regex: model, $options: 'i' };
    }
    if (color) {
        filter.color = { $regex: color, $options: 'i' };
    }
    if (seatcapacity) {
        filter.seatcapacity = Number(seatcapacity);
    }
    if (transmission) {
        filter.transmission = { $regex: transmission, $options: 'i' };
    }
    if (fueltype) {
        filter.fueltype = { $regex: fueltype, $options: 'i' };
    }
    const result = await Car.deleteMany(filter);
    res.json({message: `${result.deletedCount} cars deleted`});
});

export const getCarsNearLocation = asyncHandler(async (req, res) => {
    const {latitude, longitude, distance} = req.query;
    if (!latitude || !longitude || !distance) {
        res.status(400);
        throw new Error("Please provide latitude, longitude, and distance");
    }   
    const radius = distance / 3963.2; // Convert distance to radians (Earth radius in miles)
    const cars = await Car.find({
        laltitude: { $gte: latitude - radius, $lte: latitude + radius },
        longitude: { $gte: longitude - radius, $lte: longitude + radius }
    });
    res.json(cars);
});
export const getCarsByProximity = asyncHandler(async (req, res) => {
    const {latitude, longitude} = req.query;
    if (!latitude || !longitude) {
        res.status(400);
        throw new Error("Please provide latitude and longitude");
    }
    const cars = await Car.find({});
    cars.sort((a, b) => {
        const distA = Math.sqrt(Math.pow(a.laltitude - latitude, 2) + Math.pow(a.longitude - longitude, 2));
        const distB = Math.sqrt(Math.pow(b.laltitude - latitude, 2) + Math.pow(b.longitude - longitude, 2));
        return distA - distB;
    });
    res.json(cars);
});
export const getCarsWithLowRentalPrice = asyncHandler(async (req, res) => {
    const threshold = req.query.threshold ? Number(req.query.threshold) : 50;
    const cars = await Car.find({dailyprice: { $lt: threshold }});
    res.json(cars);
}
);
export const getCarsWithHighRentalPrice = asyncHandler(async (req, res) => {
    const threshold = req.query.threshold ? Number(req.query.threshold) : 200;
    const cars = await Car.find({dailyprice: { $gt: threshold }});
    res.json(cars);
});

export const getCarsByExactMatch = asyncHandler(async (req, res) => {
    const {make, year, model, color, location, status, seatcapacity, transmission, fueltype} = req.query;
    let filter = {};
    if (make) {
        filter.make = make;
    }
    if (year) {
        filter.year = Number(year);
    }
    if (model) {
        filter.model = model;
    }
    if (color) {
        filter.color = color;
    }
    if (location) {
        filter.location = location
    }
      if (status) {
        filter.status = status;
    }   if (seatcapacity) {
        filter.seatcapacity = Number(seatcapacity);
    }   if (transmission) {
        filter.transmission = transmission;
    }   if (fueltype) {     filter.fueltype = fueltype;
    }
    const cars = await Car.find(filter);
    res.json(cars);
});
export const getCarsByCreatedAtRange = asyncHandler(async (req, res) => {
    const {start, end} = req.query;
    if (!start || !end) {
        res.status(400);
        throw new Error("Please provide start and end dates");
    }
    const startDate = new Date(start);
    const endDate = new Date(end);
    const cars = await Car.find({createdAt: { $gte: startDate, $lte: endDate }});
    res.json(cars);
}
);  
export const getCarsByUpdatedAtRange = asyncHandler(async (req, res) => {
    const {start, end} = req.query;
    if (!start || !end) {
        res.status(400);
        throw new Error("Please provide start and end dates");
    }
    const startDate = new Date(start);
    const endDate = new Date(end);
    const cars = await Car.find({updatedAt: { $gte: startDate, $lte: endDate }});
    res.json(cars);
});

export const getCarsByRentalPricePerDayRange = asyncHandler(async (req, res) => {
    const min = req.query.min ? Number(req.query.min) : 0;
    const max = req.query.max ? Number(req.query.max) : Number.MAX_SAFE_INTEGER;
    const cars = await Car.find({rentalPricePerDay: {$gte: min, $lte: max}});
    res.json(cars);
});
export const getCarsByRentalPricePerDay = asyncHandler(async (req, res) => {
    const price = req.query.price ? Number(req.query.price) : null;
    if (!price) {
        res.status(400);
        throw new Error("Please provide a rental price per day");
    }
    const cars = await Car.find({rentalPricePerDay: price});
    res.json(cars);
});
export const getCarsByStatusAndLocation = asyncHandler(async (req, res) => {
    const {status, location} = req.query;
    if (!status || !location) {
        res.status(400);
        throw new Error("Please provide status and location");
    }
    const cars = await Car.find({status: status, location: { $regex: location, $options: 'i' }});
    res.json(cars);
});
export const getCarsByStatusAndMake = asyncHandler(async (req, res) => {
    const {status, make} = req.query;
    if (!status || !make) {
        res.status(400);
        throw new Error("Please provide status and make");
    }
    const cars = await Car.find({status: status, make: { $regex: make, $options: 'i' }});
    res.json(cars);
});
export const getCarsByStatusAndModel = asyncHandler(async (req, res) => {
    const {status, model} = req.query;
    if (!status || !model) {
        res.status(400);
        throw new Error("Please provide status and model");
    }
    const cars = await Car.find({status: status, model: { $regex: model, $options: 'i' }});
    res.json(cars);
});
export const getCarsByStatusAndYear = asyncHandler(async (req, res) => {
    const {status, year} = req.query;
    if (!status || !year) {
        res.status(400);
        throw new Error("Please provide status and year");
    }
    const cars = await Car.find({status: status, year: Number(year)});
    res.json(cars);
}
);
export const getCarsByStatusAndColor = asyncHandler(async (req, res) => {
    const {status, color} = req.query;
    if (!status || !color) {
        res.status(400);
        throw new Error("Please provide status and color");
    }
    const cars = await Car.find({status: status, color: { $regex: color, $options: 'i' }});
    res.json(cars);
});
export const getCarsByStatusAndSeatCapacity = asyncHandler(async (req, res) => {
    const {status, seatcapacity} = req.query;
    if (!status || !seatcapacity) {
        res.status(400);
        throw new Error("Please provide status and seat capacity");
    }
    const cars = await Car.find({status: status, seatcapacity: Number(seatcapacity)});
    res.json(cars);
}
);
export const getCarsByStatusAndTransmission = asyncHandler(async (req, res) => {
    const {status, transmission} = req.query;
    if (!status || !transmission) {
        res.status(400);
        throw new Error("Please provide status and transmission");
    }
    const cars = await Car.find({status: status, transmission: { $regex: transmission, $options: 'i' }});
    res.json(cars);
});
export const getCarsByStatusAndFuelType = asyncHandler(async (req, res) => {
    const {status, fueltype} = req.query;
    if (!status || !fueltype) {
        res.status(400);
        throw new Error("Please provide status and fuel type");
    }
    const cars = await Car.find({status: status, fueltype: { $regex: fueltype, $options: 'i' }});
    res.json(cars);
});
export const getCarsByStatusAndPriceRange = asyncHandler(async (req, res) => {
    const {status, minPrice, maxPrice} = req.query;
    if (!status || (!minPrice && !maxPrice)) {
        res.status(400);
        throw new Error("Please provide status and price range");
    }
    let filter = {status: status};
    if (minPrice || maxPrice) {
        filter.dailyprice = {};
        if (minPrice) {
            filter.dailyprice.$gte = Number(minPrice);
        }
        if (maxPrice) {
            filter.dailyprice.$lte = Number(maxPrice);
        }
    }
    const cars = await Car.find(filter);
    res.json(cars);
});
export const getCarsByLocationAndMake = asyncHandler(async (req, res) => {
    const {location, make} = req.query;
    if (!location || !make) {
        res.status(400);
        throw new Error("Please provide location and make");
    }
    const cars = await Car.find({location: { $regex: location, $options: 'i' }, make: { $regex: make, $options: 'i' }});
    res.json(cars);
});
export const getCarsByLocationAndModel = asyncHandler(async (req, res) => {
    const {location, model} = req.query;
    if (!location || !model) {
        res.status(400);
        throw new Error("Please provide location and model");
    }
    const cars = await Car.find({location: { $regex: location, $options: 'i' }, model: { $regex: model, $options: 'i' }});
    res.json(cars);
});
export const getCarsByLocationAndYear = asyncHandler(async (req, res) => {
    const {location, year} = req.query;
    if (!location || !year) {
        res.status(400);
        throw new Error("Please provide location and year");
    }
    const cars = await Car.find({location: { $regex: location, $options: 'i' }, year: Number(year)});
    res.json(cars);
});
export const getCarsByLocationAndColor = asyncHandler(async (req, res) => {
    const {location, color} = req.query;
    if (!location || !color) {
        res.status(400);
        throw new Error("Please provide location and color");
    }
    const cars = await Car.find({location: { $regex: location, $options: 'i' }, color: { $regex: color, $options: 'i' }});
    res.json(cars);
}
);
export const getCarsByLocationAndSeatCapacity = asyncHandler(async (req, res) => {
    const {location, seatcapacity} = req.query;
    if (!location || !seatcapacity) {
        res.status(400);
        throw new Error("Please provide location and seat capacity");
    }   
    const cars = await Car.find({location: { $regex: location, $options: 'i' }, seatcapacity: Number(seatcapacity)});
    res.json(cars);
});
export const getCarsByLocationAndTransmission = asyncHandler(async (req, res) => {
    const {location, transmission} = req.query;
    if (!location || !transmission) {
        res.status(400);
        throw new Error("Please provide location and transmission");
    }
    const cars = await Car.find({location: { $regex: location, $options: 'i' }, transmission: { $regex: transmission, $options: 'i' }});
    res.json(cars);
});
export const getCarsByLocationAndFuelType = asyncHandler(async (req, res) => {
    const {location, fueltype} = req.query;
    if (!location || !fueltype) {
        res.status(400);
        throw new Error("Please provide location and fuel type");
    }
    const cars = await Car.find({location: { $regex: location, $options: 'i' }, fueltype: { $regex: fueltype, $options: 'i' }});
    res.json(cars);
}
);
