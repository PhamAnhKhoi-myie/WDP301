const express = require('express');

const authRoutes = require('../modules/auth/auth.routes');

const router = express.Router();

router.get('/', (req, res) => {
    return res.status(200).json({
        success: true,
        message: 'Welcome to AutoWash Pro API v1',
    });
});

router.use('/auth', authRoutes);
// router.use('/users', userRoutes);
// router.use('/garages', garageRoutes);
// router.use('/wash-bays', washBayRoutes);
// router.use('/vehicles', vehicleRoutes);
// router.use('/service-packages', servicePackageRoutes);
// router.use('/bookings', bookingRoutes);

module.exports = router;