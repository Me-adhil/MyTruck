import jwt from "jsonwebtoken";
import CustomerBooking from "../model/Customer.js";
import twilioClient from "../config/twilio.js";

// OTP generator
const generateOTP = () => Math.floor(100000 + Math.random() * 900000);

export const loginWithOTP = async(req, res) => {
    try {
        const { phone } = req.body;

        if (!phone) {
            return res.json({ success: false, message: "Phone number required" });
        }

        let user = await CustomerBooking.findOne({ phone });

        if (!user) {
            user = await CustomerBooking.create({ phone });
        }

        const otp = generateOTP();

        user.otp = otp;
        user.otpExpires = Date.now() + 5 * 60 * 1000;
        await user.save();


        await twilioClient.messages.create({
            body: `Your OTP for Truck Booking login is ${otp}`,
            from: process.env.TWILIO_PHONE_NUMBER,
            to: phone
        });

        return res.json({
            success: true,
            message: "OTP sent successfully"
        });

    } catch (error) {
        console.error(error);
        res.json({ success: false, message: error.message });
    }
};


export const verifyOTP = async(req, res) => {
    try {
        const { phone, otp } = req.body;

        const user = await CustomerBooking.findOne({ phone });

        if (!user) {
            return res.json({ success: false, message: "User not found" });
        }

        if (
            user.otp !== otp ||
            user.otpExpires < Date.now()
        ) {
            return res.json({ success: false, message: "Invalid or expired OTP" });
        }

        // clear OTP
        user.otp = null;
        user.otpExpires = null;
        await user.save();

        const token = jwt.sign({ id: user._id },
            process.env.SECRET_KEY, { expiresIn: "7d" }
        );

        return res.json({
            success: true,
            token,
            user: { phone: user.phone }
        });

    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};